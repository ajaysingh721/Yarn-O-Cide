'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Sparkles, ArrowRight } from 'lucide-react';
import { activeCampaign } from '@/data';

export default function HeroBanner() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const campaignActive = activeCampaign.isActive;

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <Image
        src="/images/brand/hero-banner.png"
        alt="Hero background"
        fill
        priority
        className="object-cover"
      />

      {/* Dark overlay gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-obsidian/80 via-obsidian/50 to-obsidian" />
      <div className="absolute inset-0 bg-gradient-to-r from-obsidian/60 via-transparent to-obsidian/60" />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 grid-pattern opacity-30" />

      {/* Floating yarn ball decorations — pure CSS */}
      <div
        className={`absolute top-[15%] left-[10%] w-16 h-16 rounded-full bg-neon-pink/10 border border-neon-pink/20 transition-opacity duration-1000 ${
          mounted ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ animation: 'float 6s ease-in-out infinite' }}
      />
      <div
        className={`absolute top-[25%] right-[15%] w-10 h-10 rounded-full bg-gold/10 border border-gold/20 transition-opacity duration-1000 delay-300 ${
          mounted ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ animation: 'float 8s ease-in-out infinite 1s' }}
      />
      <div
        className={`absolute bottom-[20%] left-[20%] w-12 h-12 rounded-full bg-neon-pink/5 border border-neon-pink/10 transition-opacity duration-1000 delay-500 ${
          mounted ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ animation: 'float 7s ease-in-out infinite 0.5s' }}
      />
      <div
        className={`absolute bottom-[30%] right-[10%] w-20 h-20 rounded-full bg-gold/5 border border-gold/10 transition-opacity duration-1000 delay-700 ${
          mounted ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ animation: 'float 9s ease-in-out infinite 2s' }}
      />
      {/* Small accent dots */}
      <div
        className="absolute top-[40%] left-[5%] w-3 h-3 rounded-full bg-neon-pink/40"
        style={{ animation: 'float 5s ease-in-out infinite 1.5s' }}
      />
      <div
        className="absolute top-[60%] right-[8%] w-4 h-4 rounded-full bg-gold/40"
        style={{ animation: 'float 6s ease-in-out infinite 0.8s' }}
      />

      {/* Content */}
      <div
        className={`relative z-10 mx-auto max-w-4xl px-4 sm:px-6 text-center transition-all duration-700 ${
          mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        {/* Campaign badge */}
        {campaignActive && (
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neon-pink/10 border border-neon-pink/30 text-neon-pink text-xs font-bold uppercase tracking-widest mb-6 animate-glow-pulse">
            <Sparkles size={14} />
            {activeCampaign.title} — {activeCampaign.tagline}
          </div>
        )}

        {/* Heading */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-heading font-bold leading-none mb-6">
          <span className="gradient-text">REBEL</span>
          <br />
          <span className="text-white">THREADS</span>
        </h1>

        {/* Subheading */}
        <p className="text-lg sm:text-xl md:text-2xl text-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed">
          Hand-Crocheted. Heritage-Rooted.{' '}
          <span className="text-gold">Street-Ready.</span>
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/shop"
            className="btn-primary text-lg px-8 py-4 flex items-center gap-2 group"
          >
            SHOP THE DROP
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
          <Link
            href="/customs"
            className="btn-secondary text-lg px-8 py-4"
          >
            CUSTOM ORDER
          </Link>
        </div>

        {/* Scroll indicator */}
        <div className="mt-16 flex flex-col items-center gap-2 text-text-muted animate-bounce-subtle">
          <span className="text-xs uppercase tracking-widest">Scroll to Explore</span>
          <div className="w-px h-8 bg-gradient-to-b from-neon-pink/50 to-transparent" />
        </div>
      </div>
    </section>
  );
}
