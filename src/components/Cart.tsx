'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/contexts/CartContext';

export default function Cart() {
  const { 
    cartItems, 
    removeFromCart, 
    updateCartItemQuantity, 
    cartCount 
  } = useCart();

  const handleQuantityChange = (itemId: string, newQuantity: number) => {
    updateCartItemQuantity(itemId, newQuantity);
  };

  const handleRemoveItem = (itemId: string) => {
    removeFromCart(itemId);
  };

  const calculateTotal = () => {
    return cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    ).toFixed(2);
  };

  if (cartItems.length === 0) {
    return (
      <div className="p-4 text-center">
        <h2 className="text-2xl font-bold mb-4">Your Cart</h2>
        <p className="text-gray-600">Your cart is empty</p>
        <Link 
          href="/" 
          className="mt-4 inline-block bg-amber-500 text-white py-2 px-4 rounded hover:bg-amber-600 transition"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Your Cart</h2>
      <div className="space-y-4">
        {cartItems.map((item) => (
          <div key={item.id} className="flex items-center p-4 border rounded-lg">
            <div className="w-20 h-20 relative mr-4">
              <Image
                src={item.thumbnail}
                alt={item.title}
                fill
                className="object-cover rounded"
              />
            </div>
            <div className="flex-1">
              <h3 className="font-medium">{item.title}</h3>
              <p className="text-gray-600">${item.price.toFixed(2)}</p>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => handleQuantityChange(item.id, Math.max(1, item.quantity - 1))}
                className="w-8 h-8 flex items-center justify-center border rounded"
                disabled={item.quantity <= 1}
              >
                -
              </button>
              <span>{item.quantity}</span>
              <button
                onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                className="w-8 h-8 flex items-center justify-center border rounded"
              >
                +
              </button>
              <button
                onClick={() => handleRemoveItem(item.id)}
                className="ml-4 text-red-500"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 border-t pt-4">
        <div className="flex justify-between text-lg font-bold">
          <span>Total:</span>
          <span>${calculateTotal()}</span>
        </div>
        <button className="w-full mt-4 bg-amber-500 text-white py-2 px-4 rounded hover:bg-amber-600">
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}
