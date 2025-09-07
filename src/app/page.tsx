// @ts-nocheck
"use client";

import { useEffect, useState } from "react";
import Header from "@/components/Header";
import ProductCard from "@/components/ProductCard";

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch("https://dummyjson.com/products?limit=20");
        const data = await res.json();
        setProducts(data.products || []);
      } catch (err) {
        console.error("Failed to load products:", err);
      }
    }

    fetchProducts();
  }, []);

  return (
    <>
      <Header />

      {/* Hero Banner */}
      <section className="w-full h-64 bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-700 text-white flex flex-col justify-center items-center text-center px-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-2">Welcome to DealGully</h1>
        <p className="text-lg md:text-xl">Your one-stop shop for awesome deals!</p>
      </section>

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto px-4 py-10">
        <h2 className="text-2xl font-semibold mb-6">Latest Products</h2>

        <div className="flex flex-wrap m-12">
          {products.length > 0 ? (
            products.map((item) => (
              <ProductCard key={item.id} props={item} />
            ))
          ) : (
            <p className="text-gray-500">Loading products...</p>
          )}
        </div>
      </div>
    </>
  );
}
