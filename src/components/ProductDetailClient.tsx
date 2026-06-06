'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Star,
  Minus,
  Plus,
  ShoppingCart,
  Heart,
  Truck,
  Shield,
  Sparkles,
  Check,
  ChevronDown,
  MapPin,
  AlertTriangle,
  Droplets,
  Wind,
  Ban,
  Shirt,
  Clock,
} from 'lucide-react';
import Navbar from '@/components/ui/Navbar';
import Footer from '@/components/ui/Footer';
import CartDrawer from '@/components/ui/CartDrawer';
import { products, reviews as allReviews, deliveryZones, categories } from '@/data';
import { useCartStore } from '@/stores/cart-store';
import type { Product, Review } from '@/types';

function formatPrice(price: number): string {
  return '₹' + price.toLocaleString('en-IN');
}

function StarRating({ rating, size = 16 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={size}
          className={
            star <= Math.round(rating)
              ? 'fill-gold text-gold'
              : 'fill-none text-text-muted'
          }
        />
      ))}
    </div>
  );
}

const careIcons: Record<string, React.ReactNode> = {
  wash: <Droplets size={16} className="text-info" />,
  dry: <Wind size={16} className="text-success" />,
  no: <Ban size={16} className="text-error" />,
  iron: <Shirt size={16} className="text-gold" />,
  store: <Shield size={16} className="text-peacock" />,
};

function getCareIcon(instruction: string): React.ReactNode {
  const lower = instruction.toLowerCase();
  if (lower.includes('wash') || lower.includes('clean') || lower.includes('water'))
    return careIcons.wash;
  if (lower.includes('dry') || lower.includes('flat') || lower.includes('air'))
    return careIcons.dry;
  if (lower.includes('not') || lower.includes('avoid') || lower.includes('do not'))
    return careIcons.no;
  if (lower.includes('iron') || lower.includes('press')) return careIcons.iron;
  return careIcons.store;
}

interface ProductDetailClientProps {
  product: Product;
  productReviews: Review[];
}

export default function ProductDetailClient({
  product,
  productReviews,
}: ProductDetailClientProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0]?.name || '');
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || '');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'care' | 'styling' | 'delivery'>('description');
  const [pincode, setPincode] = useState('');
  const [deliveryResult, setDeliveryResult] = useState<{
    city: string;
    state: string;
    days: number;
    cost: number;
    expressAvailable: boolean;
    expressDays?: number;
    expressCost?: number;
  } | null>(null);
  const [pincodeError, setPincodeError] = useState('');

  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);

  const discount =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? Math.round(
          ((product.compareAtPrice - product.price) / product.compareAtPrice) * 100
        )
      : 0;

  const categoryLabel = categories.find((c) => c.id === product.category)?.name ?? product.category;

  function handleAddToCart() {
    addItem(product, quantity, selectedSize || undefined, selectedColor || undefined);
    openCart();
  }

  function checkPincode() {
    setPincodeError('');
    setDeliveryResult(null);

    if (!/^\d{6}$/.test(pincode)) {
      setPincodeError('Please enter a valid 6-digit PIN code');
      return;
    }

    const zone = deliveryZones[pincode];
    if (zone) {
      setDeliveryResult(zone);
    } else {
      setPincodeError('Delivery not available in this area yet. We\'re expanding soon!');
    }
  }

  function getEstimatedDate(days: number): string {
    const date = new Date();
    date.setDate(date.getDate() + days);
    return date.toLocaleDateString('en-IN', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
  }

  return (
    <div className="min-h-screen flex flex-col bg-obsidian">
      <Navbar />
      <CartDrawer />

      <main className="flex-1 pt-20 pb-16">
        {/* Breadcrumb */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center gap-2 text-sm text-text-muted">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/shop" className="hover:text-white transition-colors">
              Shop
            </Link>
            <span>/</span>
            <span className="text-text-secondary truncate">{product.name}</span>
          </nav>
        </div>

        {/* Product Section */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Left: Image Gallery */}
            <div className="space-y-4">
              {/* Main Image */}
              <div className="relative aspect-square rounded-2xl overflow-hidden bg-obsidian-light border border-border">
                <Image
                  src={product.images[selectedImage]}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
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
                      -{discount}% OFF
                    </span>
                  )}
                </div>
              </div>

              {/* Thumbnails */}
              {product.images.length > 1 && (
                <div className="flex gap-3">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImage(i)}
                      className={`relative h-20 w-20 rounded-lg overflow-hidden border-2 transition-all ${
                        selectedImage === i
                          ? 'border-neon-pink shadow-lg shadow-neon-pink-glow'
                          : 'border-border hover:border-border-light'
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`${product.name} thumbnail ${i + 1}`}
                        fill
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Product Info */}
            <div className="space-y-6">
              {/* Category */}
              <span className="badge-pink">{categoryLabel}</span>

              {/* Name */}
              <h1 className="text-3xl md:text-4xl font-heading font-bold text-white leading-tight">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-3">
                <StarRating rating={product.rating} />
                <span className="text-sm text-text-secondary">
                  {product.rating} ({product.reviewCount} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-bold text-neon-pink">
                  {formatPrice(product.price)}
                </span>
                {product.compareAtPrice && product.compareAtPrice > product.price && (
                  <>
                    <span className="text-lg text-text-muted line-through">
                      {formatPrice(product.compareAtPrice)}
                    </span>
                    <span className="badge bg-neon-pink/20 text-neon-pink">
                      Save {discount}%
                    </span>
                  </>
                )}
              </div>

              {/* Description */}
              <p className="text-text-secondary leading-relaxed">
                {product.description}
              </p>

              {/* Color Selector */}
              {product.colors && product.colors.length > 0 && (
                <div>
                  <label className="block text-sm font-heading font-semibold text-white mb-3">
                    Color: <span className="text-text-secondary font-normal">{selectedColor}</span>
                  </label>
                  <div className="flex gap-3">
                    {product.colors.map((color) => (
                      <button
                        key={color.name}
                        onClick={() => setSelectedColor(color.name)}
                        title={color.name}
                        className={`h-9 w-9 rounded-full border-2 transition-all ${
                          selectedColor === color.name
                            ? 'border-white scale-110 shadow-lg'
                            : 'border-border hover:border-border-light'
                        }`}
                        style={{ backgroundColor: color.hex }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Size Selector */}
              {product.sizes && product.sizes.length > 0 && (
                <div>
                  <label className="block text-sm font-heading font-semibold text-white mb-3">
                    Size: <span className="text-text-secondary font-normal">{selectedSize}</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                          selectedSize === size
                            ? 'bg-neon-pink text-white shadow-lg shadow-neon-pink-glow'
                            : 'bg-surface text-text-secondary border border-border hover:border-neon-pink/30 hover:text-white'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity + Add to Cart */}
              <div className="flex flex-col sm:flex-row gap-4">
                {/* Quantity */}
                <div className="flex items-center border border-border rounded-lg overflow-hidden">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-3 text-text-secondary hover:text-white hover:bg-surface-hover transition-colors"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="w-12 text-center font-bold text-white">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stockCount, quantity + 1))}
                    className="px-4 py-3 text-text-secondary hover:text-white hover:bg-surface-hover transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                </div>

                {/* Add to Cart */}
                <button
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className="btn-primary flex-1 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ShoppingCart size={18} />
                  {product.inStock ? 'ADD TO CART' : 'OUT OF STOCK'}
                </button>
              </div>

              {/* Stock indicator */}
              <div className="flex items-center gap-2 text-sm">
                {product.inStock ? (
                  product.stockCount < 5 ? (
                    <span className="badge-warning flex items-center gap-1">
                      <AlertTriangle size={12} />
                      Only {product.stockCount} left — order soon!
                    </span>
                  ) : (
                    <span className="badge-success flex items-center gap-1">
                      <Check size={12} />
                      In Stock ({product.stockCount} available)
                    </span>
                  )
                ) : (
                  <span className="badge-error">Out of Stock</span>
                )}
              </div>

              {/* Limited Edition callout */}
              {product.isLimitedEdition && (
                <div className="gold-border rounded-xl p-4 bg-gold/5">
                  <div className="flex items-center gap-2 text-gold font-heading font-bold text-sm">
                    <Sparkles size={16} />
                    LIMITED EDITION
                  </div>
                  <p className="text-text-secondary text-sm mt-1">
                    This is a limited edition piece. Once sold out, it won&apos;t be restocked.
                  </p>
                </div>
              )}

              {/* Trust badges */}
              <div className="flex flex-wrap gap-4 pt-2 border-t border-border">
                <div className="flex items-center gap-2 text-xs text-text-secondary">
                  <Truck size={14} className="text-neon-pink" />
                  Free shipping over ₹2,999
                </div>
                <div className="flex items-center gap-2 text-xs text-text-secondary">
                  <Shield size={14} className="text-gold" />
                  Handmade with love
                </div>
              </div>
            </div>
          </div>

          {/* Tabs Section */}
          <div className="mt-16">
            <div className="flex gap-1 overflow-x-auto border-b border-border">
              {(
                [
                  { key: 'description', label: 'Description' },
                  { key: 'care', label: 'Yarn Care' },
                  { key: 'styling', label: 'Styling Tips' },
                  { key: 'delivery', label: 'Delivery' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`px-5 py-3 text-sm font-heading font-semibold whitespace-nowrap transition-colors border-b-2 ${
                    activeTab === tab.key
                      ? 'border-neon-pink text-neon-pink'
                      : 'border-transparent text-text-secondary hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="py-8">
              {/* Description Tab */}
              {activeTab === 'description' && (
                <div className="max-w-3xl animate-fade-in">
                  <p className="text-text-secondary leading-relaxed whitespace-pre-line">
                    {product.longDescription}
                  </p>
                  <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-4">
                    <div className="bg-surface rounded-xl p-4 border border-border">
                      <p className="text-xs text-text-muted uppercase tracking-wider">
                        Yarn
                      </p>
                      <p className="text-sm font-semibold text-white mt-1">
                        {product.yarnType}
                      </p>
                    </div>
                    <div className="bg-surface rounded-xl p-4 border border-border">
                      <p className="text-xs text-text-muted uppercase tracking-wider">
                        Weight
                      </p>
                      <p className="text-sm font-semibold text-white mt-1">
                        {product.weight}
                      </p>
                    </div>
                    {product.dimensions && (
                      <div className="bg-surface rounded-xl p-4 border border-border">
                        <p className="text-xs text-text-muted uppercase tracking-wider">
                          Dimensions
                        </p>
                        <p className="text-sm font-semibold text-white mt-1">
                          {product.dimensions}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Care Instructions Tab */}
              {activeTab === 'care' && (
                <div className="max-w-2xl space-y-3 animate-fade-in">
                  {product.careInstructions.map((instruction, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 bg-surface rounded-xl p-4 border border-border"
                    >
                      {getCareIcon(instruction)}
                      <p className="text-text-secondary text-sm">{instruction}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Styling Tips Tab */}
              {activeTab === 'styling' && (
                <div className="max-w-2xl space-y-3 animate-fade-in">
                  {product.stylingTips.map((tip, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 bg-surface rounded-xl p-4 border border-border"
                    >
                      <span className="flex items-center justify-center h-6 w-6 rounded-full bg-neon-pink/10 text-neon-pink text-xs font-bold flex-shrink-0">
                        {i + 1}
                      </span>
                      <p className="text-text-secondary text-sm">{tip}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Delivery Tab */}
              {activeTab === 'delivery' && (
                <div className="max-w-lg animate-fade-in">
                  <div className="flex items-center gap-2 mb-4">
                    <MapPin size={18} className="text-neon-pink" />
                    <h3 className="font-heading font-bold text-white">
                      Check Delivery Availability
                    </h3>
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      maxLength={6}
                      placeholder="Enter 6-digit PIN code"
                      value={pincode}
                      onChange={(e) => {
                        setPincode(e.target.value.replace(/\D/g, ''));
                        setPincodeError('');
                        setDeliveryResult(null);
                      }}
                      className="input-field flex-1"
                    />
                    <button
                      onClick={checkPincode}
                      className="btn-primary whitespace-nowrap"
                    >
                      Check
                    </button>
                  </div>

                  {pincodeError && (
                    <p className="text-error text-sm mt-3 flex items-center gap-2">
                      <AlertTriangle size={14} />
                      {pincodeError}
                    </p>
                  )}

                  {deliveryResult && (
                    <div className="mt-4 space-y-3 animate-scale-in">
                      <div className="bg-surface rounded-xl p-4 border border-success/30">
                        <div className="flex items-center gap-2 text-success font-semibold text-sm mb-2">
                          <Check size={16} />
                          Delivery available to {deliveryResult.city}, {deliveryResult.state}
                        </div>
                        <div className="flex items-center gap-2 text-text-secondary text-sm">
                          <Truck size={14} />
                          Standard: {deliveryResult.days} days (by {getEstimatedDate(deliveryResult.days)}) —{' '}
                          {deliveryResult.cost === 0 ? (
                            <span className="text-success font-semibold">FREE</span>
                          ) : (
                            formatPrice(deliveryResult.cost)
                          )}
                        </div>
                        {deliveryResult.expressAvailable && deliveryResult.expressDays && (
                          <div className="flex items-center gap-2 text-text-secondary text-sm mt-1">
                            <Clock size={14} className="text-gold" />
                            Express: {deliveryResult.expressDays} day{deliveryResult.expressDays > 1 ? 's' : ''}{' '}
                            (by {getEstimatedDate(deliveryResult.expressDays)}) —{' '}
                            {formatPrice(deliveryResult.expressCost || 0)}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Reviews Section */}
          <div className="mt-8 border-t border-border pt-12">
            <h2 className="section-heading text-2xl md:text-3xl mb-8">
              Customer <span className="gradient-text">Reviews</span>
            </h2>

            {productReviews.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-text-secondary">
                  No reviews yet for this product. Be the first!
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {productReviews.map((review) => (
                  <div
                    key={review.id}
                    className="bg-surface rounded-xl p-6 border border-border"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-heading font-bold text-white text-sm">
                            {review.customerName}
                          </span>
                          {review.isVerified && (
                            <span className="badge-success text-[10px]">
                              <Check size={8} /> Verified
                            </span>
                          )}
                        </div>
                        <StarRating rating={review.rating} size={13} />
                      </div>
                      <span className="text-xs text-text-muted">
                        {new Date(review.createdAt).toLocaleDateString('en-IN', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                    <h4 className="font-semibold text-white text-sm mb-1">
                      {review.title}
                    </h4>
                    <p className="text-text-secondary text-sm leading-relaxed">
                      {review.text}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
