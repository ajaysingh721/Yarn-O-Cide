import { NextResponse } from 'next/server';

// In production, this would use a database and email service
const customOrders: Record<string, unknown>[] = [];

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

    const customOrder = {
      id: `CUST-${Date.now()}`,
      yarnType,
      colors,
      itemType,
      measurements: measurements || {},
      referenceImages: [], // File upload handled separately
      additionalNotes: additionalNotes || '',
      customerName,
      customerEmail,
      customerPhone,
      status: 'submitted',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    customOrders.push(customOrder);

    // ============================================
    // EMAIL NOTIFICATION STUB
    // ============================================
    // Send confirmation email to customer:
    // await sendEmail({
    //   to: customerEmail,
    //   subject: `Custom Order Received - ${customOrder.id}`,
    //   template: 'custom-order-confirmation',
    //   data: {
    //     customerName,
    //     orderId: customOrder.id,
    //     yarnType,
    //     colors,
    //     itemType,
    //   },
    // });
    //
    // Send notification email to admin:
    // await sendEmail({
    //   to: process.env.ADMIN_EMAIL!,
    //   subject: `New Custom Order - ${customOrder.id}`,
    //   template: 'admin-custom-order-notification',
    //   data: customOrder,
    // });
    // ============================================

    return NextResponse.json({
      success: true,
      order: {
        id: customOrder.id,
        status: customOrder.status,
        message: 'Your custom order has been submitted! We will get back to you within 48 hours with a quote.',
      },
    });
  } catch {
    return NextResponse.json({ error: 'Failed to submit custom order' }, { status: 500 });
  }
}

export async function GET() {
  // In production, this would be protected by admin auth
  return NextResponse.json({ orders: customOrders, total: customOrders.length });
}
