import {
    AdminStats,
    CustomOrder,
    CustomOrderStatus,
    NewsletterSubscriber,
    Order,
    OrderStatus,
    Product,
} from '@/types';

const FALLBACK_BASE_URL = 'http://10.0.2.2:3000';

export const API_BASE_URL = (
    process.env.EXPO_PUBLIC_API_BASE_URL || FALLBACK_BASE_URL
).replace(/\/$/, '');

async function request<T>(path: string, init?: RequestInit): Promise<T> {
    const response = await fetch(`${API_BASE_URL}${path}`, {
        ...init,
        headers: {
            'Content-Type': 'application/json',
            ...(init?.headers || {}),
        },
    });

    if (!response.ok) {
        let message = 'Request failed';
        try {
            const body = await response.json();
            message = body.error || message;
        } catch {
            // ignore JSON parsing fallback
        }
        throw new Error(message);
    }

    return response.json() as Promise<T>;
}

export async function getAdminStats() {
    return request<AdminStats>('/api/admin/stats');
}

export async function getProducts() {
    const response = await request<{ products: Product[]; total?: number }>(
        '/api/products',
    );
    return response.products || [];
}

export async function createProduct(payload: Partial<Product>) {
    return request<Product>('/api/products', {
        method: 'POST',
        body: JSON.stringify(payload),
    });
}

export async function updateProduct(id: string, payload: Partial<Product>) {
    return request<Product>(`/api/products/${id}`, {
        method: 'PUT',
        body: JSON.stringify(payload),
    });
}

export async function deleteProduct(id: string) {
    return request<{ success: boolean }>(`/api/products/${id}`, {
        method: 'DELETE',
    });
}

export async function getOrders() {
    const response = await request<{ orders: Order[] }>('/api/orders');
    return response.orders || [];
}

export async function updateOrder(
    id: string,
    payload: Partial<{ status: OrderStatus; trackingId: string }>,
) {
    return request<{ success: boolean; order: Order }>(`/api/orders/${id}`, {
        method: 'PUT',
        body: JSON.stringify(payload),
    });
}

export async function getCustomOrders() {
    const response = await request<{ orders: CustomOrder[] }>(
        '/api/custom-orders',
    );
    return response.orders || [];
}

export async function updateCustomOrder(
    id: string,
    payload: Partial<{
        status: CustomOrderStatus;
        quotedPrice: number;
        estimatedDays: number;
    }>,
) {
    return request<{ success: boolean; order: CustomOrder }>(
        `/api/custom-orders/${id}`,
        {
            method: 'PUT',
            body: JSON.stringify(payload),
        },
    );
}

export async function getSubscribers() {
    const response = await request<{ subscribers: NewsletterSubscriber[] }>(
        '/api/newsletter',
    );
    return response.subscribers || [];
}

export async function uploadProductImage(imageUri: string) {
    const uriSegments = imageUri.split('/');
    const fileName =
        uriSegments[uriSegments.length - 1] || `upload-${Date.now()}.jpg`;
    const extension = fileName.split('.').pop()?.toLowerCase() || 'jpg';
    const mimeType = `image/${extension === 'jpg' ? 'jpeg' : extension}`;

    const formData = new FormData();
    formData.append('file', {
        uri: imageUri,
        name: fileName,
        type: mimeType,
    } as any);

    const response = await fetch(`${API_BASE_URL}/api/upload`, {
        method: 'POST',
        body: formData,
    });

    if (!response.ok) {
        throw new Error('Image upload failed');
    }

    const data = (await response.json()) as { url?: string; error?: string };
    if (!data.url) {
        throw new Error(data.error || 'Image upload failed');
    }

    return data.url;
}
