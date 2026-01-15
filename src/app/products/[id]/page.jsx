import { getSingleProduct } from "@/actions/server/product";
import CartButton from "@/components/buttons/CartButton";
import Image from "next/image";
import { FaCartPlus, FaStar } from "react-icons/fa";

const ProductDetails = async ({ params }) => {
  const { id } = await params;
  
  if (!id) {
    return <div>Product not found</div>;
  }
  
  const product = await getSingleProduct(id);
  
  if (!product || Object.keys(product).length === 0) {
    return <div>Product not found</div>;
  }

  const {
    title,
    bangla,
    image,
    price,
    discount,
    ratings,
    reviews,
    sold,
    description,
    info,
    qna,
  } = product;

  const discountedPrice = price - (price * discount) / 100;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Top Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Image */}
        <div className="bg-base-100 rounded-xl shadow p-6 flex justify-center">
          <Image
            src={image}
            alt={title}
            width={400}
            height={400}
            className="object-contain"
          />
        </div>

        {/* Info */}
        <div className="space-y-4">
          <h1 className="text-2xl font-bold">{title}</h1>
          <p className="text-gray-500">{bangla}</p>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <FaStar className="text-yellow-400" />
            <span className="font-medium">{ratings}</span>
            <span className="text-gray-400">
              ({reviews} reviews · {sold} sold)
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-3">
            <span className="text-3xl font-bold text-primary">
              ৳{discountedPrice}
            </span>
            {discount > 0 && (
              <>
                <span className="line-through text-gray-400">
                  ৳{price}
                </span>
                <span className="badge bg-primary">
                  {discount}% OFF
                </span>
              </>
            )}
          </div>

          {/* Add to Cart */}
          <CartButton product={ product }></CartButton>
        </div>
      </div>

      {/* Description */}
      <div className="mt-10">
        <h2 className="text-xl font-semibold mb-3">Product Description</h2>
        <p className="text-gray-700 whitespace-pre-line">
          {description}
        </p>
      </div>

      {/* Info List */}
      {info?.length > 0 && (
        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-3">Key Features</h2>
          <ul className="list-disc list-inside space-y-2">
            {info.map((item, index) => (
              <li key={index} className="text-gray-700">
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Q&A */}
      {qna?.length > 0 && (
        <div className="mt-10">
          <h2 className="text-xl font-semibold mb-4">
            Frequently Asked Questions
          </h2>

          <div className="space-y-3">
            {qna.map((item, index) => (
              <div
                key={index}
                className="collapse collapse-arrow bg-base-100 shadow"
              >
                <input type="checkbox" />
                <div className="collapse-title font-medium">
                  {item.question}
                </div>
                <div className="collapse-content text-gray-700">
                  <p>{item.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
