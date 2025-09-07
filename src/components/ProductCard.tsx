"use client";

import Image from "next/image"
import { useState } from "react"
import { useCart } from "@/contexts/CartContext"

interface ProductProps {
  id: string;
  title: string;
  price: number;
  thumbnail: string;
  category: string;
  rating: number;
}

interface ProductCardProps {
  props: ProductProps;
}

function ProductCard({ props }: ProductCardProps) {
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

  return (
    <div className="rounded-2xl p-2 m-4 flex flex-col justify-center shadow-lg w-85 h-95 ">
        <div className="flex justify-center">
           <Image src={props.thumbnail} width={220} height={130} alt="product"></Image>
        </div>
        <div className="flex justify-between text-white">
            <span className="bg-red-400 text-sm p-0.5 rounded-md">#{props.category}</span>
           <button className="rounded-md shadow-lg">💖</button>
        </div>
        <div className="mt-1 text-lg">
             <p className="truncate">{props.title}</p>
        </div>
         <div className="flex justify-between ">
             <p>💸{props.price}</p>
             <p>{props.rating}⭐</p>
        </div>
        <div className=" flex justify-center mt-1" >
            <button 
              onClick={handleAddToCart}
              disabled={isAdding}
              className={`w-full rounded-md pt-2 pb-2 transition-colors ${
                isAdding 
                  ? 'bg-green-500 text-white' 
                  : 'bg-amber-400 hover:bg-amber-500'
              }`}
            >
              {isAdding ? 'Added! 🎉' : 'Add to Cart'}
            </button>
        </div>
        
    </div>
  )
}

export default ProductCard