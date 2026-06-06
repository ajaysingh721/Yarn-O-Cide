'use client';

import { useMemo } from 'react';
import { Check } from 'lucide-react';
import { useCustomOrderStore } from '@/stores/custom-order-store';
import { yarnOptions } from '@/data';
import type { YarnType } from '@/types';

const priceIndicator: Record<string, string> = {
  'chunky-acrylic': '$',
  'organic-cotton': '$$',
  'premium-merino': '$$$',
  'metallic-blend': '$$$$',
};

export default function StepYarnSelection() {
  const { yarnType, setYarnType, nextStep } = useCustomOrderStore();

  const canProceed = yarnType !== null;

  // Memoize the sorted options so they're always in price-ascending order
  const sortedOptions = useMemo(
    () => [...yarnOptions].sort((a, b) => a.priceMultiplier - b.priceMultiplier),
    [],
  );

  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl md:text-3xl font-heading font-bold text-white mb-2">
        Choose Your Yarn
      </h2>
      <p className="text-text-secondary mb-8">
        The foundation of every masterpiece — pick the fiber that speaks to you.
      </p>

      {/* Yarn cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
        {sortedOptions.map((yarn) => {
          const isSelected = yarnType === yarn.id;

          return (
            <button
              key={yarn.id}
              type="button"
              onClick={() => setYarnType(yarn.id as YarnType)}
              className={`
                relative group text-left p-6 rounded-xl border-2 transition-all duration-300
                ${
                  isSelected
                    ? 'neon-border bg-neon-pink/5 scale-[1.02]'
                    : 'border-border bg-surface hover:border-neon-pink/30 hover:scale-[1.02] hover:shadow-lg hover:shadow-neon-pink-glow/10'
                }
              `}
            >
              {/* Selected checkmark */}
              {isSelected && (
                <span className="absolute top-4 right-4 flex h-7 w-7 items-center justify-center rounded-full bg-neon-pink text-white animate-scale-in">
                  <Check className="h-4 w-4" />
                </span>
              )}

              <h3 className="text-lg font-heading font-bold text-white mb-1">{yarn.name}</h3>
              <p className="text-sm text-text-secondary mb-4 leading-relaxed">
                {yarn.description}
              </p>

              {/* Price indicator */}
              <span className="badge-gold text-xs">
                {priceIndicator[yarn.id] ?? '$$'}
              </span>
            </button>
          );
        })}
      </div>

      {/* Navigation */}
      <div className="mt-10 flex justify-end">
        <button
          type="button"
          onClick={nextStep}
          disabled={!canProceed}
          className={`btn-primary px-8 ${!canProceed ? 'opacity-40 cursor-not-allowed' : ''}`}
        >
          Next →
        </button>
      </div>
    </div>
  );
}
