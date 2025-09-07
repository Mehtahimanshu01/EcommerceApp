// @ts-nocheck
import Image from "next/image";

function ProductDetail({ props }) {
  const product = props;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-3xl font-bold">{product?.product_title}</h1>
        <p className="text-sm text-gray-600">ASIN: {product?.asin}</p>
      </div>

      {/* Product Image */}
      <div className="relative w-full h-96 mb-4 bg-gray-100">
        {product?.product_photo && (
          <Image
            src={product.product_photo}
            alt={product.product_title}
            layout="fill"
            objectFit="contain"
          />
        )}
      </div>

      {/* Ratings */}
      <div className="flex items-center gap-4 mb-2 text-lg">
        <p>{product?.product_star_rating} ⭐</p>
        <p>{product?.product_num_ratings} ratings</p>
        <p>{product?.sales_volume}</p>
      </div>

      {/* Pricing */}
      <div className="flex gap-4 items-center text-lg mb-2">
        <p className="text-green-600 font-semibold">
          {product?.product_price}
        </p>
        <p className="line-through text-gray-500">
          {product?.product_original_price}
        </p>
      </div>

      {/* Availability */}
      <p className="text-sm text-gray-700 mb-4">
        {product?.product_availability}
      </p>

      {/* Description */}
      <div className="mb-4">
        <h2 className="text-xl font-semibold mb-2">Description</h2>
        <p className="text-gray-800">{product?.product_description}</p>
      </div>

      {/* About Product */}
      {product?.about_product?.length > 0 && (
        <div className="mb-4">
          <h2 className="text-xl font-semibold mb-2">About this item</h2>
          <ul className="list-disc pl-5 space-y-1">
            {product.about_product.map((elem, index) => (
              <li key={index}>{elem}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Product Information */}
      {product?.product_information && (
        <div className="mb-4">
          <h2 className="text-xl font-semibold mb-2">Product Information</h2>
          <div className="grid grid-cols-2 gap-4 text-sm">
            {Object.keys(product.product_information).map((key) => (
              <p key={key}>
                <strong>{key}</strong>: {product.product_information[key]}
              </p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductDetail;
