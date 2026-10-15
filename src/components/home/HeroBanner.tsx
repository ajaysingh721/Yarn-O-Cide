import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { activeCampaign } from '@/data';

export default function HeroBanner() {
  const campaignActive = activeCampaign.isActive;

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16">
      <Image
        src="/images/products/crochet-bouquet.png"
        alt="A bouquet of handmade crochet flowers"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-obsidian/75 via-obsidian/55 to-obsidian" />
      <div className="absolute inset-0 bg-gradient-to-r from-obsidian/50 via-transparent to-obsidian/50" />

      <div
        className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 text-center"
      >
        <p className="text-sm sm:text-base uppercase tracking-[0.2em] text-gold mb-4">
          A small-batch handmade art studio
        </p>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-heading font-medium leading-[1.05] mb-5">
          <span className="text-white">Made by hand,</span>
          <br />
          <span className="text-neon-pink">meant to be kept.</span>
        </h1>

        <p className="text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto mb-7 leading-relaxed">
          Crochet, hand embroidery, and hand painting—made slowly by skilled
          hands, with the warmth of the person who made each piece.
        </p>

        {campaignActive && (
          <p className="text-gold text-sm mb-5">
            {activeCampaign.title} · {activeCampaign.tagline}
          </p>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/shop"
            className="btn-primary text-base px-8 py-3.5 flex items-center gap-2 group"
          >
            Explore the collection
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
          <Link
            href="/customs"
            className="btn-secondary text-base px-8 py-3.5"
          >
            Request a custom piece
          </Link>
        </div>

        <div className="mt-10 flex flex-col items-center gap-2 text-text-muted">
          <span className="text-xs uppercase tracking-widest">Made with care in India</span>
          <div className="w-10 h-px bg-gold/60" />
        </div>
      </div>
    </section>
  );
}
