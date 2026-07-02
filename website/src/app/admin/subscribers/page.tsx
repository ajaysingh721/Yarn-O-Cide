'use client';

import { useState, useEffect } from 'react';
import { Users, UserPlus, Download, Check, X, Loader2 } from 'lucide-react';
import type { NewsletterSubscriber } from '@/types';

// ── Helpers ───────────────────────────────────────────────
function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function exportCSV(subscribers: NewsletterSubscriber[]) {
  const header = [
    'Name',
    'Email',
    'Referral Code',
    'Referred By',
    'Discount Used',
    'Joined Date',
  ];
  const rows = subscribers.map((s) => [
    s.name ?? '',
    s.email,
    s.referralCode,
    s.referredBy ?? '',
    s.discountUsed ? 'Yes' : 'No',
    formatDate(s.createdAt),
  ]);

  const csv = [header, ...rows].map((r) => r.map((v) => `"${v}"`).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `yarn-o-cide-subscribers-${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

// ── Page ──────────────────────────────────────────────────
export default function SubscribersPage() {
  const [subscribers, setSubscribers] = useState<NewsletterSubscriber[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/newsletter')
      .then(res => res.json())
      .then(data => {
        setSubscribers(data.subscribers || []);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load subscribers', err);
        setLoading(false);
      });
  }, []);

  const referredCount = subscribers.filter((s) => s.referredBy).length;

  return (
    <div className="space-y-6">
      {/* Heading */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-heading font-bold text-white">
            Email Subscribers
          </h1>
          <p className="text-sm text-text-muted mt-1">
            Manage your newsletter audience and referrals
          </p>
        </div>
        <button
          onClick={() => exportCSV(subscribers)}
          className="btn-secondary inline-flex items-center gap-2 text-sm py-2 px-4 self-start"
        >
          <Download size={16} />
          Export CSV
        </button>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="card p-5 flex items-center gap-4">
          <div className="p-3 rounded-lg bg-neon-pink/15 text-neon-pink">
            <Users size={22} />
          </div>
          <div>
            <p className="text-sm text-text-muted">Total Subscribers</p>
            <p className="text-2xl font-heading font-bold text-white">
              {subscribers.length.toLocaleString('en-IN')}
            </p>
          </div>
        </div>
        <div className="card p-5 flex items-center gap-4">
          <div className="p-3 rounded-lg bg-gold/15 text-gold">
            <UserPlus size={22} />
          </div>
          <div>
            <p className="text-sm text-text-muted">Referred Subscribers</p>
            <p className="text-2xl font-heading font-bold text-white">
              {referredCount}
            </p>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-border bg-surface-hover/50">
                <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-text-muted">
                  Name
                </th>
                <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-text-muted">
                  Email
                </th>
                <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-text-muted hidden md:table-cell">
                  Referral Code
                </th>
                <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-text-muted hidden lg:table-cell">
                  Referred By
                </th>
                <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-text-muted text-center">
                  Discount
                </th>
                <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-text-muted hidden sm:table-cell">
                  Joined
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {loading && (
                <tr>
                  <td colSpan={6} className="py-12 text-center">
                    <Loader2 className="animate-spin text-neon-pink mx-auto" size={32} />
                  </td>
                </tr>
              )}
              {!loading && subscribers.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-text-muted">
                    No subscribers found.
                  </td>
                </tr>
              )}
              {!loading && subscribers.map((sub) => (
                <tr
                  key={sub.id}
                  className="hover:bg-surface-hover/30 transition-colors"
                >
                  <td className="px-4 py-3 text-sm text-white font-medium">
                    {sub.name ?? '—'}
                  </td>
                  <td className="px-4 py-3 text-sm text-text-secondary">
                    {sub.email}
                  </td>
                  <td className="px-4 py-3 text-sm hidden md:table-cell">
                    <span className="badge-pink">{sub.referralCode}</span>
                  </td>
                  <td className="px-4 py-3 text-sm text-text-secondary hidden lg:table-cell">
                    {sub.referredBy ? (
                      <span className="badge-gold">{sub.referredBy}</span>
                    ) : (
                      <span className="text-text-muted">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-center">
                    {sub.discountUsed ? (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-success/20 text-success">
                        <Check size={14} />
                      </span>
                    ) : (
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-surface-hover text-text-muted">
                        <X size={14} />
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-sm text-text-muted hidden sm:table-cell">
                    {formatDate(sub.createdAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
