"use client";
import Link from 'next/link';
import { CartProvider, useCart } from '@context/CartContext';
import CartTable from '@components/CartTable';

function CartInner() {
  const { items } = useCart();
  return (
    <section className="section">
      <h1>Cart</h1>
      <CartTable />
      <div style={{ marginTop: 16 }}>
        {items.length > 0 && (
          <Link className="btn" href="/checkout">Proceed to Checkout</Link>
        )}
      </div>
    </section>
  );
}

export default function CartPage() {
  return (
    <CartProvider>
      <CartInner />
    </CartProvider>
  );
}
