"use client";
import products from '@data/products.json';
import type { Product } from '@lib/types';
import ProductCard from '@components/ProductCard';
import { CartProvider } from '@context/CartContext';

export default function HomePage() {
  return (
    <CartProvider>
      <section className="section">
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'end', marginBottom: 16 }}>
          <div>
            <h1 style={{ margin: 0 }}>Football Jerseys</h1>
            <div className="muted">Premium quality jerseys. Delivery all over Nepal.</div>
          </div>
        </div>
        <div className="grid">
          {(products as Product[]).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </CartProvider>
  );
}
