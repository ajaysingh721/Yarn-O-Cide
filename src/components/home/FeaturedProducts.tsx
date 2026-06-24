'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Star, ShoppingBag, AlertTriangle, Loader2 } from 'lucide-react';
import { useCartStore } from '@/stores/cart-store';
import type { Product } from '@/types';

function formatPrice(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={13}
          className={
            i < Math.round(rating)
              ? 'text-gold fill-gold'
              : 'text-text-muted'
          }
        />
      ))}
    </div>
  );
}

function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  const [adding, setAdding] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setAdding(true);
    addItem(product, 1, product.sizes?.[0], product.colors?.[0]?.name);
    openCart();
    setTimeout(() => setAdding(false), 600);
  };

  return (
    <Link href={`/shop/${product.slug}`} className="group card flex flex-col">
      {/* Image wrapper */}
      <div className="relative overflow-hidden aspect-square bg-obsidian">
        {product.images?.[0] ? (
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-text-muted">No Image</div>
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.isNew && <span className="badge-pink">NEW</span>}
          {product.isLimitedEdition && <span className="badge-gold">LIMITED</span>}
          {product.compareAtPrice && product.compareAtPrice > product.price && (
            <span className="badge-success">
              {Math.round(
                ((product.compareAtPrice - product.price) /
                  product.compareAtPrice) *
                  100
              )}
              % OFF
            </span>
          )}
        </div>

        {/* Scarcity badge */}
        {product.stockCount < 5 && product.inStock && (
          <div className="absolute bottom-3 left-3 right-3">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-obsidian/90 backdrop-blur-sm border border-warning/30 text-warning text-xs font-semibold">
              <AlertTriangle size={12} />
              Only {product.stockCount} left!
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        {/* Category */}
        <span className="text-text-muted text-xs uppercase tracking-wider font-semibold mb-1">
          {product.category.replace(/-/g, ' ')}
        </span>

        {/* Name */}
        <h3 className="text-white font-heading font-bold text-base mb-2 group-hover:text-neon-pink transition-colors line-clamp-2">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <StarRating rating={product.rating} />
          <span className="text-text-muted text-xs">
            ({product.reviewCount})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mt-auto mb-3">
          <span className="text-neon-pink font-heading font-bold text-lg">
            {formatPrice(product.price)}
          </span>
          {product.compareAtPrice && product.compareAtPrice > product.price && (
            <span className="text-text-muted text-sm line-through">
              {formatPrice(product.compareAtPrice)}
            </span>
          )}
        </div>

        {/* Add to cart */}
        <button
          onClick={handleAddToCart}
          disabled={adding || !product.inStock}
          className="btn-primary w-full flex items-center justify-center gap-2 text-sm !py-2.5 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ShoppingBag size={16} />
          {adding ? 'Added!' : product.inStock ? 'Add to Cart' : 'Sold Out'}
        </button>
      </div>
    </Link>
  );
}

export default function FeaturedProducts() {
  const [featured, setFeatured] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/products?featured=true')
      .then(res => res.json())
      .then(data => {
        setFeatured(data.products || []);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching featured products', err);
        setLoading(false);
      });
  }, []);

  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-obsidian-light/50">
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="text-center mb-14">
          <h2 className="section-heading mb-4">
            HANDPICKED <span className="gradient-text">FOR YOU</span>
          </h2>
          <p className="section-subheading mx-auto">
            Our artisans&apos; favorites — each piece a rebellion in thread
          </p>
        </div>

        {/* Products grid */}
        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="animate-spin text-neon-pink" size={32} />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {featured.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* View all link */}
        <div className="text-center mt-12">
          <Link href="/shop" className="btn-secondary inline-flex items-center gap-2">
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
}
