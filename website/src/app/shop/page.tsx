'use client';

import { useState, useMemo, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Search,
  SlidersHorizontal,
  Star,
  ShoppingCart,
  X,
  ChevronDown,
  AlertTriangle,
  Sparkles,
  PackageOpen,
  Loader2,
} from 'lucide-react';
import Navbar from '@/components/ui/Navbar';
import Footer from '@/components/ui/Footer';
import CartDrawer from '@/components/ui/CartDrawer';
import { categories } from '@/data';
import { useCartStore } from '@/stores/cart-store';
import type { ProductCategory, Product } from '@/types';

type SortOption = 'newest' | 'price-asc' | 'price-desc' | 'rating';

const sortLabels: Record<SortOption, string> = {
  newest: 'Newest',
  'price-asc': 'Price: Low → High',
  'price-desc': 'Price: High → Low',
  rating: 'Top Rated',
};

function formatPrice(price: number): string {
  return '₹' + price.toLocaleString('en-IN');
}

function StarRating({ rating, count }: { rating: number; count: number }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={13}
            className={
              star <= Math.round(rating)
                ? 'fill-gold text-gold'
                : 'fill-none text-text-muted'
            }
          />
        ))}
      </div>
      <span className="text-xs text-text-muted">
        {rating} ({count})
      </span>
    </div>
  );
}

export default function ShopPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<ProductCategory | 'all'>('all');
  const [sort, setSort] = useState<SortOption>('newest');
  const [sortOpen, setSortOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);

  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data.products || []);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch products', err);
        setLoading(false);
      });
  }, []);

  const filtered = useMemo(() => {
    let list = [...products];

    // Category filter
    if (activeCategory !== 'all') {
      list = list.filter((p) => p.category === activeCategory);
    }

    // Search filter
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    // Sort
    switch (sort) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
      default:
        list.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
    }

    return list;
  }, [search, activeCategory, sort, products]);

  function handleQuickAdd(productId: string) {
    const product = products.find((p) => p.id === productId);
    if (!product) return;
    addItem(
      product,
      1,
      product.sizes?.[0],
      product.colors?.[0]?.name
    );
    openCart();
  }

  return (
    <div className="min-h-screen flex flex-col bg-obsidian">
      <Navbar />
      <CartDrawer />

      {/* Hero Banner */}
      <section className="pt-24 pb-8 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <h1 className="section-heading">
            THE <span className="gradient-text">COLLECTION</span>
          </h1>
          <p className="section-subheading mx-auto mt-3">
            Handcrafted rebel threads — every stitch a revolution.
          </p>
        </div>
      </section>

      {/* Filters / Search bar */}
      <section className="px-4 sm:px-6 lg:px-8 pb-4">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
            {/* Search */}
            <div className="relative w-full md:w-80">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
              />
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="input-field pl-10 text-sm"
              />
              {search && (
                <button
                  onClick={() => setSearch('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-white transition-colors"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto">
              {/* Filter toggle (mobile) */}
              <button
                onClick={() => setFilterOpen(!filterOpen)}
                className="md:hidden btn-ghost flex items-center gap-2 text-sm"
              >
                <SlidersHorizontal size={16} />
                Filters
              </button>

              {/* Sort dropdown */}
              <div className="relative ml-auto md:ml-0">
                <button
                  onClick={() => setSortOpen(!sortOpen)}
                  className="btn-ghost flex items-center gap-2 text-sm"
                >
                  {sortLabels[sort]}
                  <ChevronDown
                    size={14}
                    className={`transition-transform ${sortOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {sortOpen && (
                  <div className="absolute right-0 top-full mt-2 w-48 bg-surface border border-border rounded-xl p-1 shadow-xl z-20 animate-scale-in">
                    {(Object.keys(sortLabels) as SortOption[]).map((opt) => (
                      <button
                        key={opt}
                        onClick={() => {
                          setSort(opt);
                          setSortOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                          sort === opt
                            ? 'bg-neon-pink/10 text-neon-pink font-semibold'
                            : 'text-text-secondary hover:text-white hover:bg-surface-hover'
                        }`}
                      >
                        {sortLabels[opt]}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Category Filters */}
          <div
            className={`mt-4 flex flex-wrap gap-2 ${
              filterOpen ? 'block' : 'hidden md:flex'
            }`}
          >
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                activeCategory === 'all'
                  ? 'bg-neon-pink text-white shadow-lg shadow-neon-pink-glow'
                  : 'bg-surface text-text-secondary border border-border hover:border-neon-pink/30 hover:text-white'
              }`}
            >
              All ({products.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as ProductCategory)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                  activeCategory === cat.id
                    ? 'bg-neon-pink text-white shadow-lg shadow-neon-pink-glow'
                    : 'bg-surface text-text-secondary border border-border hover:border-neon-pink/30 hover:text-white'
                }`}
              >
                {cat.icon} {cat.name} ({cat.productCount})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="flex-1 px-4 sm:px-6 lg:px-8 pb-16">
        <div className="mx-auto max-w-7xl">
          {loading ? (
            <div className="flex justify-center py-24">
              <Loader2 className="animate-spin text-neon-pink" size={32} />
            </div>
          ) : filtered.length === 0 ? (
            /* Empty state */
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <PackageOpen className="h-20 w-20 text-text-muted mb-4" />
              <h3 className="font-heading text-xl font-bold text-white mb-2">
                No products found
              </h3>
              <p className="text-text-secondary text-sm max-w-sm">
                Try adjusting your search or filters to find what you&apos;re looking for.
              </p>
              <button
                onClick={() => {
                  setSearch('');
                  setActiveCategory('all');
                }}
                className="btn-secondary mt-6"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <>
              <p className="text-sm text-text-muted mb-6">
                Showing {filtered.length} product{filtered.length !== 1 && 's'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filtered.map((product) => {
                  const discount =
                    product.compareAtPrice && product.compareAtPrice > product.price
                      ? Math.round(
                          ((product.compareAtPrice - product.price) /
                            product.compareAtPrice) *
                            100
                        )
                      : 0;

                  return (
                    <div key={product.id} className="card group flex flex-col">
                      {/* Image */}
                      <Link
                        href={`/shop/${product.slug}`}
                        className="relative aspect-square overflow-hidden bg-obsidian-light"
                      >
                        <Image
                          src={product.images[0]}
                          alt={product.name}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        />

                        {/* Badges overlay */}
                        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                          {product.isNew && (
                            <span className="badge-pink flex items-center gap-1">
                              <Sparkles size={10} /> NEW
                            </span>
                          )}
                          {product.isLimitedEdition && (
                            <span className="badge-gold flex items-center gap-1">
                              ✦ LIMITED EDITION
                            </span>
                          )}
                          {discount > 0 && (
                            <span className="badge bg-neon-pink text-white">
                              -{discount}%
                            </span>
                          )}
                        </div>

                        {/* Low stock warning */}
                        {product.inStock && product.stockCount < 5 && (
                          <div className="absolute bottom-3 left-3">
                            <span className="badge-warning flex items-center gap-1">
                              <AlertTriangle size={10} />
                              Only {product.stockCount} left!
                            </span>
                          </div>
                        )}
                      </Link>

                      {/* Info */}
                      <div className="flex flex-col flex-1 p-4">
                        {/* Category */}
                        <span className="text-[11px] font-bold uppercase tracking-wider text-text-muted mb-1">
                          {
                            categories.find((c) => c.id === product.category)
                              ?.name ?? product.category
                          }
                        </span>

                        {/* Name */}
                        <Link
                          href={`/shop/${product.slug}`}
                          className="font-heading font-bold text-white hover:text-neon-pink transition-colors line-clamp-1"
                        >
                          {product.name}
                        </Link>

                        {/* Description */}
                        <p className="text-xs text-text-muted mt-1 line-clamp-2">
                          {product.description}
                        </p>

                        {/* Rating */}
                        <div className="mt-2">
                          <StarRating
                            rating={product.rating}
                            count={product.reviewCount}
                          />
                        </div>

                        {/* Price + Add to Cart */}
                        <div className="mt-auto pt-3 flex items-end justify-between">
                          <div>
                            <span className="text-lg font-bold text-neon-pink">
                              {formatPrice(product.price)}
                            </span>
                            {product.compareAtPrice &&
                              product.compareAtPrice > product.price && (
                                <span className="ml-2 text-sm text-text-muted line-through">
                                  {formatPrice(product.compareAtPrice)}
                                </span>
                              )}
                          </div>
                          <button
                            onClick={() => handleQuickAdd(product.id)}
                            disabled={!product.inStock}
                            className={`p-2.5 rounded-lg transition-all ${
                              product.inStock
                                ? 'bg-neon-pink/10 text-neon-pink hover:bg-neon-pink hover:text-white hover:shadow-lg hover:shadow-neon-pink-glow'
                                : 'bg-surface text-text-muted cursor-not-allowed'
                            }`}
                            aria-label={`Add ${product.name} to cart`}
                          >
                            <ShoppingCart size={18} />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
