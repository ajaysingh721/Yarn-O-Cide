import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get('code');

  if (!code) {
    return NextResponse.json({ error: 'Referral code is required' }, { status: 400 });
  }

  // In production, this would look up from the database
  // For now, return mock data
  return NextResponse.json({
    code,
    link: `https://yarnocide.com?ref=${code}`,
    totalReferrals: Math.floor(Math.random() * 10),
    discountEarned: Math.floor(Math.random() * 5) * 100,
    discountPerReferral: 100,
    maxDiscount: 1000,
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email } = body;

    if (!email || !email.includes('@')) {
      return NextResponse.json({ error: 'Valid email is required' }, { status: 400 });
    }

    const name = email.split('@')[0].toUpperCase().slice(0, 6);
    const suffix = Math.random().toString(36).substring(2, 6).toUpperCase();
    const code = `${name}${suffix}`;

    return NextResponse.json({
      success: true,
      code,
      link: `https://yarnocide.com?ref=${code}`,
      message: 'Share your link! You both get ₹100 off for each successful referral.',
    });
  } catch {
    return NextResponse.json({ error: 'Failed to generate referral code' }, { status: 500 });
  }
}
