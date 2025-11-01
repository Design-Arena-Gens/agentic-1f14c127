import './globals.css';
import Link from 'next/link';

export const metadata = {
  title: 'Jersey Store Nepal',
  description: 'Order football jerseys with delivery all over Nepal',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="header">
          <div className="container nav">
            <Link href="/" className="brand">Jersey Store Nepal</Link>
            <nav style={{ display: 'flex', gap: 12 }}>
              <Link href="/" className="btn secondary">Home</Link>
              <Link href="/cart" className="btn secondary">Cart</Link>
              <Link href="/admin" className="btn secondary">Admin</Link>
            </nav>
          </div>
        </header>
        <main className="container">{children}</main>
        <footer className="footer container">
          <div>Delivery all over Nepal. Payments: COD, eSewa, Bank transfer.</div>
        </footer>
      </body>
    </html>
  );
}
