import React from 'react';
import ProductSkeleton from '@/components/skeleton/ProductSkeleton';

const loading = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8 animate-pulse">
      {/* Top Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Image Skeleton */}
        <div className="bg-base-100 rounded-xl shadow p-6 flex justify-center">
          <div className="skeleton h-80 w-full max-w-sm"></div>
        </div>

        {/* Info Skeleton */}
        <div className="space-y-4">
          <div className="skeleton h-6 w-3/4"></div>
          <div className="skeleton h-4 w-1/2"></div>

          {/* Rating */}
          <div className="flex gap-2">
            <div className="skeleton h-4 w-10"></div>
            <div className="skeleton h-4 w-24"></div>
          </div>

          {/* Price */}
          <div className="flex gap-3 items-center">
            <div className="skeleton h-8 w-32"></div>
            <div className="skeleton h-4 w-20"></div>
          </div>

          {/* Button */}
          <div className="skeleton h-12 w-full md:w-48"></div>
        </div>
      </div>

      {/* Description Skeleton */}
      <div className="mt-10 space-y-3">
        <div className="skeleton h-6 w-52"></div>
        <div className="skeleton h-4 w-full"></div>
        <div className="skeleton h-4 w-full"></div>
        <div className="skeleton h-4 w-3/4"></div>
      </div>

      {/* Features Skeleton */}
      <div className="mt-8 space-y-3">
        <div className="skeleton h-6 w-48"></div>
        <div className="skeleton h-4 w-1/2"></div>
        <div className="skeleton h-4 w-2/3"></div>
        <div className="skeleton h-4 w-1/3"></div>
      </div>

      {/* QnA Skeleton */}
      <div className="mt-10 space-y-3">
        <div className="skeleton h-6 w-64"></div>
        <div className="skeleton h-14 w-full"></div>
        <div className="skeleton h-14 w-full"></div>
      </div>
    </div>
  );
};


export default loading;