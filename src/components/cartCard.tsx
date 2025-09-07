// @ts-nocheck
import { removeCartProduct } from "@/firedb";
import Image from "next/image";
import Link from "next/link";

function CartCard({ props }) {
  async function removeCartItem(id) {
    console.log("Removing item:", id);
    await removeCartProduct(id);
    console.log("Item removed");
  }

  return (
    <div className="p-4 m-3 flex max-w-4xl shadow-md hover:shadow-xl transition-shadow duration-200 rounded-xl bg-white">
      {/* Image Section */}
      <div className="p-3 w-1/3 flex justify-center items-center">
        <Link href={`/details/${props?.asin}`}>
          <Image
            src={props?.product_photo}
            alt="product"
            width={180}
            height={180}
            className="object-contain rounded-lg"
          />
        </Link>
      </div>

      {/* Info Section */}
      <div className="w-2/3 flex flex-col justify-between px-4 py-2">
        {/* ASIN Tag */}
        <p className="text-xs bg-yellow-300 text-gray-800 font-medium w-fit px-2 py-0.5 rounded mb-1">
          #{props?.asin}
        </p>

        {/* Title and Rating */}
        <Link href={`/details/${props?.asin}`}>
          <p className="font-semibold text-lg text-gray-900 hover:underline">
            {props?.product_title}
          </p>
          <p className="text-sm text-gray-700 mt-1">
            ⭐ {props?.product_star_rating}
            <span className="text-blue-600 ml-1">
              ({props?.product_num_ratings})
            </span>
          </p>
          <p className="text-xs text-gray-500 mt-1">{props?.sales_volume}</p>

          {/* Price Section */}
          <p className="mt-2">
            <span className="text-xl font-bold text-green-700">
              {props?.product_price}
            </span>
            {props?.product_original_price && (
              <span className="text-sm text-gray-500 line-through ml-2">
                {props?.product_original_price}
              </span>
            )}
          </p>
          <p className="text-xs text-gray-600 mt-1">{props?.delivery}</p>
        </Link>

        {/* Remove Button */}
        <button
          className="self-start mt-4 bg-red-400 hover:bg-red-500 text-white px-5 py-2 text-sm rounded-full transition-transform duration-150 hover:scale-105"
          onClick={() => removeCartItem(props?.asin)}
        >
          Remove
        </button>
      </div>
    </div>
  );
}

export default CartCard;
