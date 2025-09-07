"use client";

import dynamic from 'next/dynamic';
import { useState, useEffect } from 'react';

// Import the Cart component with SSR disabled to prevent hydration issues with localStorage
const Cart = dynamic(() => import('@/components/Cart'), { ssr: false });

export default function CartPage() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Your Shopping Cart</h1>
      <Cart />
    </div>
  );
}
