import Image from 'next/image';

export function EsewaCard() {
  return (
    <div style={{ border:'1px solid #eee', borderRadius:12, padding:12 }}>
      <div style={{ fontWeight:700, marginBottom:8 }}>eSewa QR</div>
      <div className="muted" style={{ marginBottom:8 }}>Scan to pay via eSewa</div>
      <div style={{ position:'relative', width:220, height:220, margin:'0 auto' }}>
        <Image src="/qr/esewa-qr.svg" alt="eSewa QR" fill sizes="220px" />
      </div>
      <div className="muted" style={{ marginTop:8, fontSize:13 }}>Account: 98XXXXXXXX (Example)</div>
    </div>
  );
}

export function BankCard() {
  return (
    <div style={{ border:'1px solid #eee', borderRadius:12, padding:12 }}>
      <div style={{ fontWeight:700, marginBottom:8 }}>Bank Transfer QR</div>
      <div className="muted" style={{ marginBottom:8 }}>Scan to pay via mobile banking</div>
      <div style={{ position:'relative', width:220, height:220, margin:'0 auto' }}>
        <Image src="/qr/bank-qr.svg" alt="Bank QR" fill sizes="220px" />
      </div>
      <div className="muted" style={{ marginTop:8, fontSize:13 }}>A/C: 00-00-00000-00 (Example)</div>
    </div>
  );
}
