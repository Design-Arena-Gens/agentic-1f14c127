"use client";
import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

function SuccessInner() {
  const params = useSearchParams();
  const orderId = params.get('orderId');
  return (
    <section className="section">
      <h1>Thank you!</h1>
      <p>Your order has been placed successfully.</p>
      {orderId && <p>Order ID: <span className="badge">{orderId}</span></p>}
      <p className="muted">We will contact you soon for delivery confirmation.</p>
      <Link className="btn" href="/">Continue Shopping</Link>
    </section>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={<div className="section">Loading...</div>}>
      <SuccessInner />
    </Suspense>
  );
}
