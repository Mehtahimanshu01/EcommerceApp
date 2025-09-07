"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/contexts/CartContext";

interface SearchProductCartProps {
  props: {
    id: string;
    asin: string;
    title: string;
    product_title: string;
    price: number;
    product_price: string;
    product_original_price?: string;
    thumbnail: string;
    product_photo: string;
    category: string;
    rating: number;
    product_star_rating?: number;
    product_num_ratings?: string;
    sales_volume?: string;
    delivery?: string;
  };
}

function SearchProductCart({ props }: SearchProductCartProps) {
  const [isAdding, setIsAdding] = useState(false);
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    setIsAdding(true);
    addToCart({
      id: props.id,
      title: props.title,
      price: props.price,
      thumbnail: props.thumbnail
    });
    
    // Reset button state after animation
    setTimeout(() => setIsAdding(false), 1000);
  };

  // Toggle favorite status - placeholder for future implementation
  const toggleFavorite = () => {
    // TODO: Implement favorite functionality with context if needed
  };
  return (
    <div className="p-5 m-1.5 flex max-w-3xl shadow-lg hover:scale-105  rounded-2xl shadow-t-">
      <div className="p-2 w-1/3 flex justify-center items-center shadow-2xl hover:scale-105 rounded-xl">
        <Link href={"/details/" + props.asin}>
          <Image
            src={props.product_photo || props.thumbnail}
            alt={props.title}
            width={200}
            height={200}
            className="object-cover"
          />
        </Link>
      </div>

      <div className="ml-2">
        <div className="flex justify-between">
          <p className="text-sm bg-amber-300 text-white p-1 w-25 m-1">
            #{props.asin}
          </p>
          <button
            className="bg-gray-200 rounded-4xl text-2xl hover:scale-110 p-1"
            onClick={toggleFavorite}
          >
            🤍
          </button>
          <button
            onClick={handleAddToCart}
            disabled={isAdding}
            className={`w-full rounded-md py-2 px-4 transition-colors ${
              isAdding
                ? 'bg-green-500 text-white'
                : 'bg-yellow-400 hover:bg-yellow-500 text-black font-bold'
            }`}
          >
            {isAdding ? 'Added! 🎉' : 'Add to Cart'}
          </button>
        </div>
        <Link href={"/details/" + props.asin}>
          <p className="font-semibold text-xl m-1">{props.product_title || props.title}</p>
          <p className="m-1">
            {props.rating || props.product_star_rating}⭐
            {props.product_num_ratings && (
              <span className="text-sm text-blue-600 ml-1">
                ({props.product_num_ratings})
              </span>
            )}
          </p>
          {props.sales_volume && (
            <p className="text-xs m-1 text-gray-700">{props.sales_volume}</p>
          )}
          <p className="m-1">
            <span className="text-bold text-2xl">${props.price || props.product_price}</span>
            {props.product_original_price && (
              <span className="p-1 text-sm text-gray-500">
                <s>${props.product_original_price}</s>
              </span>
            )}
          </p>
          {props.delivery && (
            <p className="text-xs text-gray-800 m-1">{props.delivery}</p>
          )}
        </Link>
      </div>
    </div>
  );
}

export default SearchProductCart;
