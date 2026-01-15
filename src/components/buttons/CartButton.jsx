"use client";
import { FaCartPlus, FaCheck } from "react-icons/fa";
import { useCart } from "@/context/CartContext";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

const CartButton = ({ product }) => {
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
    }, 2000);
  };

  const inCart = isInCart(product._id);

  return (
    <button 
      onClick={handleAddToCart}
      disabled={isAdding || status === "loading"}
      className={`btn btn-lg gap-2 w-full md:w-auto transition-all duration-300 ${
        justAdded 
          ? 'btn-success' 
          : inCart 
            ? 'btn-outline btn-primary' 
            : 'btn-primary'
      }`}
    >
      {isAdding ? (
        <>
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
          Adding...
        </>
      ) : justAdded ? (
        <>
          <FaCheck />
          Added to Cart!
        </>
      ) : (
        <>
          <FaCartPlus />
          Add to Cart
        </>
      )}
    </button>
  );
};

export default CartButton;
