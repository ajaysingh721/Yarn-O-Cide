'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  ChevronDown,
  ChevronUp,
  Package,
  MapPin,
  CreditCard,
  Truck,
  Loader2,
} from 'lucide-react';
import type { Order, OrderStatus } from '@/types';

// ── Helpers ───────────────────────────────────────────────
function formatINR(amount: number): string {
  return '₹' + amount.toLocaleString('en-IN');
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

const STATUS_BADGE: Record<OrderStatus, string> = {
  pending: 'badge-warning',
  confirmed: 'badge-gold',
  processing: 'badge-pink',
  shipped: 'badge-gold',
  delivered: 'badge-success',
  cancelled: 'badge-error',
};

const FILTER_TABS: { label: string; value: OrderStatus | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'Pending', value: 'pending' },
  { label: 'Processing', value: 'processing' },
  { label: 'Shipped', value: 'shipped' },
  { label: 'Delivered', value: 'delivered' },
];

const PAYMENT_LABELS: Record<string, string> = {
  upi: 'UPI',
  'credit-card': 'Credit Card',
  'debit-card': 'Debit Card',
  netbanking: 'Net Banking',
  cod: 'Cash on Delivery',
};

// ── Page ──────────────────────────────────────────────────
export default function OrdersPage() {
  const [filter, setFilter] = useState<OrderStatus | 'all'>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/orders')
      .then(res => res.json())
      .then(data => {
        setOrders(data.orders || []);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load orders', err);
        setLoading(false);
      });
  }, []);

  const filtered =
    filter === 'all' ? orders : orders.filter((o) => o.status === filter);

  const toggleExpand = (id: string) =>
    setExpandedId((prev) => (prev === id ? null : id));

  const updateStatus = async (orderId: string, newStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o)),
    );
    await fetch(`/api/orders/${orderId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus }),
    });
  };

  const updateTracking = async (orderId: string, trackingId: string) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, trackingId } : o)),
    );
    await fetch(`/api/orders/${orderId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ trackingId }),
    });
  };

  return (
    <div className="space-y-6">
      {/* Heading */}
      <div>
        <h1 className="text-2xl font-heading font-bold text-white">
          Orders Overview
        </h1>
        <p className="text-sm text-text-muted mt-1">
          Manage and track all customer orders
        </p>
      </div>

      {/* Filter tabs */}
      <div className="flex flex-wrap gap-2">
        {FILTER_TABS.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setFilter(tab.value)}
            className={`
              px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
              ${
                filter === tab.value
                  ? 'bg-neon-pink text-white shadow-lg shadow-neon-pink-glow'
                  : 'bg-surface text-text-secondary hover:text-white hover:bg-surface-hover'
              }
            `}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Orders list */}
      <div className="space-y-3">
        {loading && (
          <div className="flex justify-center py-12">
            <Loader2 className="animate-spin text-neon-pink" size={32} />
          </div>
        )}
        {!loading && filtered.length === 0 && (
          <div className="card p-10 text-center">
            <Package size={40} className="mx-auto text-text-muted mb-3" />
            <p className="text-text-secondary">No orders found for this filter.</p>
          </div>
        )}

        {filtered.map((order) => {
          const expanded = expandedId === order.id;
          return (
            <div key={order.id} className="card overflow-hidden">
              {/* Summary row */}
              <button
                onClick={() => toggleExpand(order.id)}
                className="w-full px-4 py-4 sm:px-6 flex flex-col sm:flex-row sm:items-center gap-3 text-left hover:bg-surface-hover transition-colors"
              >
                <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 items-center">
                  <div>
                    <p className="text-xs text-text-muted">Order ID</p>
                    <p className="text-sm font-bold text-neon-pink">
                      {order.id}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-text-muted">Customer</p>
                    <p className="text-sm text-white truncate">
                      {order.shippingAddress.fullName}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-text-muted">Items</p>
                    <p className="text-sm text-white">
                      {order.items.reduce((s, i) => s + i.quantity, 0)}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-text-muted">Total</p>
                    <p className="text-sm font-bold text-white">
                      {formatINR(order.totalAmount)}
                    </p>
                  </div>
                  <div className="hidden lg:block">
                    <p className="text-xs text-text-muted">Date</p>
                    <p className="text-sm text-text-secondary">
                      {formatDate(order.createdAt)}
                    </p>
                  </div>
                  <div>
                    <span className={STATUS_BADGE[order.status]}>
                      {order.status}
                    </span>
                  </div>
                </div>
                <div className="text-text-muted shrink-0">
                  {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </div>
              </button>

              {/* Expanded detail */}
              {expanded && (
                <div className="border-t border-border px-4 py-5 sm:px-6 bg-obsidian-light/40 space-y-5 animate-slide-down">
                  {/* Info grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {/* Shipping address */}
                    <div className="space-y-2">
                      <h4 className="flex items-center gap-2 text-sm font-semibold text-text-secondary">
                        <MapPin size={14} /> Shipping Address
                      </h4>
                      <div className="text-sm text-white leading-relaxed">
                        <p>{order.shippingAddress.fullName}</p>
                        <p>{order.shippingAddress.line1}</p>
                        {order.shippingAddress.line2 && (
                          <p>{order.shippingAddress.line2}</p>
                        )}
                        <p>
                          {order.shippingAddress.city},{' '}
                          {order.shippingAddress.state} —{' '}
                          {order.shippingAddress.pincode}
                        </p>
                        <p className="text-text-muted">
                          📞 {order.shippingAddress.phone}
                        </p>
                      </div>
                    </div>

                    {/* Payment */}
                    <div className="space-y-2">
                      <h4 className="flex items-center gap-2 text-sm font-semibold text-text-secondary">
                        <CreditCard size={14} /> Payment
                      </h4>
                      <div className="text-sm space-y-1">
                        <p className="text-white">
                          Method:{' '}
                          <span className="text-gold">
                            {PAYMENT_LABELS[order.paymentMethod] ??
                              order.paymentMethod}
                          </span>
                        </p>
                        <p className="text-white">
                          Status:{' '}
                          <span
                            className={
                              order.paymentStatus === 'completed'
                                ? 'text-success'
                                : 'text-warning'
                            }
                          >
                            {order.paymentStatus}
                          </span>
                        </p>
                        <p className="text-text-muted">
                          Est. delivery: {formatDate(order.estimatedDelivery)}
                        </p>
                      </div>
                    </div>

                    {/* Status / Tracking */}
                    <div className="space-y-3">
                      <h4 className="flex items-center gap-2 text-sm font-semibold text-text-secondary">
                        <Truck size={14} /> Update Order
                      </h4>
                      <div>
                        <label className="block text-xs text-text-muted mb-1">
                          Status
                        </label>
                        <select
                          value={order.status}
                          onChange={(e) =>
                            updateStatus(order.id, e.target.value as OrderStatus)
                          }
                          className="input-field text-sm py-2"
                        >
                          {(
                            [
                              'pending',
                              'confirmed',
                              'processing',
                              'shipped',
                              'delivered',
                              'cancelled',
                            ] as OrderStatus[]
                          ).map((s) => (
                            <option key={s} value={s}>
                              {s.charAt(0).toUpperCase() + s.slice(1)}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs text-text-muted mb-1">
                          Tracking ID
                        </label>
                        <input
                          type="text"
                          value={order.trackingId ?? ''}
                          onChange={(e) =>
                            updateTracking(order.id, e.target.value)
                          }
                          placeholder="Enter tracking ID"
                          className="input-field text-sm py-2"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Items list */}
                  <div>
                    <h4 className="flex items-center gap-2 text-sm font-semibold text-text-secondary mb-3">
                      <Package size={14} /> Items ({order.items.length})
                    </h4>
                    <div className="space-y-2">
                      {order.items.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-3 bg-surface rounded-lg p-3"
                        >
                          <div className="relative w-12 h-12 rounded-md overflow-hidden bg-obsidian shrink-0">
                            <Image
                              src={item.product.images[0]}
                              alt={item.product.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-white truncate">
                              {item.product.name}
                            </p>
                            <p className="text-xs text-text-muted">
                              {item.selectedSize && `Size: ${item.selectedSize}`}
                              {item.selectedSize && item.selectedColor && ' · '}
                              {item.selectedColor &&
                                `Color: ${item.selectedColor}`}
                            </p>
                          </div>
                          <div className="text-right shrink-0">
                            <p className="text-sm font-bold text-white">
                              {formatINR(item.product.price)}
                            </p>
                            <p className="text-xs text-text-muted">
                              Qty: {item.quantity}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
