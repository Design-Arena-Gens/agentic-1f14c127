"use client";
import React, { createContext, useContext, useMemo, useState } from 'react';
import type { CartItem, Product } from '@lib/types';
import products from '@data/products.json';

function findProduct(productId: string): Product | undefined {
  return (products as Product[]).find(p => p.id === productId);
}

type CartContextValue = {
  items: CartItem[];
  add: (productId: string, size: string) => void;
  remove: (productId: string, size: string) => void;
  clear: () => void;
  totalNpr: number;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = window.localStorage.getItem('cart');
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const persist = (next: CartItem[]) => {
    setItems(next);
    if (typeof window !== 'undefined') {
      try { window.localStorage.setItem('cart', JSON.stringify(next)); } catch {}
    }
  };

  const add = (productId: string, size: string) => {
    const product = findProduct(productId);
    if (!product) return;
    const key = `${productId}__${size}`;
    const next = [...items];
    const idx = next.findIndex(i => `${i.productId}__${i.size}` === key);
    if (idx !== -1) {
      next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
    } else {
      next.push({ productId, name: product.name, priceNpr: product.priceNpr, size, quantity: 1 });
    }
    persist(next);
  };

  const remove = (productId: string, size: string) => {
    const key = `${productId}__${size}`;
    const next = items.filter(i => `${i.productId}__${i.size}` !== key);
    persist(next);
  };

  const clear = () => persist([]);

  const totalNpr = useMemo(() => items.reduce((sum, i) => sum + i.priceNpr * i.quantity, 0), [items]);

  const value = useMemo(() => ({ items, add, remove, clear, totalNpr }), [items, totalNpr]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
