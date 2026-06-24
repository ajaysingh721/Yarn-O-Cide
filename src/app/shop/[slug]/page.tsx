import { notFound } from 'next/navigation';
import { reviews } from '@/data';
import { getProductBySlug } from '@/lib/db';
import ProductDetailClient from '@/components/ProductDetailClient';

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamic = 'force-dynamic';

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  // Still use static reviews for now, since we haven't built a review DB table
  const productReviews = reviews.filter((r) => r.productId === product.id);

  return <ProductDetailClient product={product} productReviews={productReviews} />;
}
