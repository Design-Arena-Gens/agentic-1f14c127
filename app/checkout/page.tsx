"use client";
import { useState } from 'react';
import { CartProvider, useCart } from '@context/CartContext';
import type { PaymentMethod } from '@lib/types';
import { EsewaCard, BankCard } from '@components/PaymentQRCards';
import { useRouter } from 'next/navigation';

function toBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function CheckoutInner() {
  const router = useRouter();
  const { items, totalNpr, clear } = useCart();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('COD');
  const [receipt, setReceipt] = useState<string | undefined>(undefined);
  const [submitting, setSubmitting] = useState(false);

  const onFile = async (f: File | null) => {
    if (!f) return setReceipt(undefined);
    const b64 = await toBase64(f);
    setReceipt(b64);
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (items.length === 0) return;
    const fd = new FormData(e.currentTarget);
    const payload = {
      items,
      totalNpr,
      customer: {
        fullName: String(fd.get('fullName') || ''),
        phone: String(fd.get('phone') || ''),
        email: String(fd.get('email') || ''),
        address: String(fd.get('address') || ''),
        city: String(fd.get('city') || ''),
        province: String(fd.get('province') || ''),
      },
      payment: {
        method: paymentMethod,
        receiptBase64: paymentMethod === 'COD' ? undefined : receipt,
      },
    };

    if ((paymentMethod === 'ESEWA' || paymentMethod === 'BANK') && !receipt) {
      alert('Please upload the payment receipt.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error('Order failed');
      const data = await res.json();
      clear();
      router.push(`/success?orderId=${data.id}`);
    } catch (err) {
      alert('Failed to place order. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="section">
      <h1>Checkout</h1>
      {items.length === 0 ? (
        <div>Your cart is empty.</div>
      ) : (
        <form onSubmit={submit} style={{ display:'grid', gap: 16, maxWidth: 720 }}>
          <div className="badge">Total: Rs. {totalNpr.toLocaleString()}</div>

          <div>
            <div style={{ fontWeight:700, marginBottom:8 }}>Customer Details</div>
            <div className="form-row">
              <input name="fullName" className="input" placeholder="Full name" required />
              <input name="phone" className="input" placeholder="Phone" required />
            </div>
            <div className="form-row" style={{ marginTop: 8 }}>
              <input name="email" className="input" placeholder="Email (optional)" />
              <input name="province" className="input" placeholder="Province" required />
            </div>
            <div className="form-row" style={{ marginTop: 8 }}>
              <input name="city" className="input" placeholder="City" required />
              <input name="address" className="input" placeholder="Delivery address" required />
            </div>
          </div>

          <div>
            <div style={{ fontWeight:700, marginBottom:8 }}>Payment Method</div>
            <div style={{ display:'flex', gap:12 }}>
              {(['COD','ESEWA','BANK'] as PaymentMethod[]).map(m => (
                <label key={m} style={{ border:'1px solid #eee', padding:'8px 12px', borderRadius:8, cursor:'pointer' }}>
                  <input type="radio" name="payment" value={m} checked={paymentMethod===m} onChange={() => setPaymentMethod(m)} />
                  <span style={{ marginLeft:8 }}>{m}</span>
                </label>
              ))}
            </div>
          </div>

          {(paymentMethod === 'ESEWA' || paymentMethod === 'BANK') && (
            <div>
              <div className="form-row">
                <div>{paymentMethod === 'ESEWA' ? <EsewaCard /> : <BankCard />}</div>
                <div>
                  <div style={{ fontWeight:700, marginBottom:8 }}>Upload Payment Receipt</div>
                  <input type="file" accept="image/*" onChange={e => onFile(e.target.files?.[0] ?? null)} />
                  <div className="muted" style={{ marginTop:8, fontSize:13 }}>Attach screenshot/photo of payment confirmation.</div>
                  {receipt && (
                    <div style={{ marginTop: 8 }}>
                      <img src={receipt} alt="Receipt preview" style={{ maxWidth: 240, border:'1px solid #eee', borderRadius:8 }} />
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          <button className="btn" type="submit" disabled={submitting}>{submitting ? 'Placing Order...' : 'Place Order'}</button>
        </form>
      )}
    </section>
  );
}

export default function CheckoutPage() {
  return (
    <CartProvider>
      <CheckoutInner />
    </CartProvider>
  );
}
