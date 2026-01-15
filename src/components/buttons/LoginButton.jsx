"use client";
import Link from "next/link";
import React from "react";

const LoginButton = () => {
  return (
    <Link href={"/login"} className="btn btn-primary btn-outline">
      Login
    </Link>
  );
};

export default LoginButton;
