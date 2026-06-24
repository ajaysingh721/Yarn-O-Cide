import { getProductById, updateProduct, deleteProduct } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const product = getProductById(id);
    
    if (!product) {
      return Response.json({ error: 'Product not found' }, { status: 404 });
    }
    
    return Response.json(product);
  } catch (error: any) {
    console.error(`Error in GET /api/products/[id]:`, error);
    return Response.json({ error: error.message || 'Failed to fetch product' }, { status: 500 });
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const data = await request.json();
    
    const product = updateProduct(id, data);
    
    if (!product) {
      return Response.json({ error: 'Product not found' }, { status: 404 });
    }
    
    return Response.json(product);
  } catch (error: any) {
    console.error(`Error in PUT /api/products/[id]:`, error);
    return Response.json({ error: error.message || 'Failed to update product' }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const success = deleteProduct(id);
    
    if (!success) {
      return Response.json({ error: 'Product not found or delete failed' }, { status: 404 });
    }
    
    return Response.json({ success: true });
  } catch (error: any) {
    console.error(`Error in DELETE /api/products/[id]:`, error);
    return Response.json({ error: error.message || 'Failed to delete product' }, { status: 500 });
  }
}
