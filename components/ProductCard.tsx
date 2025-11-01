"use client";
import Image from 'next/image';
import { useState } from 'react';
import type { Product } from '@lib/types';
import { useCart } from '@context/CartContext';

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const [size, setSize] = useState(product.sizes[0]);

  return (
    <div className="card">
      <div style={{ position: 'relative', width: '100%', aspectRatio: '1/1', background: '#fafafa' }}>
        <Image src={product.image} alt={product.name} fill sizes="(max-width: 768px) 100vw, 33vw" style={{ objectFit: 'cover' }} />
      </div>
      <div className="card-body">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <div style={{ fontWeight: 700 }}>{product.name}</div>
          <div className="price">Rs. {product.priceNpr.toLocaleString()}</div>
        </div>
        <div className="muted">{product.team}</div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span className="muted">Size:</span>
          <select className="select" value={size} onChange={e => setSize(e.target.value)}>
            {product.sizes.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <button className="btn" onClick={() => add(product.id, size)}>Add to cart</button>
      </div>
    </div>
  );
}
