import Logo from "@/components/layouts/Logo";
import React from "react";

const loading = () => {
  return (
    <div className="flex flex-col min-h-screen justify-center items-center">
      <Logo className="w-32 h-32 animate-spin-slow" />
      <p className="text-5xl mt-4">Loading...</p>
    </div>
  );
};

export default loading;
