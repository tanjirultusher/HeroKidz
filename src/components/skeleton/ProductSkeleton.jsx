const ProductSkeleton = () => {
  return (
    <div className="card w-full bg-base-100 shadow-md">
      <div className="skeleton w-100"></div>

      <div className="card-body p-4 space-y-3">
        <div className="skeleton h-4 w-3/4"></div>
        <div className="skeleton h-4 w-1/2"></div>

        <div className="flex gap-2">
          <div className="skeleton h-4 w-16"></div>
          <div className="skeleton h-4 w-20"></div>
        </div>

        <div className="skeleton h-4 w-24"></div>

        <div className="skeleton h-8 w-100"></div>
      </div>
    </div>
  );
};

export default ProductSkeleton;
