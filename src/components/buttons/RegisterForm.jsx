"use client";

import { postUser } from "@/actions/server/auth";
import { useState } from "react";
import { useRouter } from "next/navigation";

const RegisterForm = () => {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState(""); // "success" or "error"
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const form = e.target;

    const formData = {
      name: form.name.value,
      email: form.email.value,
      contactNo: form.contactNo.value,
      password: form.password.value,
      image: form.image.value,
      bloodgroup: form.bloodgroup.value,
    };

    try {
      const result = await postUser(formData);
      
      if (result.success) {
        setMessage("Registration successful! Redirecting to login...");
        setMessageType("success");
        form.reset();
        
        // Redirect to login page after 2 seconds
        setTimeout(() => {
          router.push("/login");
        }, 2000);
      } else {
        setMessage(result.message);
        setMessageType("error");
      }
    } catch (error) {
      setMessage("Something went wrong. Please try again.");
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "p-3 rounded-lg border-2 border-gray-200 bg-white text-black focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-300";

  const labelClass = "text-gray-700 font-medium mb-1";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Message Display */}
      {message && (
        <div className={`p-4 rounded-lg border ${
          messageType === "success" 
            ? "bg-green-50 border-green-200 text-green-800" 
            : "bg-red-50 border-red-200 text-red-800"
        }`}>
          {message}
        </div>
      )}

      {/* Name */}
      <div className="flex flex-col space-y-1">
        <label className={labelClass}>Full Name *</label>
        <input
          type="text"
          name="name"
          placeholder="Enter your official name"
          required
          className={inputClass}
        />
      </div>

      {/* Email + Blood Group */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col space-y-1">
          <label className={labelClass}>Email *</label>
          <input
            type="email"
            name="email"
            placeholder="your@email.com"
            required
            className={inputClass}
          />
        </div>

        <div className="flex flex-col space-y-1">
          <label className={labelClass}>Blood Group *</label>
          <select name="bloodgroup" required className={inputClass}>
            <option value="">Select Blood Group</option>
            <option value="A+">A+</option>
            <option value="A-">A-</option>
            <option value="B+">B+</option>
            <option value="B-">B-</option>
            <option value="O+">O+</option>
            <option value="O-">O-</option>
            <option value="AB+">AB+</option>
            <option value="AB-">AB-</option>
          </select>
        </div>
      </div>

      {/* Contact No + Password */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col space-y-1">
          <label className={labelClass}>Contact Number *</label>
          <input
            type="tel"
            name="contactNo"
            placeholder="01XXXXXXXXX"
            required
            className={inputClass}
          />
        </div>

        <div className="flex flex-col space-y-1">
          <label className={labelClass}>Password *</label>
          <input
            type="password"
            name="password"
            placeholder="Create a strong password"
            required
            minLength="6"
            className={inputClass}
          />
        </div>
      </div>

      {/* Image URL */}
      <div className="flex flex-col space-y-1">
        <label className={labelClass}>Profile Image URL (Optional)</label>
        <input
          type="url"
          name="image"
          placeholder="https://example.com/your-photo.jpg"
          className={inputClass}
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
            Creating Account...
          </>
        ) : (
          "Create Account"
        )}
      </button>
    </form>
  );
};

export default RegisterForm;
