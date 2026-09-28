import { NextResponse } from 'next/server';
import { getAllSubscribers, createSubscriber } from '@/lib/db';

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://yarnocide.com';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get('code');

  if (!code) {
    return NextResponse.json({ error: 'Referral code is required' }, { status: 400 });
  }

  const subscribers = getAllSubscribers();
  const owner = subscribers.find(s => s.referralCode === code);

  if (!owner) {
    return NextResponse.json({ error: 'Referral code not found' }, { status: 404 });
  }

  const referredCount = subscribers.filter(s => s.referredBy === code).length;
  const discountEarned = referredCount * 150;

  return NextResponse.json({
    code,
    link: `${BASE_URL}?ref=${code}`,
    totalReferrals: referredCount,
    discountEarned,
    discountPerReferral: 150,
    maxDiscount: 1500,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email } = body;

    if (!email || !email.includes('@')) {
      return NextResponse.json({ error: 'Valid email is required' }, { status: 400 });
    }

    const subscribers = getAllSubscribers();
    const existing = subscribers.find(s => s.email === email);

    if (existing) {
      const referredCount = subscribers.filter(s => s.referredBy === existing.referralCode).length;
      return NextResponse.json({
        success: true,
        code: existing.referralCode,
        link: `${BASE_URL}?ref=${existing.referralCode}`,
        totalReferrals: referredCount,
        discountEarned: referredCount * 150,
        message: 'Here is your referral link!',
      });
    }

    const subscriber = createSubscriber({ email });
    return NextResponse.json({
      success: true,
      code: subscriber.referralCode,
      link: `${BASE_URL}?ref=${subscriber.referralCode}`,
      totalReferrals: 0,
      discountEarned: 0,
      message: 'Share your link! You both get ₹150 off for each successful referral.',
    });
  } catch {
    return NextResponse.json({ error: 'Failed to generate referral code' }, { status: 500 });
  }
}
