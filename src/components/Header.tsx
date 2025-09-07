"use client";
import React from "react";
import Link from "next/link";
import { CartCounter } from "./CartCounter";

export default function Header() {
  return (
    <header className="flex items-center justify-between px-6 py-3 bg-[#325686] text-white shadow-md">
      {/* Logo */}
      <Link
        href="/"
        className="text-2xl font-bold tracking-wide text-white hover:text-yellow-400 transition"
      >
        DealGully
      </Link>

      {/* Search Bar */}
      <form
        action="/search"
        method="GET"
        className="flex-1 mx-6 max-w-3xl flex items-center"
      >
        <input
          type="search"
          name="query"
          placeholder="Search products..."
          className="w-full px-4 py-2 rounded-l-md bg-white text-black focus:outline-none focus:ring-2 focus:ring-yellow-500"
        />
        <button
          type="submit"
          className="bg-yellow-400 text-black px-4 py-2 rounded-r-md hover:bg-yellow-500 transition"
        >
          Search
        </button>
      </form>

      {/* Icons */}
      <div className="flex items-center gap-4">
        <Link href="/fav" title="Wishlist" className="relative group">
          <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center text-black hover:bg-yellow-500 transition">
            ❤️
          </div>
        </Link>
        <Link href="/cart" title="Cart" className="relative group">
          <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center text-black hover:bg-yellow-500 transition relative">
            🛒
            <CartCounter />
          </div>
        </Link>
      </div>
    </header>
  );
}
