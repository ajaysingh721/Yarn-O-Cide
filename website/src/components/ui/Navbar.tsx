'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { useCartStore } from '@/stores/cart-store';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const totalItems = useCartStore((s) => s.totalItems());
  const openCart = useCartStore((s) => s.openCart);

  const displayTotal = mounted ? totalItems : 0;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const navLinks = [
    { label: 'Shop', href: '/shop' },
    { label: 'Customs', href: '/customs' },
    { label: 'Yarn Guide', href: '/yarn-guide' },
    { label: 'About', href: '/about' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-obsidian/80 backdrop-blur-xl border-b border-white/10 shadow-lg'
            : 'bg-transparent'
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <Image
              src="/images/brand/logo.png"
              alt="Yarn-o-Cide Logo"
              width={50}
              height={50}
              className="rounded-full transition-transform duration-300 group-hover:scale-110"
            />
            <span className="gradient-text text-xl font-heading font-bold tracking-wider hidden sm:inline">
              YARN-O-CIDE
            </span>
          </Link>

          {/* Desktop nav links */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-text-secondary font-heading font-semibold tracking-wide transition-colors duration-200 hover:text-neon-pink"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right actions */}
          <div className="flex items-center gap-4">
            {/* Cart button */}
            <button
              onClick={openCart}
              aria-label="Open cart"
              className="relative p-2 rounded-lg text-text-secondary transition-colors duration-200 hover:text-neon-pink hover:bg-surface-hover"
            >
              <ShoppingBag size={22} />
              {displayTotal > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-neon-pink text-[10px] font-bold text-white animate-scale-in">
                  {displayTotal > 9 ? '9+' : displayTotal}
                </span>
              )}
            </button>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="p-2 rounded-lg text-text-secondary transition-colors duration-200 hover:text-white hover:bg-surface-hover md:hidden"
            >
              <Menu size={24} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile slide-out drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] md:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in"
            onClick={() => setMobileOpen(false)}
          />

          {/* Drawer */}
          <aside className="absolute right-0 top-0 h-full w-72 bg-obsidian-light border-l border-border animate-slide-in-right flex flex-col">
            {/* Drawer header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <span className="gradient-text text-lg font-heading font-bold tracking-wider">
                YARN-O-CIDE
              </span>
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="p-2 rounded-lg text-text-secondary hover:text-white hover:bg-surface-hover transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Drawer links */}
            <nav className="flex flex-col gap-1 p-4 flex-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 rounded-lg text-text-secondary font-heading font-semibold tracking-wide transition-colors duration-200 hover:text-neon-pink hover:bg-surface-hover"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Drawer footer */}
            <div className="p-4 border-t border-border">
              <button
                onClick={() => {
                  setMobileOpen(false);
                  openCart();
                }}
                className="btn-primary w-full flex items-center justify-center gap-2"
              >
                <ShoppingBag size={18} />
                Cart {displayTotal > 0 && `(${displayTotal})`}
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
