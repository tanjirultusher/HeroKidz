"use server"

import { collections, dbConnect } from "@/lib/dbConnect"
import { revalidatePath } from "next/cache"
import { sendOrderConfirmationEmail } from "@/lib/emailService"

// ============================================
// ORDER ACTIONS - Following the same pattern as product.js
// ============================================

/**
 * Create a new order and send confirmation email
 * @param {object} orderData - Order information
 * @returns {object} Success status and order ID
 */
export const createOrder = async (orderData) => {
    // Step 1: Get orders collection
    const ordersCollection = dbConnect(collections.ORDERS);
    
    // Step 2: Create order object
    const newOrder = {
        ...orderData,
        status: 'pending', // pending, processing, completed, cancelled
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };
    
    // Step 3: Insert order into database
    const result = await ordersCollection.insertOne(newOrder);
    
    if (result.acknowledged) {
        // Step 4: Get the complete order with _id
        const completeOrder = {
            ...newOrder,
            _id: result.insertedId
        };

        // Step 5: Send order confirmation email
        try {
            const emailResult = await sendOrderConfirmationEmail(completeOrder);
            if (emailResult.success) {
                console.log('Order confirmation email sent successfully');
            } else {
                console.error('Failed to send order confirmation email:', emailResult.error);
            }
        } catch (emailError) {
            console.error('Error sending order confirmation email:', emailError);
            // Don't fail the order creation if email fails
        }

        // Step 6: Revalidate orders page
        revalidatePath('/orders');
        
        return {
            success: true,
            message: 'Order created successfully',
            orderId: result.insertedId.toString()
        };
    } else {
        return {
            success: false,
            message: 'Failed to create order'
        };
    }
}

/**
 * Get user's orders
 * @param {string} userEmail - User's email address
 * @returns {array} Array of orders
 */
export const getUserOrders = async (userEmail) => {
    // Step 1: Get orders collection
    const ordersCollection = dbConnect(collections.ORDERS);
    
    // Step 2: Find all orders for user
    const orders = await ordersCollection
        .find({ userEmail })
        .sort({ createdAt: -1 }) // Sort by newest first
        .toArray();
    
    // Step 3: Return orders
    return orders;
}

/**
 * Get single order by ID
 * @param {string} orderId - Order ID
 * @returns {object} Order object
 */
export const getOrderById = async (orderId) => {
    // Step 1: Get orders collection
    const ordersCollection = dbConnect(collections.ORDERS);
    
    // Step 2: Find order by ID
    const { ObjectId } = require('mongodb');
    const order = await ordersCollection.findOne({ 
        _id: new ObjectId(orderId) 
    });
    
    // Step 3: Return order
    return order;
}