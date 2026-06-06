import { NextResponse } from 'next/server';

// In production, use a database
const subscribers: { id: string; email: string; name?: string; referralCode: string; referredBy?: string; discountUsed: boolean; createdAt: string }[] = [];

function generateReferralCode(email: string): string {
  const name = email.split('@')[0].toUpperCase().slice(0, 6);
  const suffix = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${name}${suffix}`;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, name, referredBy } = body;

    if (!email || !email.includes('@')) {
      return NextResponse.json({ error: 'Valid email is required' }, { status: 400 });
    }

    // Check for duplicate
    const existing = subscribers.find(s => s.email === email);
    if (existing) {
      return NextResponse.json({
        success: true,
        referralCode: existing.referralCode,
        message: 'You are already part of the Yarn Circle!',
      });
    }

    const referralCode = generateReferralCode(email);

    const subscriber = {
      id: `sub-${Date.now()}`,
      email,
      name: name || undefined,
      referralCode,
      referredBy: referredBy || undefined,
      discountUsed: false,
      createdAt: new Date().toISOString(),
    };

    subscribers.push(subscriber);

    return NextResponse.json({
      success: true,
      referralCode,
      referralLink: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://yarnocide.com'}?ref=${referralCode}`,
      discountCode: 'YARNCIRCLE15',
      message: 'Welcome to the Yarn Circle! Use code YARNCIRCLE15 for 15% off your first order.',
    });
  } catch {
    return NextResponse.json({ error: 'Failed to subscribe' }, { status: 500 });
  }
}

export async function GET() {
  // In production, this would be protected by admin auth
  return NextResponse.json({ subscribers, total: subscribers.length });
}
