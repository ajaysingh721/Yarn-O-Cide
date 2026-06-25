'use client';

import { useState, useEffect } from 'react';
import {
  Palette,
  User,
  Mail,
  Phone,
  Ruler,
  StickyNote,
  IndianRupee,
  Clock,
  Loader2,
} from 'lucide-react';
import type { CustomOrder, CustomOrderStatus } from '@/types';
import { colorOptions } from '@/data';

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

const CUSTOM_STATUSES: CustomOrderStatus[] = [
  'submitted',
  'quoted',
  'approved',
  'in-progress',
  'completed',
  'shipped',
];

const STATUS_BADGE: Record<CustomOrderStatus, string> = {
  submitted: 'badge-warning',
  quoted: 'badge-pink',
  approved: 'badge-gold',
  'in-progress': 'badge-pink',
  completed: 'badge-success',
  shipped: 'badge-success',
};

const YARN_LABELS: Record<string, string> = {
  'organic-cotton': 'Organic Cotton',
  'premium-merino': 'Premium Merino',
  'chunky-acrylic': 'Chunky Acrylic',
  'metallic-blend': 'Metallic Blend',
};

function colorHex(colorId: string): string {
  return colorOptions.find((c) => c.id === colorId)?.hex ?? '#888';
}

function colorLabel(colorId: string): string {
  return colorOptions.find((c) => c.id === colorId)?.name ?? colorId;
}

// ── Page ──────────────────────────────────────────────────
export default function CustomOrdersPage() {
  const [customs, setCustoms] = useState<CustomOrder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/custom-orders')
      .then(res => res.json())
      .then(data => {
        setCustoms(data.orders || []);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load custom orders', err);
        setLoading(false);
      });
  }, []);

  const updateField = async <K extends keyof CustomOrder>(
    id: string,
    key: K,
    value: CustomOrder[K],
  ) => {
    setCustoms((prev) =>
      prev.map((c) => (c.id === id ? { ...c, [key]: value } : c)),
    );
    await fetch(`/api/custom-orders/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ [key]: value }),
    });
  };

  return (
    <div className="space-y-6">
      {/* Heading */}
      <div>
        <h1 className="text-2xl font-heading font-bold text-white">
          Custom Order Requests
        </h1>
        <p className="text-sm text-text-muted mt-1">
          Review, quote, and manage bespoke commissions
        </p>
      </div>

      {/* Cards */}
      <div className="space-y-4">
        {loading && (
          <div className="flex justify-center py-12">
            <Loader2 className="animate-spin text-neon-pink" size={32} />
          </div>
        )}
        {!loading && customs.length === 0 && (
          <div className="card p-10 text-center text-text-muted">
            No custom orders found.
          </div>
        )}
        {customs.map((order) => (
          <div key={order.id} className="card p-5 sm:p-6 space-y-5">
            {/* Header row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-xs text-text-muted">#{order.id}</p>
                <h3 className="text-lg font-heading font-bold text-white">
                  {order.itemType}
                </h3>
              </div>
              <span className={STATUS_BADGE[order.status]}>
                {order.status}
              </span>
            </div>

            {/* Info grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {/* Customer */}
              <div className="space-y-2">
                <h4 className="text-xs uppercase tracking-wider text-text-muted font-semibold">
                  Customer
                </h4>
                <div className="space-y-1 text-sm">
                  <p className="flex items-center gap-2 text-white">
                    <User size={14} className="text-text-muted" />
                    {order.customerName}
                  </p>
                  <p className="flex items-center gap-2 text-text-secondary">
                    <Mail size={14} className="text-text-muted" />
                    {order.customerEmail}
                  </p>
                  <p className="flex items-center gap-2 text-text-secondary">
                    <Phone size={14} className="text-text-muted" />
                    {order.customerPhone}
                  </p>
                </div>
              </div>

              {/* Materials */}
              <div className="space-y-2">
                <h4 className="text-xs uppercase tracking-wider text-text-muted font-semibold">
                  Materials
                </h4>
                <div className="space-y-2 text-sm">
                  <p className="flex items-center gap-2 text-white">
                    <Palette size={14} className="text-text-muted" />
                    {YARN_LABELS[order.yarnType] ?? order.yarnType}
                  </p>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-text-muted text-xs">Colors:</span>
                    {order.colors.map((c) => (
                      <span
                        key={c}
                        className="inline-flex items-center gap-1.5 text-xs bg-surface-hover px-2 py-0.5 rounded-full"
                      >
                        <span
                          className="w-3 h-3 rounded-full border border-white/20"
                          style={{ backgroundColor: colorHex(c) }}
                        />
                        <span className="text-text-secondary">
                          {colorLabel(c)}
                        </span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Measurements */}
              <div className="space-y-2">
                <h4 className="text-xs uppercase tracking-wider text-text-muted font-semibold flex items-center gap-1">
                  <Ruler size={12} /> Measurements
                </h4>
                <div className="grid grid-cols-2 gap-1.5">
                  {Object.entries(order.measurements).map(([key, val]) => (
                    <div
                      key={key}
                      className="bg-surface-hover rounded px-2.5 py-1.5 text-xs"
                    >
                      <span className="text-text-muted capitalize">
                        {key.replace(/([A-Z])/g, ' $1')}:
                      </span>{' '}
                      <span className="text-white font-medium">{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Notes */}
            {order.additionalNotes && (
              <div className="space-y-1">
                <h4 className="text-xs uppercase tracking-wider text-text-muted font-semibold flex items-center gap-1">
                  <StickyNote size={12} /> Notes
                </h4>
                <p className="text-sm text-text-secondary bg-surface-hover rounded-lg p-3 leading-relaxed">
                  {order.additionalNotes}
                </p>
              </div>
            )}

            {/* Action row */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2 border-t border-border">
              {/* Status */}
              <div className="flex-1">
                <label className="block text-xs text-text-muted mb-1">
                  Status
                </label>
                <select
                  value={order.status}
                  onChange={(e) =>
                    updateField(
                      order.id,
                      'status',
                      e.target.value as CustomOrderStatus,
                    )
                  }
                  className="input-field text-sm py-2"
                >
                  {CUSTOM_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s
                        .split('-')
                        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                        .join(' ')}
                    </option>
                  ))}
                </select>
              </div>

              {/* Quoted price */}
              <div className="flex-1">
                <label className="flex items-center gap-1 text-xs text-text-muted mb-1">
                  <IndianRupee size={11} /> Quoted Price
                </label>
                <input
                  type="number"
                  min={0}
                  value={order.quotedPrice ?? ''}
                  onChange={(e) =>
                    updateField(
                      order.id,
                      'quotedPrice',
                      e.target.value ? Number(e.target.value) : undefined,
                    )
                  }
                  placeholder="Enter price"
                  className="input-field text-sm py-2"
                />
              </div>

              {/* Estimated days */}
              <div className="flex-1">
                <label className="flex items-center gap-1 text-xs text-text-muted mb-1">
                  <Clock size={11} /> Est. Days
                </label>
                <input
                  type="number"
                  min={1}
                  value={order.estimatedDays ?? ''}
                  onChange={(e) =>
                    updateField(
                      order.id,
                      'estimatedDays',
                      e.target.value ? Number(e.target.value) : undefined,
                    )
                  }
                  placeholder="Days"
                  className="input-field text-sm py-2"
                />
              </div>
            </div>

            {/* Meta */}
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-text-muted">
              <span>Created: {formatDate(order.createdAt)}</span>
              <span>Updated: {formatDate(order.updatedAt)}</span>
              {order.quotedPrice != null && (
                <span className="text-gold font-semibold">
                  Quote: {formatINR(order.quotedPrice)}
                </span>
              )}
              {order.estimatedDays != null && (
                <span>ETA: {order.estimatedDays} days</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
