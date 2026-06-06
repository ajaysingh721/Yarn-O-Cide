'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { categories } from '@/data';

export default function CategoryGrid() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    const current = sectionRef.current;
    if (current) observer.observe(current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 md:py-28 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="text-center mb-14">
          <h2 className="section-heading mb-4">
            EXPLORE THE <span className="gradient-text">CRAFT</span>
          </h2>
          <p className="section-subheading mx-auto">
            From festival royalty to street rebel — find your vibe
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, index) => (
            <Link
              key={cat.id}
              href={`/shop?category=${cat.id}`}
              className={`group card p-6 flex flex-col items-center text-center hover:neon-border transition-all duration-500 ${
                visible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{
                transitionDelay: visible ? `${index * 100}ms` : '0ms',
              }}
            >
              {/* Emoji icon */}
              <div className="text-5xl mb-4 transition-transform duration-300 group-hover:scale-110">
                {cat.icon}
              </div>

              {/* Category name */}
              <h3 className="font-heading font-bold text-white text-lg mb-2 group-hover:text-neon-pink transition-colors">
                {cat.name}
              </h3>

              {/* Description */}
              <p className="text-text-secondary text-sm mb-4 leading-relaxed">
                {cat.description}
              </p>

              {/* Product count + arrow */}
              <div className="mt-auto flex items-center gap-2 text-text-muted text-xs font-semibold uppercase tracking-wider group-hover:text-neon-pink transition-colors">
                {cat.productCount} {cat.productCount === 1 ? 'Product' : 'Products'}
                <ArrowRight
                  size={14}
                  className="transition-transform group-hover:translate-x-1"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
