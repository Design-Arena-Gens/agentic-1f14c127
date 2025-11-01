import { NextRequest, NextResponse } from 'next/server';
import { updateOrderStatus } from '@lib/store';

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const admin = req.headers.get('x-admin');
  if (admin !== ADMIN_PASSWORD) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = await req.json();
    const status = body.status === 'verified' ? 'verified' : 'pending';
    const updated = await updateOrderStatus(params.id, status);
    if (!updated) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json(updated);
  } catch (e) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
