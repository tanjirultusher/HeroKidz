"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { FaCheckCircle, FaShoppingBag } from "react-icons/fa";
import { useEffect, useState } from "react";
import { getOrderById } from "@/actions/server/order";

const OrderSuccessPage = () => {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadOrder = async () => {
      if (orderId) {
        try {
          const orderData = await getOrderById(orderId);
          setOrder(orderData);
        } catch (error) {
          console.error("Error loading order:", error);
        } finally {
          setLoading(false);
        }
      } else {
        setLoading(false);
      }
    };

    loadOrder();
  }, [orderId]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="bg-white rounded-lg shadow-lg p-8 text-center">
        {/* Success Icon */}
        <div className="flex justify-center mb-6">
          <FaCheckCircle className="text-6xl text-green-500" />
        </div>

        {/* Success Message */}
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Order Placed Successfully!
        </h1>
        <p className="text-gray-600 mb-6">
          Thank you for your order. We'll send you a confirmation email shortly.
        </p>

        {/* Order Details */}
        {order && (
          <div className="bg-gray-50 rounded-lg p-6 mb-6 text-left">
            <h2 className="text-xl font-bold mb-4">Order Details</h2>
            
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Order ID:</span>
                <span className="font-mono font-semibold">{orderId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Items:</span>
                <span className="font-semibold">{order.itemsCount} items</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Total Amount:</span>
                <span className="font-bold text-lg">৳{order.totalAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Payment Method:</span>
                <span className="font-semibold capitalize">
                  {order.paymentMethod.replace("_", " ")}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Status:</span>
                <span className="badge badge-warning">{order.status}</span>
              </div>
            </div>

            <hr className="my-4" />

            <div className="text-sm">
              <p className="text-gray-600 mb-1">Shipping Address:</p>
              <p className="font-medium">{order.userName}</p>
              <p className="text-gray-700">{order.address}</p>
              <p className="text-gray-700">{order.city}, {order.postalCode}</p>
              <p className="text-gray-700">Phone: {order.phone}</p>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/products" className="btn btn-primary btn-lg gap-2">
            <FaShoppingBag />
            Continue Shopping
          </Link>
          <Link href="/" className="btn btn-outline btn-lg">
            Go to Home
          </Link>
        </div>

        {/* Additional Info */}
        <div className="mt-8 text-sm text-gray-600">
          <p>
            You will receive an order confirmation email with details of your order.
          </p>
          <p className="mt-2">
            For any queries, please contact our support team.
          </p>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccessPage;