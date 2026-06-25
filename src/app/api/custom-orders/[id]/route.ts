import { NextResponse } from 'next/server';
import { updateCustomOrder, getCustomOrderById } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const updated = updateCustomOrder(id, body);
    
    if (!updated) {
      return NextResponse.json({ error: 'Custom order not found' }, { status: 404 });
    }
    
    return NextResponse.json({ success: true, order: updated });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to update custom order' }, { status: 500 });
  }
}

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const order = getCustomOrderById(id);
    if (!order) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json(order);
  } catch {
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
