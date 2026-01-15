"use client";
import React from "react";
import Logo from "./Logo";
import NavLink from "../buttons/NavLink";
import Link from "next/link";
import { FiShoppingCart } from "react-icons/fi";
import AuthButtons from "../buttons/AuthButtons";
import { useCart } from "@/context/CartContext";

const Navbar = () => {
  const { getCartItemsCount } = useCart();
  const cartCount = getCartItemsCount();

    const nav = 
    <>
    <li>
        <NavLink href={"/"}>Home</NavLink> 
    </li>
    <li>
        <NavLink href={"/products"}>Products</NavLink> 
    </li>
    <li>
        <NavLink href={"/blog"}>Blog</NavLink> 
    </li>
    <li>
        <NavLink href={"/contact"}>Contact</NavLink> 
    </li>
    </>
  return (
    <div>
      <div className="navbar bg-base-100">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {nav}
            </ul>
          </div>
          <Logo></Logo>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            {nav}
          </ul>
        </div>
        <div className="navbar-end flex items-center gap-3">
          {/* Cart Button - Different size */}
          <Link href={"/cart"} className="btn btn-circle btn-ghost relative">
             <FiShoppingCart className="text-2xl" />
             {cartCount > 0 && (
               <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                 {cartCount > 99 ? '99+' : cartCount}
               </span>
             )}
          </Link>
          
          {/* Auth Buttons - Same size */}
          <AuthButtons />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
