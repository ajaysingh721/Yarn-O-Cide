// ============================================================
// PRODUCT TYPES
// ============================================================
export type ProductCategory = 'bouquet' | 'flowers' | 'keychains' | 'corporate-gifting' | 'mini-purses' | 'amigurumi-toys' | 'premium-jewelry';

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  longDescription: string;
  price: number;
  compareAtPrice?: number;
  images: string[];
  category: ProductCategory;
  tags: string[];
  inStock: boolean;
  stockCount: number;
  sizes?: string[];
  colors?: ProductColor[];
  yarnType: string;
  careInstructions: string[];
  stylingTips: string[];
  weight: string;
  dimensions?: string;
  rating: number;
  reviewCount: number;
  isFeatured: boolean;
  isNew: boolean;
  isLimitedEdition: boolean;
  createdAt: string;
}

export interface ProductColor {
  name: string;
  hex: string;
}

// ============================================================
// CART TYPES
// ============================================================
export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
  selectedColor?: string;
}

// ============================================================
// ORDER TYPES
// ============================================================
export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
export type PaymentMethod = 'upi' | 'credit-card' | 'debit-card' | 'netbanking' | 'cod';

export interface Order {
  id: string;
  items: CartItem[];
  totalAmount: number;
  subtotal: number;
  shipping: number;
  discount: number;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  paymentStatus: 'pending' | 'completed' | 'failed' | 'refunded';
  shippingAddress: Address;
  customerEmail: string;
  customerPhone: string;
  estimatedDelivery: string;
  trackingId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Address {
  fullName: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
}

// ============================================================
// CUSTOM ORDER TYPES
// ============================================================
export type YarnType = 'organic-cotton' | 'premium-merino' | 'chunky-acrylic' | 'metallic-blend';
export type CustomColor = 'marigold-yellow' | 'kumkum-crimson' | 'peacock-cyan' | 'indigo' | 'neon-pink-remix' | 'neon-green-remix' | 'gold-remix';
export type CustomOrderStatus = 'submitted' | 'quoted' | 'approved' | 'in-progress' | 'completed' | 'shipped';

export interface CustomOrder {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  yarnType: YarnType;
  colors: CustomColor[];
  itemType: string;
  measurements: Record<string, string>;
  referenceImages: string[];
  additionalNotes: string;
  status: CustomOrderStatus;
  quotedPrice?: number;
  estimatedDays?: number;
  createdAt: string;
  updatedAt: string;
}

// ============================================================
// REVIEW TYPES
// ============================================================
export interface Review {
  id: string;
  productId: string;
  customerName: string;
  rating: number;
  title: string;
  text: string;
  images: string[];
  isVerified: boolean;
  createdAt: string;
}

// ============================================================
// NEWSLETTER / MARKETING TYPES
// ============================================================
export interface NewsletterSubscriber {
  id: string;
  email: string;
  name?: string;
  referralCode: string;
  referredBy?: string;
  discountUsed: boolean;
  createdAt: string;
}

export interface ReferralInfo {
  code: string;
  link: string;
  totalReferrals: number;
  discountEarned: number;
}

// ============================================================
// ADMIN TYPES
// ============================================================
export interface AdminStats {
  totalRevenue: number;
  totalOrders: number;
  averageOrderValue: number;
  totalSubscribers: number;
  pendingOrders: number;
  processingOrders: number;
  shippedOrders: number;
  customOrderRequests: number;
  revenueByMonth: { month: string; revenue: number }[];
  ordersByStatus: { status: string; count: number }[];
  topProducts: { name: string; sales: number; revenue: number }[];
}

// ============================================================
// DELIVERY TYPES
// ============================================================
export interface DeliveryEstimate {
  pincode: string;
  city: string;
  state: string;
  estimatedDays: number;
  shippingCost: number;
  expressAvailable: boolean;
  expressDays?: number;
  expressCost?: number;
}

// ============================================================
// CAMPAIGN / DROP TYPES
// ============================================================
export interface Campaign {
  id: string;
  title: string;
  tagline: string;
  description: string;
  bannerImage: string;
  startDate: string;
  endDate: string;
  discountPercent?: number;
  isActive: boolean;
  products: string[]; // product ids
}
