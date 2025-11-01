"use client";
import { useCart } from '@context/CartContext';

export default function CartTable() {
  const { items, remove, totalNpr } = useCart();
  if (!items.length) return <div>Your cart is empty.</div>;
  return (
    <div>
      <table className="table">
        <thead>
          <tr>
            <th>Product</th>
            <th>Size</th>
            <th>Qty</th>
            <th>Price</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {items.map((i) => (
            <tr key={`${i.productId}__${i.size}`}>
              <td>{i.name}</td>
              <td>{i.size}</td>
              <td>{i.quantity}</td>
              <td>Rs. {(i.priceNpr * i.quantity).toLocaleString()}</td>
              <td><button className="btn secondary" onClick={() => remove(i.productId, i.size)}>Remove</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{ display:'flex', justifyContent:'space-between', marginTop: 12 }}>
        <div className="muted">Delivery all over Nepal</div>
        <div style={{ fontWeight: 800 }}>Total: Rs. {totalNpr.toLocaleString()}</div>
      </div>
    </div>
  );
}
