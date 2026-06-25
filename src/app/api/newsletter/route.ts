import { NextResponse } from 'next/server';
import { createSubscriber, getAllSubscribers } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, name, referredBy } = body;

    if (!email || !email.includes('@')) {
      return NextResponse.json({ error: 'Valid email is required' }, { status: 400 });
    }

    const subscribers = getAllSubscribers();
    const existing = subscribers.find(s => s.email === email);
    if (existing) {
      return NextResponse.json({
        success: true,
        referralCode: existing.referralCode,
        message: 'You are already part of the Yarn Circle!',
      });
    }

    const subscriber = createSubscriber({
      email,
      name: name || undefined,
      referredBy: referredBy || undefined,
    });

    return NextResponse.json({
      success: true,
      referralCode: subscriber.referralCode,
      referralLink: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://yarnocide.com'}?ref=${subscriber.referralCode}`,
      discountCode: 'YARNCIRCLE15',
      message: 'Welcome to the Yarn Circle! Use code YARNCIRCLE15 for 15% off your first order.',
    });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to subscribe' }, { status: 500 });
  }
}

export async function GET() {
  const subscribers = getAllSubscribers();
  return NextResponse.json({ subscribers, total: subscribers.length });
}
