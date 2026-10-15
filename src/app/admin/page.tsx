'use client';

import { useState, useEffect } from 'react';
import {
  IndianRupee,
  ShoppingBag,
  TrendingUp,
  Users,
  ArrowUpRight,
  Loader2,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
} from 'recharts';
import type { AdminStats } from '@/types';

// ── Helpers ───────────────────────────────────────────────
function formatINR(amount: number): string {
  return '₹' + amount.toLocaleString('en-IN');
}

// ── Chart color palette ───────────────────────────────────
const PIE_COLORS = ['#c0a16d', '#b7775d', '#9ba987'];

// ── Custom tooltip ────────────────────────────────────────
function RevenueTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-surface border border-border rounded-lg px-3 py-2 shadow-xl">
      <p className="text-xs text-text-muted">{label}</p>
      <p className="text-sm font-bold text-white">{formatINR(payload[0].value)}</p>
    </div>
  );
}

// ── Page component ────────────────────────────────────────
export default function AdminDashboardPage() {
  const [adminStats, setAdminStats] = useState<AdminStats | null>(null);

  useEffect(() => {
    fetch('/api/admin/stats')
      .then(res => res.json())
      .then(data => setAdminStats(data))
      .catch(console.error);
  }, []);

  if (!adminStats) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <Loader2 className="animate-spin text-neon-pink" size={40} />
      </div>
    );
  }

  const statCards = [
    {
      label: 'Total Revenue',
      value: formatINR(adminStats.totalRevenue),
      trend: '+12.5%',
      icon: IndianRupee,
      accent: 'border-neon-pink/40',
      iconBg: 'bg-neon-pink/15 text-neon-pink',
    },
    {
      label: 'Total Orders',
      value: adminStats.totalOrders.toLocaleString('en-IN'),
      trend: '+8.2%',
      icon: ShoppingBag,
      accent: 'border-gold/40',
      iconBg: 'bg-gold/15 text-gold',
    },
    {
      label: 'Avg Order Value',
      value: formatINR(adminStats.averageOrderValue),
      trend: '+3.7%',
      icon: TrendingUp,
      accent: 'border-success/40',
      iconBg: 'bg-success/15 text-success',
    },
    {
      label: 'Subscribers',
      value: adminStats.totalSubscribers.toLocaleString('en-IN'),
      trend: '+15.1%',
      icon: Users,
      accent: 'border-info/40',
      iconBg: 'bg-info/15 text-info',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className={`card p-5 border-l-4 ${card.accent} hover:border-l-4`}
            >
              <div className="flex items-start justify-between">
                <div className={`p-2.5 rounded-lg ${card.iconBg}`}>
                  <Icon size={20} />
                </div>
                <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-success">
                  <ArrowUpRight size={12} />
                  {card.trend}
                </span>
              </div>
              <div className="mt-3">
                <p className="text-sm text-text-muted">{card.label}</p>
                <p className="text-2xl font-heading font-bold text-white mt-0.5">
                  {card.value}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Revenue chart */}
      <div className="card p-5">
        <h2 className="text-lg font-heading font-bold text-white mb-4">
          Revenue Trend
        </h2>
        <div className="h-72 sm:h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={adminStats.revenueByMonth}
              margin={{ top: 5, right: 10, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#b7775d" stopOpacity={0.12} />
                  <stop offset="100%" stopColor="#b7775d" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#494137" />
              <XAxis
                dataKey="month"
                tick={{ fill: '#958a7b', fontSize: 12 }}
                axisLine={{ stroke: '#494137' }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: '#958a7b', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v: number) => `₹${(v / 1000).toFixed(0)}k`}
              />
              <Tooltip content={<RevenueTooltip />} />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#b7775d"
                strokeWidth={2}
                fill="url(#revenueGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Two charts side-by-side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Orders by Status – Donut */}
        <div className="card p-5">
          <h2 className="text-lg font-heading font-bold text-white mb-4">
            Orders by Status
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={adminStats.ordersByStatus}
                  dataKey="count"
                  nameKey="status"
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={4}
                  strokeWidth={0}
                >
                  {adminStats.ordersByStatus.map((_, idx) => (
                    <Cell
                      key={idx}
                      fill={PIE_COLORS[idx % PIE_COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#302b24',
                    border: '1px solid #494137',
                    borderRadius: '8px',
                    color: '#fff',
                    fontSize: '13px',
                  }}
                />
                <Legend
                  formatter={(value: string) => (
                    <span className="text-xs text-text-secondary">{value}</span>
                  )}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Products – Horizontal bar */}
        <div className="card p-5">
          <h2 className="text-lg font-heading font-bold text-white mb-4">
            Top Products
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={adminStats.topProducts}
                layout="vertical"
                margin={{ top: 0, right: 10, left: 0, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#494137" horizontal={false} />
                <XAxis
                  type="number"
                  tick={{ fill: '#958a7b', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  tick={{ fill: '#c7bcad', fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  width={140}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#302b24',
                    border: '1px solid #494137',
                    borderRadius: '8px',
                    color: '#fff',
                    fontSize: '13px',
                  }}
                  formatter={(value: any, name: any) => [
                    name === 'revenue' ? formatINR(value) : value,
                    name === 'revenue' ? 'Revenue' : 'Sales',
                  ]}
                />
                <Bar dataKey="sales" fill="#c0a16d" radius={[0, 4, 4, 0]} barSize={16} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
