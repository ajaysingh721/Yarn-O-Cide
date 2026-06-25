import { seedDatabase, seedExtraData } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function POST() {
  try {
    const pCount = seedDatabase();
    const eCount = seedExtraData();
    const count = pCount + eCount;
    return Response.json({ success: true, count, message: count > 0 ? `Seeded ${count} products` : 'Database already seeded' });
  } catch (error: any) {
    console.error('Error in POST /api/products/seed:', error);
    return Response.json({ error: error.message || 'Failed to seed database' }, { status: 500 });
  }
}
