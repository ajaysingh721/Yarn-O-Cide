import { NextResponse } from 'next/server';

// In production, this would integrate with a database
// For now, we store orders in memory (resets on server restart)
const orders: Record<string, unknown>[] = [];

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
    const order = {
      id: `ORD-${Date.now()}`,
      items,
      subtotal,
      shipping,
      discount: 0,
      totalAmount: total,
      status: 'pending',
      paymentMethod,
      paymentStatus: paymentMethod === 'cod' ? 'pending' : 'completed',
      shippingAddress,
      customerEmail,
      customerPhone,
      estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    orders.push(order);

    // ============================================
    // PAYMENT GATEWAY INTEGRATION STUB
    // ============================================
    // Razorpay Integration:
    // const razorpay = new Razorpay({
    //   key_id: process.env.RAZORPAY_KEY_ID!,
    //   key_secret: process.env.RAZORPAY_KEY_SECRET!,
    // });
    // const razorpayOrder = await razorpay.orders.create({
    //   amount: total * 100, // Razorpay expects paise
    //   currency: 'INR',
    //   receipt: order.id,
    //   payment_capture: true,
    // });
    //
    // Stripe Integration:
    // const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
    // const paymentIntent = await stripe.paymentIntents.create({
    //   amount: total * 100,
    //   currency: 'inr',
    //   metadata: { orderId: order.id },
    //   payment_method_types: ['card', 'upi'],
    // });
    // ============================================

    return NextResponse.json({
      success: true,
      order: {
        id: order.id,
        totalAmount: order.totalAmount,
        estimatedDelivery: order.estimatedDelivery,
        status: order.status,
      },
    });
  } catch {
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 });
  }
}

export async function GET() {
  // In production, this would be protected by admin auth
  return NextResponse.json({ orders, total: orders.length });
}
