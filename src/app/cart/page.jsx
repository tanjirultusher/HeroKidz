"use client";
import { useCart } from "@/context/CartContext";
import Image from "next/image";
import Link from "next/link";
import { FaTrash, FaMinus, FaPlus, FaShoppingBag } from "react-icons/fa";

const CartPage = () => {
  const { 
    items, 
    removeFromCart, 
    updateQuantity, 
    clearCart, 
    getCartTotal 
  } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center">
        <FaShoppingBag className="text-6xl text-gray-300 mb-4" />
        <h2 className="text-2xl font-bold text-gray-600 mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-6">Add some products to get started!</p>
        <Link 
          href="/products" 
          className="btn btn-primary btn-lg"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  const total = getCartTotal();

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Shopping Cart</h1>
        <button 
          onClick={clearCart}
          className="btn btn-outline btn-error"
        >
          Clear Cart
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => {
            const discountedPrice = item.discount 
              ? item.price - (item.price * item.discount) / 100 
              : item.price;

            return (
              <div key={item._id} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex flex-col md:flex-row gap-4">
                  {/* Product Image */}
                  <div className="flex-shrink-0">
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={120}
                      height={120}
                      className="object-contain bg-gray-50 rounded-lg p-2"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="flex-grow">
                    <h3 className="text-lg font-semibold mb-2 line-clamp-2">
                      {item.title}
                    </h3>
                    
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xl font-bold text-primary">
                        ৳{discountedPrice}
                      </span>
                      {item.discount > 0 && (
                        <>
                          <span className="line-through text-gray-400">
                            ৳{item.price}
                          </span>
                          <span className="badge badge-error badge-sm">
                            {item.discount}% OFF
                          </span>
                        </>
                      )}
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-sm text-gray-600">Quantity:</span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateQuantity(item._id, item.quantity - 1)}
                            className="btn btn-sm btn-circle btn-outline"
                            disabled={item.quantity <= 1}
                          >
                            <FaMinus className="text-xs" />
                          </button>
                          <span className="w-8 text-center font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item._id, item.quantity + 1)}
                            className="btn btn-sm btn-circle btn-outline"
                          >
                            <FaPlus className="text-xs" />
                          </button>
                        </div>
                      </div>

                      <button
                        onClick={() => removeFromCart(item._id)}
                        className="btn btn-sm btn-error btn-outline gap-2"
                      >
                        <FaTrash className="text-xs" />
                        Remove
                      </button>
                    </div>

                    {/* Subtotal */}
                    <div className="mt-3 text-right">
                      <span className="text-lg font-bold">
                        Subtotal: ৳{(discountedPrice * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-4">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
            
            <div className="space-y-3 mb-4">
              <div className="flex justify-between">
                <span>Items ({items.length})</span>
                <span>৳{total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-green-600">Free</span>
              </div>
              <hr />
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span>৳{total.toFixed(2)}</span>
              </div>
            </div>

            <Link 
              href="/checkout" 
              className="btn btn-primary w-full btn-lg mb-3"
            >
              Proceed to Checkout
            </Link>
            
            <Link 
              href="/products" 
              className="btn btn-outline w-full"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;