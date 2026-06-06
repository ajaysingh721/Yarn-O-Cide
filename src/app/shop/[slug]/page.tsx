import { notFound } from 'next/navigation';
import { products, reviews } from '@/data';
import ProductDetailClient from '@/components/ProductDetailClient';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const productReviews = reviews.filter((r) => r.productId === product.id);

  return <ProductDetailClient product={product} productReviews={productReviews} />;
}
