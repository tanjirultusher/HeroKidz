import RegisterForm from "@/components/buttons/RegisterForm";
import Link from "next/link";
import React from "react";
import Image from "next/image";

const RegisterPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 px-5 py-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Left Side - Form */}
        <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12">
          <div className="text-center mb-8">
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-2">
              Join Hero Kidz
            </h1>
            <p className="text-gray-600">
              Create your account and start your learning journey
            </p>
          </div>
          <RegisterForm />
          
          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Already have an account?{" "}
              <Link href="/login" className="text-blue-600 hover:text-blue-800 font-semibold">
                Sign in here
              </Link>
            </p>
          </div>
        </div>

        {/* Right Side - Hero Image */}
        <div className="flex flex-col items-center justify-center text-center lg:text-left">
          <div className="relative w-full max-w-md lg:max-w-lg">
            <Image
              src="/assets/hero.png"
              alt="Hero Kidz - Educational Learning"
              width={500}
              height={400}
              className="w-full h-auto animate-bounce-slow"
              priority
            />
          </div>
          
          <div className="mt-8 space-y-4">
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-800">
              Smart Learning Through Play
            </h2>
            <p className="text-gray-600 text-lg">
              Join thousands of kids learning math, logic, and cognitive skills through fun and interactive play.
            </p>
            
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start mt-6">
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                🧮 Math Learning
              </span>
              <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                🧩 Logic Games
              </span>
              <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
                🎯 Cognitive Skills
              </span>
            </div>
            
            <Link 
              href="/" 
              className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 font-semibold mt-4"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
