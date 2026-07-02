import { NextResponse } from 'next/server';
import { deliveryZones } from '@/data';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const pincode = searchParams.get('pincode');

  if (!pincode || pincode.length !== 6) {
    return NextResponse.json({ error: 'Valid 6-digit PIN code is required' }, { status: 400 });
  }

  const zone = deliveryZones[pincode];

  if (zone) {
    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + zone.days);

    const expressDate = zone.expressAvailable && zone.expressDays
      ? (() => { const d = new Date(); d.setDate(d.getDate() + zone.expressDays); return d; })()
      : null;

    return NextResponse.json({
      available: true,
      pincode,
      city: zone.city,
      state: zone.state,
      estimatedDays: zone.days,
      estimatedDeliveryDate: deliveryDate.toISOString(),
      shippingCost: zone.cost,
      expressAvailable: zone.expressAvailable,
      expressDays: zone.expressDays,
      expressCost: zone.expressCost,
      expressDeliveryDate: expressDate?.toISOString(),
    });
  }

  // Default delivery for unknown pincodes
  const defaultDate = new Date();
  defaultDate.setDate(defaultDate.getDate() + 7);

  return NextResponse.json({
    available: true,
    pincode,
    city: 'Unknown',
    state: 'Unknown',
    estimatedDays: 7,
    estimatedDeliveryDate: defaultDate.toISOString(),
    shippingCost: 99,
    expressAvailable: false,
  });
}
