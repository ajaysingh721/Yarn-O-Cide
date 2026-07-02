import { NextResponse } from 'next/server';
import { searchProducts, createProduct } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category') || undefined;
    const search = searchParams.get('search') || undefined;
    const sort = searchParams.get('sort') || undefined;
    const featured = searchParams.get('featured') || undefined;

    const result = searchProducts(search, category, sort, featured);

    return Response.json(result);
  } catch (error) {
    console.error('Error in GET /api/products:', error);
    return Response.json({ error: 'Failed to fetch products' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const product = createProduct(data);
    return Response.json(product, { status: 201 });
  } catch (error: any) {
    console.error('Error in POST /api/products:', error);
    return Response.json({ error: error.message || 'Failed to create product' }, { status: 500 });
  }
}
