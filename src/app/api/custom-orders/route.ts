import { NextResponse } from 'next/server';
import { createCustomOrder, getAllCustomOrders } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      yarnType,
      colors,
      itemType,
      measurements,
      additionalNotes,
      customerName,
      customerEmail,
      customerPhone,
    } = body;

    // Validate required fields
    if (!yarnType) {
      return NextResponse.json({ error: 'Yarn type is required' }, { status: 400 });
    }
    if (!colors || !colors.length) {
      return NextResponse.json({ error: 'At least one color must be selected' }, { status: 400 });
    }
    if (!itemType) {
      return NextResponse.json({ error: 'Item type is required' }, { status: 400 });
    }
    if (!customerName || !customerEmail) {
      return NextResponse.json({ error: 'Contact information is required' }, { status: 400 });
    }

    const orderData = {
      yarnType,
      colors,
      itemType,
      measurements: measurements || {},
      referenceImages: [],
      additionalNotes: additionalNotes || '',
      customerName,
      customerEmail,
      customerPhone,
      status: 'submitted' as const,
    };

    const customOrder = createCustomOrder(orderData);

    return NextResponse.json({
      success: true,
      order: {
        id: customOrder.id,
        status: customOrder.status,
        message: 'Your custom order has been submitted! We will get back to you within 48 hours with a quote.',
      },
    });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to submit custom order' }, { status: 500 });
  }
}

export async function GET() {
  const orders = getAllCustomOrders();
  return NextResponse.json({ orders, total: orders.length });
}
