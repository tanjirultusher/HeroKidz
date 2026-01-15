"use server"

import { collections, dbConnect } from "@/lib/dbConnect"
import { revalidatePath } from "next/cache"

// ============================================
// CART ACTIONS - Following the same pattern as product.js
// ============================================

/**
 * Get user's cart from database
 * @param {string} userEmail - User's email address
 * @returns {object} Cart object with items array
 */
export const getUserCart = async (userEmail) => {
    // Step 1: Get carts collection
    const cartsCollection = dbConnect(collections.CARTS);
    
    // Step 2: Find cart by user email
    const cart = await cartsCollection.findOne({ userEmail });
    
    // Step 3: Return cart or empty cart
    return cart || { userEmail, items: [] };
}

/**
 * Add item to cart in database
 * @param {string} userEmail - User's email address
 * @param {object} product - Product to add to cart
 * @returns {object} Success status and message
 */
export const addToCartDB = async (userEmail, product) => {
    // Step 1: Get carts collection
    const cartsCollection = dbConnect(collections.CARTS);
    
    // Step 2: Find existing cart
    const existingCart = await cartsCollection.findOne({ userEmail });
    
    if (existingCart) {
        // Check if product already in cart
        const itemIndex = existingCart.items.findIndex(
            item => item._id === product._id
        );
        
        if (itemIndex > -1) {
            // Product exists, increase quantity
            existingCart.items[itemIndex].quantity += 1;
        } else {
            // Product doesn't exist, add new item
            existingCart.items.push({ ...product, quantity: 1 });
        }
        
        // Step 3: Update cart in database
        const result = await cartsCollection.updateOne(
            { userEmail },
            { 
                $set: { 
                    items: existingCart.items,
                    updatedAt: new Date().toISOString()
                } 
            }
        );
        
        // Step 4: Revalidate cart page to show updated data
        revalidatePath('/cart');
        
        return {
            success: true,
            message: 'Item added to cart'
        };
    } else {
        // No cart exists, create new cart
        const newCart = {
            userEmail,
            items: [{ ...product, quantity: 1 }],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        
        // Step 3: Insert new cart
        const result = await cartsCollection.insertOne(newCart);
        
        // Step 4: Revalidate cart page
        revalidatePath('/cart');
        
        return {
            success: true,
            message: 'Cart created and item added'
        };
    }
}

/**
 * Update item quantity in cart
 * @param {string} userEmail - User's email address
 * @param {string} productId - Product ID to update
 * @param {number} quantity - New quantity
 * @returns {object} Success status and message
 */
export const updateCartItemDB = async (userEmail, productId, quantity) => {
    // Step 1: Get carts collection
    const cartsCollection = dbConnect(collections.CARTS);
    
    // Step 2: Find cart
    const cart = await cartsCollection.findOne({ userEmail });
    
    if (!cart) {
        return {
            success: false,
            message: 'Cart not found'
        };
    }
    
    // Step 3: Update quantity or remove if quantity is 0
    if (quantity <= 0) {
        // Remove item from cart
        cart.items = cart.items.filter(item => item._id !== productId);
    } else {
        // Update quantity
        const itemIndex = cart.items.findIndex(item => item._id === productId);
        if (itemIndex > -1) {
            cart.items[itemIndex].quantity = quantity;
        }
    }
    
    // Step 4: Update in database
    const result = await cartsCollection.updateOne(
        { userEmail },
        { 
            $set: { 
                items: cart.items,
                updatedAt: new Date().toISOString()
            } 
        }
    );
    
    // Step 5: Revalidate cart page
    revalidatePath('/cart');
    
    return {
        success: true,
        message: 'Cart updated'
    };
}

/**
 * Remove item from cart
 * @param {string} userEmail - User's email address
 * @param {string} productId - Product ID to remove
 * @returns {object} Success status and message
 */
export const removeFromCartDB = async (userEmail, productId) => {
    // Step 1: Get carts collection
    const cartsCollection = dbConnect(collections.CARTS);
    
    // Step 2: Find cart
    const cart = await cartsCollection.findOne({ userEmail });
    
    if (!cart) {
        return {
            success: false,
            message: 'Cart not found'
        };
    }
    
    // Step 3: Remove item
    cart.items = cart.items.filter(item => item._id !== productId);
    
    // Step 4: Update in database
    const result = await cartsCollection.updateOne(
        { userEmail },
        { 
            $set: { 
                items: cart.items,
                updatedAt: new Date().toISOString()
            } 
        }
    );
    
    // Step 5: Revalidate cart page
    revalidatePath('/cart');
    
    return {
        success: true,
        message: 'Item removed from cart'
    };
}

/**
 * Clear entire cart
 * @param {string} userEmail - User's email address
 * @returns {object} Success status and message
 */
export const clearCartDB = async (userEmail) => {
    // Step 1: Get carts collection
    const cartsCollection = dbConnect(collections.CARTS);
    
    // Step 2: Update cart to empty items array
    const result = await cartsCollection.updateOne(
        { userEmail },
        { 
            $set: { 
                items: [],
                updatedAt: new Date().toISOString()
            } 
        }
    );
    
    // Step 3: Revalidate cart page
    revalidatePath('/cart');
    
    return {
        success: true,
        message: 'Cart cleared'
    };
}