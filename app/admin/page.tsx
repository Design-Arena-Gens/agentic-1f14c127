"use client";
import { useEffect, useMemo, useState } from 'react';
import type { Order } from '@lib/types';

const DEFAULT_ADMIN_PASSWORD = 'admin123';

export default function AdminPage() {
  const [password, setPassword] = useState('');
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const header = useMemo(() => ({ 'x-admin': password || DEFAULT_ADMIN_PASSWORD }), [password]);

  const load = async () => {
    setLoading(true); setError(null);
    try {
      const res = await fetch('/api/orders', { headers: header });
      if (!res.ok) throw new Error('Unauthorized or failed');
      const data = await res.json();
      setOrders(data.orders as Order[]);
    } catch (e: any) {
      setError(e.message || 'Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const verify = async (id: string) => {
    try {
      const res = await fetch(`/api/orders/${id}`, { method: 'PATCH', headers: { ...header, 'Content-Type':'application/json' }, body: JSON.stringify({ status: 'verified' }) });
      if (!res.ok) throw new Error('Failed to verify');
      await load();
    } catch (e: any) {
      alert(e.message || 'Failed');
    }
  };

  return (
    <section className="section">
      <h1>Admin Orders</h1>
      <div style={{ display:'flex', gap:8, alignItems:'center', marginBottom:12 }}>
        <input className="input" type="password" value={password} placeholder={`Admin password (default: ${DEFAULT_ADMIN_PASSWORD})`} onChange={e => setPassword(e.target.value)} style={{ maxWidth: 320 }} />
        <button className="btn secondary" onClick={load}>Refresh</button>
      </div>
      {loading && <div>Loading...</div>}
      {error && <div style={{ color:'crimson' }}>{error}</div>}
      {orders && (
        <table className="table">
          <thead>
            <tr>
              <th>Order</th>
              <th>Customer</th>
              <th>Items</th>
              <th>Payment</th>
              <th>Receipt</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(o => (
              <tr key={o.id}>
                <td>
                  <div>#{o.id.slice(0,6)}</div>
                  <div className="muted" style={{ fontSize:12 }}>{new Date(o.createdAt).toLocaleString()}</div>
                  <div className="badge">Rs. {o.totalNpr.toLocaleString()}</div>
                </td>
                <td>
                  <div>{o.customer.fullName}</div>
                  <div className="muted" style={{ fontSize:12 }}>{o.customer.phone}</div>
                  <div className="muted" style={{ fontSize:12 }}>{o.customer.address}, {o.customer.city}, {o.customer.province}</div>
                </td>
                <td>
                  <div style={{ fontSize:13 }}>
                    {o.items.map(i => (
                      <div key={`${i.productId}__${i.size}`}>{i.name} ({i.size}) x {i.quantity}</div>
                    ))}
                  </div>
                </td>
                <td>
                  <div>{o.payment.method}</div>
                  <div className="badge" style={{ background: o.payment.status==='verified' ? '#ecfdf5' : '#fff7ed', color: o.payment.status==='verified' ? '#065f46' : '#9a3412' }}>{o.payment.status}</div>
                </td>
                <td>
                  {o.payment.receiptBase64 ? (
                    <a href={o.payment.receiptBase64} target="_blank">View</a>
                  ) : (
                    <span className="muted">N/A</span>
                  )}
                </td>
                <td>
                  {o.payment.status !== 'verified' && (
                    <button className="btn" onClick={() => verify(o.id)}>Mark Verified</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}
