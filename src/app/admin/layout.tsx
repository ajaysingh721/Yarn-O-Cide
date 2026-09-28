'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  ShoppingBag,
  Palette,
  Mail,
  Menu,
  X,
  ChevronRight,
  Package,
} from 'lucide-react';

const navItems = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { label: 'Inventory', href: '/admin/inventory', icon: Package },
  { label: 'Orders', href: '/admin/orders', icon: ShoppingBag },
  { label: 'Custom Orders', href: '/admin/customs', icon: Palette },
  { label: 'Subscribers', href: '/admin/subscribers', icon: Mail },
];

function formatDate(date: Date): string {
  return date.toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === '/admin') return pathname === '/admin';
    return pathname.startsWith(href);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-obsidian">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-obsidian-light border-r border-border
          transition-transform duration-300 ease-out
          lg:static lg:translate-x-0
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-5 py-6 border-b border-border">
          <div className="flex items-center gap-3">
            <span className="text-xl font-heading font-bold text-white tracking-tight">
              YARN-O-CIDE
            </span>
            <span className="badge-pink text-[10px]">ADMIN</span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="text-text-muted hover:text-white lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const active = isActive(item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`
                  group flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
                  transition-all duration-200
                  ${
                    active
                      ? 'bg-surface text-white border-l-[3px] border-neon-pink pl-[9px]'
                      : 'text-text-secondary hover:text-white hover:bg-surface-hover border-l-[3px] border-transparent pl-[9px]'
                  }
                `}
              >
                <Icon
                  size={18}
                  className={active ? 'text-neon-pink' : 'text-text-muted group-hover:text-text-secondary'}
                />
                <span>{item.label}</span>
                {active && (
                  <ChevronRight size={14} className="ml-auto text-neon-pink" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-border">
          <p className="text-xs text-text-muted">
            &copy; {new Date().getFullYear()} Yarn-o-Cide
          </p>
        </div>
      </aside>

      {/* Main area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top bar */}
        <header className="flex items-center justify-between px-4 py-4 border-b border-border bg-obsidian-light/50 backdrop-blur-sm sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="text-text-muted hover:text-white lg:hidden"
            >
              <Menu size={22} />
            </button>
            <div>
              <h1 className="text-lg font-heading font-bold text-white">
                Welcome back, <span className="gradient-text">Admin</span>
              </h1>
              <p className="text-xs text-text-muted">{formatDate(new Date())}</p>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <span className="badge-success">System Online</span>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
