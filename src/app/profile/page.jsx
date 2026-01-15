"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { getUserOrders } from "@/actions/server/order";
import Link from "next/link";
import { FaUser, FaEnvelope, FaPhone, FaShoppingBag, FaBox } from "react-icons/fa";

const ProfilePage = () => {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Handle redirect in useEffect to avoid render issues
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login?callbackUrl=/profile");
    }
  }, [status, router]);

  // Load user orders
  useEffect(() => {
    const loadOrders = async () => {
      if (session?.user?.email) {
        try {
          const userOrders = await getUserOrders(session.user.email);
          setOrders(userOrders);
        } catch (error) {
          console.error("Error loading orders:", error);
        } finally {
          setLoading(false);
        }
      }
    };

    if (status === "authenticated") {
      loadOrders();
    }
  }, [session, status]);

  // Show loading while checking authentication
  if (status === "loading" || loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  // Don't render anything if redirecting
  if (status === "unauthenticated") {
    return null;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Profile</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Information */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex flex-col items-center mb-6">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-3xl font-bold mb-4">
                {session?.user?.name?.charAt(0).toUpperCase() || "U"}
              </div>
              <h2 className="text-xl font-bold text-center">
                {session?.user?.name || "User"}
              </h2>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-gray-700">
                <FaEnvelope className="text-blue-500" />
                <div>
                  <p className="text-xs text-gray-500">Email</p>
                  <p className="font-medium">{session?.user?.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-gray-700">
                <FaUser className="text-green-500" />
                <div>
                  <p className="text-xs text-gray-500">Role</p>
                  <p className="font-medium capitalize">{session?.role || "User"}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-gray-700">
                <FaShoppingBag className="text-purple-500" />
                <div>
                  <p className="text-xs text-gray-500">Total Orders</p>
                  <p className="font-medium">{orders.length}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-2">
              <Link href="/cart" className="btn btn-outline w-full">
                View Cart
              </Link>
              <Link href="/products" className="btn btn-primary w-full">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>

        {/* Order History */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <FaBox className="text-blue-500" />
              Order History
            </h2>

            {orders.length === 0 ? (
              <div className="text-center py-12">
                <FaShoppingBag className="text-6xl text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 mb-4">No orders yet</p>
                <Link href="/products" className="btn btn-primary">
                  Start Shopping
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div
                    key={order._id.toString()}
                    className="border-2 border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors"
                  >
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                      <div>
                        <p className="text-sm text-gray-500">Order ID</p>
                        <p className="font-mono font-semibold">
                          {order._id.toString().slice(-8).toUpperCase()}
                        </p>
                      </div>
                      <div className="mt-2 md:mt-0">
                        <span
                          className={`badge ${
                            order.status === "completed"
                              ? "badge-success"
                              : order.status === "processing"
                              ? "badge-info"
                              : order.status === "cancelled"
                              ? "badge-error"
                              : "badge-warning"
                          }`}
                        >
                          {order.status}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-gray-500">Date</p>
                        <p className="font-medium">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500">Items</p>
                        <p className="font-medium">{order.itemsCount} items</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Total</p>
                        <p className="font-bold text-primary">
                          ৳{order.totalAmount.toFixed(2)}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500">Payment</p>
                        <p className="font-medium capitalize">
                          {order.paymentMethod.replace("_", " ")}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3 pt-3 border-t border-gray-200">
                      <p className="text-sm text-gray-600">
                        <span className="font-medium">Shipping to:</span>{" "}
                        {order.address}, {order.city}
                      </p>
                    </div>

                    {/* Order Items Preview */}
                    <div className="mt-3">
                      <p className="text-sm font-medium text-gray-700 mb-2">
                        Items:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {order.items.slice(0, 3).map((item, index) => (
                          <span
                            key={index}
                            className="text-xs bg-gray-100 px-2 py-1 rounded"
                          >
                            {item.title.slice(0, 20)}
                            {item.title.length > 20 ? "..." : ""} (x
                            {item.quantity})
                          </span>
                        ))}
                        {order.items.length > 3 && (
                          <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                            +{order.items.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;