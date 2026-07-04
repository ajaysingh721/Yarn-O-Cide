export type ProductCategory =
    | 'bouquet'
    | 'flowers'
    | 'keychains'
    | 'corporate-gifting'
    | 'mini-purses'
    | 'amigurumi-toys'
    | 'premium-jewelry';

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
    yarnType: string;
    weight: string;
    dimensions?: string;
    rating: number;
    reviewCount: number;
    isFeatured: boolean;
    isNew: boolean;
    isLimitedEdition: boolean;
    createdAt: string;
}

export type OrderStatus =
    | 'pending'
    | 'confirmed'
    | 'processing'
    | 'shipped'
    | 'delivered'
    | 'cancelled';

export interface Address {
    fullName: string;
    line1: string;
    city: string;
    state: string;
    pincode: string;
    phone: string;
}

export interface CartItem {
    product: Product;
    quantity: number;
}

export interface Order {
    id: string;
    items: CartItem[];
    totalAmount: number;
    status: OrderStatus;
    paymentMethod: string;
    paymentStatus: string;
    shippingAddress: Address;
    customerEmail: string;
    customerPhone: string;
    estimatedDelivery: string;
    trackingId?: string;
    createdAt: string;
}

export type CustomOrderStatus =
    | 'submitted'
    | 'quoted'
    | 'approved'
    | 'in-progress'
    | 'completed'
    | 'shipped';

export interface CustomOrder {
    id: string;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    yarnType: string;
    colors: string[];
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

export interface NewsletterSubscriber {
    id: string;
    email: string;
    name?: string;
    referralCode: string;
    referredBy?: string;
    discountUsed: boolean;
    createdAt: string;
}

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
