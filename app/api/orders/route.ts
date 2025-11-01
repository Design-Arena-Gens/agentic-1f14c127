import { NextRequest, NextResponse } from 'next/server';
import { addOrder, getOrders } from '@lib/store';
import { Order } from '@lib/types';
import { nanoid } from 'nanoid';

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';

export async function GET(req: NextRequest) {
  const admin = req.headers.get('x-admin');
  if (admin !== ADMIN_PASSWORD) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const orders = await getOrders();
  return NextResponse.json({ orders });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const now = new Date().toISOString();
    const order: Order = {
      id: nanoid(12),
      items: body.items,
      totalNpr: body.totalNpr,
      customer: body.customer,
      payment: {
        method: body.payment?.method,
        receiptBase64: body.payment?.receiptBase64,
        status: 'pending',
      },
      createdAt: now,
    };

    // Basic validation
    if (!order.items?.length) return NextResponse.json({ error: 'No items' }, { status: 400 });
    if (!order.customer?.fullName || !order.customer?.phone || !order.customer?.address) {
      return NextResponse.json({ error: 'Missing customer fields' }, { status: 400 });
    }
    if ((order.payment.method === 'ESEWA' || order.payment.method === 'BANK') && !order.payment.receiptBase64) {
      return NextResponse.json({ error: 'Receipt required' }, { status: 400 });
    }

    await addOrder(order);
    return NextResponse.json(order, { status: 201 });
  } catch (e) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
