"use client";
import Image from "next/image";
import Link from "next/link";
import { FaStar } from "react-icons/fa";
import CartButtonSmall from "../buttons/CartButtonSmall";

const ProductCard = ({ product }) => {
  const { title, image, price, discount, ratings, reviews, sold, _id } =
    product;

    console.log(_id)
  const discountedPrice = discount ? price - (price * discount) / 100 : price;

  return (
    <div className="card w-100 bg-base-100 shadow-md hover:shadow-xl relative">
      <figure className="p-2">
        <Image
          width={200}
          height={200}
          src={image}
          alt={title}
          className="object-contain p-4"
        />
        {discount > 0 && (
          <span className="badge bg-primary absolute top-2 right-2">
            {discount}% OFF
          </span>
        )}
      </figure>

      <div className="card-body p-4">
        <h2 className="card-title text-sm line-clamp-2">{title}</h2>

        {/* Rating */}
        <div className="flex items-center gap-2 text-sm">
          <FaStar className="text-yellow-400" />
          <span>{ratings}</span>
          <span className="text-gray-400">({reviews} reviews)</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-primary">
            ৳{discountedPrice}
          </span>
          {discount > 0 && (
            <span className="line-through text-sm text-gray-400">৳{price}</span>
          )}
        </div>

        {/* Sold */}
        <p className="text-xs text-gray-500">{sold} sold</p>

        <div className="card-actions mt-2 flex-col gap-2">
          <CartButtonSmall product={product} />
          <Link
            href={`/products/${_id}`}
            className="btn btn-outline btn-sm w-full gap-2"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
