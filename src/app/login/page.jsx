import LoginForm from "@/components/buttons/LoginForm";
import Link from "next/link";
import React from "react";
import Image from "next/image";

const LoginPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 px-5 py-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Left Side - Hero Image */}
        <div className="flex flex-col items-center justify-center text-center lg:text-left order-2 lg:order-1">
          <div className="relative w-full max-w-md lg:max-w-lg">
            <Image
              src="/assets/hero.png"
              alt="Hero Kidz - Welcome Back"
              width={500}
              height={400}
              className="w-full h-auto animate-bounce-slow"
              priority
            />
          </div>
          
          <div className="mt-8 space-y-4">
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-800">
              Welcome Back!
            </h2>
            <p className="text-gray-600 text-lg">
              Continue your learning journey with Hero Kidz educational toys and games.
            </p>
            
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start mt-6">
              <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                🎮 Interactive Games
              </span>
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                📚 Learning Progress
              </span>
              <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">
                🏆 Achievements
              </span>
            </div>
            
            <Link 
              href="/" 
              className="inline-flex items-center gap-2 bg-gradient-to-r from-green-600 to-blue-600 text-white px-6 py-3 rounded-lg hover:from-green-700 hover:to-blue-700 transition-all duration-300 font-semibold mt-4"
            >
              ← Back to Home
            </Link>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12 order-1 lg:order-2">
          <div className="text-center mb-8">
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-2">
              Sign In
            </h1>
            <p className="text-gray-600">
              Welcome back! Please sign in to your account
            </p>
          </div>
          <LoginForm />
          
          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Do not have an account?{" "}
              <Link href="/register" className="text-blue-600 hover:text-blue-800 font-semibold">
                Create one here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;