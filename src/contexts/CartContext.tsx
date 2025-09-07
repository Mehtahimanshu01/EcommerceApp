'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { CartItem, getCart, addToCart as addToCartUtil, removeFromCart as removeFromCartUtil, updateCartItemQuantity as updateCartItemQuantityUtil } from '@/utils/cartUtils';

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: Omit<CartItem, 'quantity'>) => void;
  removeFromCart: (productId: string) => void;
  updateCartItemQuantity: (productId: string, quantity: number) => void;
  cartCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartCount, setCartCount] = useState(0);

  // Load cart from localStorage on mount
  useEffect(() => {
    const cart = getCart();
    setCartItems(cart);
    updateCartCount(cart);
  }, []);

  // Update cart count whenever cart items change
  const updateCartCount = (items: CartItem[]) => {
    const count = items.reduce((total, item) => total + item.quantity, 0);
    setCartCount(count);
  };

  // Handle storage events (changes from other tabs)
  useEffect(() => {
    const handleStorageChange = () => {
      const updatedCart = getCart();
      setCartItems(updatedCart);
      updateCartCount(updatedCart);
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const addToCart = (product: Omit<CartItem, 'quantity'>) => {
    const updatedCart = addToCartUtil(product);
    setCartItems(updatedCart);
    updateCartCount(updatedCart);
  };

  const removeFromCart = (productId: string) => {
    const updatedCart = removeFromCartUtil(productId);
    setCartItems(updatedCart);
    updateCartCount(updatedCart);
  };

  const updateCartItemQuantity = (productId: string, quantity: number) => {
    const updatedCart = updateCartItemQuantityUtil(productId, quantity);
    setCartItems(updatedCart);
    updateCartCount(updatedCart);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateCartItemQuantity,
        cartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
