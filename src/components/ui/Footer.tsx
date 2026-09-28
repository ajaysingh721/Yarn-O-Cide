'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Camera, MessageCircle, Video, Mail, Heart } from 'lucide-react';

const shopLinks = [
  { label: 'Bouquet', href: '/shop?category=bouquet' },
  { label: 'Flowers', href: '/shop?category=flowers' },
  { label: 'Keychains', href: '/shop?category=keychains' },
  { label: 'Corporate Gifting', href: '/shop?category=corporate-gifting' },
  { label: 'Mini Purses', href: '/shop?category=mini-purses' },
  { label: 'Amigurumi Toys', href: '/shop?category=amigurumi-toys' },
  { label: 'Premium Jewelry', href: '/shop?category=premium-jewelry' },
];

const companyLinks = [
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'FAQ', href: '/faq' },
];

const legalLinks = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
  { label: 'Returns & Refunds', href: '/returns' },
];

const socials = [
  { label: 'Instagram', icon: Camera, href: 'https://instagram.com/yarnocide' },
  { label: 'Twitter', icon: MessageCircle, href: 'https://twitter.com/yarnocide' },
  { label: 'YouTube', icon: Video, href: 'https://youtube.com/@yarnocide' },
  { label: 'Email', icon: Mail, href: 'mailto:hello@yarnocide.com' },
];

export default function Footer() {
  return (
    <footer className="relative bg-obsidian-light border-t border-border overflow-hidden">
      {/* Mandala decorative background */}
      <div className="mandala-bg absolute inset-0 pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        {/* Top section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <Image
                src="/images/brand/logo.png"
                alt="Yarn-o-Cide"
                width={40}
                height={40}
                className="rounded-full"
              />
              <span className="gradient-text text-lg font-heading font-bold tracking-wider">
                YARN-O-CIDE
              </span>
            </Link>
            <p className="text-text-secondary text-sm leading-relaxed">
              Traditional Craft × Rebel Energy
            </p>
            <p className="text-text-muted text-xs mt-3 leading-relaxed">
              Every piece is hand-crocheted by skilled Indian artisans — blending
              centuries of heritage with street-punk spirit.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h3 className="font-heading font-bold text-white text-sm uppercase tracking-widest mb-4">
              Shop
            </h3>
            <ul className="space-y-2.5">
              {shopLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-text-secondary text-sm transition-colors hover:text-neon-pink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-heading font-bold text-white text-sm uppercase tracking-widest mb-4">
              Company
            </h3>
            <ul className="space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-text-secondary text-sm transition-colors hover:text-neon-pink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-heading font-bold text-white text-sm uppercase tracking-widest mb-4">
              Legal
            </h3>
            <ul className="space-y-2.5">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-text-secondary text-sm transition-colors hover:text-neon-pink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect + Newsletter */}
          <div>
            <h3 className="font-heading font-bold text-white text-sm uppercase tracking-widest mb-4">
              Connect
            </h3>
            <div className="flex gap-3 mb-6">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="p-2 rounded-lg bg-surface text-text-secondary border border-border transition-all duration-200 hover:text-neon-pink hover:border-neon-pink/30 hover:shadow-sm hover:shadow-neon-pink-glow"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>

            {/* Newsletter mini-form */}
            <p className="text-text-muted text-xs mb-2">
              Stay in the loop — drops, deals, behind-the-scenes.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex gap-2"
            >
              <input
                type="email"
                placeholder="your@email.com"
                aria-label="Email for newsletter"
                className="input-field text-sm !py-2 !px-3 flex-1 min-w-0"
              />
              <button type="submit" className="btn-primary !px-4 !py-2 text-sm whitespace-nowrap">
                Join
              </button>
            </form>
          </div>
        </div>

        {/* Bottom line */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-text-muted text-xs text-center sm:text-left">
            © 2026 Yarn-o-Cide. Every Stitch Tells a Story.
          </p>
          <p className="text-text-muted text-xs flex items-center gap-1">
            Made with <Heart size={12} className="text-neon-pink" /> in India
          </p>
        </div>
      </div>
    </footer>
  );
}
