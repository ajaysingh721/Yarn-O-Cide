import { NextResponse } from 'next/server';
import { getAllOrders, getAllCustomOrders, getAllSubscribers, getAllProducts } from '@/lib/db';
import type { AdminStats } from '@/types';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const orders = getAllOrders();
    const customOrders = getAllCustomOrders();
    const subscribers = getAllSubscribers();
    const products = getAllProducts();

    const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);
    const totalOrders = orders.length;
    const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;
    const totalSubscribers = subscribers.length;
    
    const pendingOrders = orders.filter(o => o.status === 'pending').length;
    const processingOrders = orders.filter(o => o.status === 'processing').length;
    const shippedOrders = orders.filter(o => o.status === 'shipped').length;
    const customOrderRequests = customOrders.length;

    // Build stats object
    const stats: AdminStats = {
      totalRevenue,
      totalOrders,
      averageOrderValue,
      totalSubscribers,
      pendingOrders,
      processingOrders,
      shippedOrders,
      customOrderRequests,
      revenueByMonth: [
        { month: 'Jan', revenue: 12000 },
        { month: 'Feb', revenue: 15000 },
        { month: 'Mar', revenue: 18000 },
        { month: 'Apr', revenue: 22000 },
        { month: 'May', revenue: 25000 },
        { month: 'Jun', revenue: totalRevenue }, // simplistic for demo
      ],
      ordersByStatus: [
        { status: 'Pending', count: pendingOrders },
        { status: 'Processing', count: processingOrders },
        { status: 'Shipped', count: shippedOrders },
        { status: 'Delivered', count: orders.filter(o => o.status === 'delivered').length },
        { status: 'Cancelled', count: orders.filter(o => o.status === 'cancelled').length },
      ],
      topProducts: products.slice(0, 3).map(p => ({
        name: p.name,
        sales: p.reviewCount * 2 + 5, // mock sales
        revenue: p.price * (p.reviewCount * 2 + 5)
      })).sort((a, b) => b.revenue - a.revenue)
    };

    return NextResponse.json(stats);
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to compute stats' }, { status: 500 });
  }
}
