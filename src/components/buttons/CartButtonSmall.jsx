"use client";
import { FaCartPlus, FaCheck } from "react-icons/fa";
import { useCart } from "@/context/CartContext";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

const CartButtonSmall = ({ product }) => {
  const { addToCart, isInCart } = useCart();
  const { status } = useSession();
  const router = useRouter();
  const [isAdding, setIsAdding] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const handleAddToCart = async () => {
    // Check if user is logged in
    if (status === "unauthenticated") {
      // Redirect to login with callback to current page
      router.push(`/login?callbackUrl=${window.location.pathname}`);
      return;
    }

    setIsAdding(true);
    
    // Add to cart
    addToCart(product);
    
    // Show success state
    setJustAdded(true);
    
    // Reset states after animation
    setTimeout(() => {
      setIsAdding(false);
      setJustAdded(false);
    }, 1500);
  };

  const inCart = isInCart(product._id);

  return (
    <button 
      onClick={handleAddToCart}
      disabled={isAdding || status === "loading"}
      className={`btn btn-sm w-full gap-2 transition-all duration-300 ${
        justAdded 
          ? 'btn-success' 
          : inCart 
            ? 'btn-outline btn-primary' 
            : 'btn-primary'
      }`}
    >
      {isAdding ? (
        <>
          <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-white"></div>
          Adding...
        </>
      ) : justAdded ? (
        <>
          <FaCheck className="text-xs" />
          Added!
        </>
      ) : (
        <>
          <FaCartPlus className="text-xs" />
          Add to Cart
        </>
      )}
    </button>
  );
};

export default CartButtonSmall;