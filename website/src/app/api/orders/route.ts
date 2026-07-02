import { NextResponse } from 'next/server';
import { createOrder, getAllOrders } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { items, shippingAddress, paymentMethod, customerEmail, customerPhone } = body;

    // Validate required fields
    if (!items || !items.length) {
      return NextResponse.json({ error: 'Cart is empty' }, { status: 400 });
    }
    if (!shippingAddress || !shippingAddress.fullName || !shippingAddress.pincode) {
      return NextResponse.json({ error: 'Shipping address is required' }, { status: 400 });
    }
    if (!paymentMethod) {
      return NextResponse.json({ error: 'Payment method is required' }, { status: 400 });
    }

    // Calculate totals
    const subtotal = items.reduce(
      (sum: number, item: { product: { price: number }; quantity: number }) =>
        sum + item.product.price * item.quantity,
      0
    );
    const shipping = subtotal >= 2999 ? 0 : 99;
    const total = subtotal + shipping;

    // Generate order
    const orderData = {
      items,
      subtotal,
      shipping,
      discount: 0,
      totalAmount: total,
      status: 'pending' as const,
      paymentMethod,
      paymentStatus: (paymentMethod === 'cod' ? 'pending' : 'completed') as 'pending' | 'completed',
      shippingAddress,
      customerEmail,
      customerPhone,
      estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    };

    const order = createOrder(orderData);

    return NextResponse.json({
      success: true,
      order: {
        id: order.id,
        totalAmount: order.totalAmount,
        estimatedDelivery: order.estimatedDelivery,
        status: order.status,
      },
    });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 });
  }
}

export async function GET() {
  const orders = getAllOrders();
  return NextResponse.json({ orders, total: orders.length });
}
