'use client';

import { Check } from 'lucide-react';
import { useCustomOrderStore } from '@/stores/custom-order-store';
import { colorOptions } from '@/data';
import type { CustomColor } from '@/types';

const MAX_COLORS = 4;

export default function StepColorSelection() {
  const { selectedColors, toggleColor, nextStep, prevStep } = useCustomOrderStore();

  const canProceed = selectedColors.length > 0;

  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl md:text-3xl font-heading font-bold text-white mb-2">
        Pick Your Colors
      </h2>
      <p className="text-text-secondary mb-2">
        Express yourself with a traditional color riot — choose up to {MAX_COLORS}.
      </p>

      {/* Counter */}
      <div className="mb-8">
        <span className="badge-pink">
          {selectedColors.length}/{MAX_COLORS} selected
        </span>
      </div>

      {/* Color swatch grid */}
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-4 md:gap-6">
        {colorOptions.map((color) => {
          const isSelected = selectedColors.includes(color.id as CustomColor);
          const isDisabled = !isSelected && selectedColors.length >= MAX_COLORS;

          return (
            <button
              key={color.id}
              type="button"
              disabled={isDisabled}
              onClick={() => toggleColor(color.id as CustomColor)}
              className={`
                group flex flex-col items-center gap-2 transition-all duration-300
                ${isDisabled ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer'}
              `}
            >
              {/* Swatch circle */}
              <div className="relative">
                <span
                  className={`
                    block h-16 w-16 md:h-20 md:w-20 rounded-full border-4 transition-all duration-300
                    ${
                      isSelected
                        ? 'ring-4 ring-neon-pink ring-offset-4 ring-offset-obsidian border-white scale-110'
                        : 'border-border group-hover:border-white/50 group-hover:scale-105'
                    }
                  `}
                  style={{ backgroundColor: color.hex }}
                />
                {/* Check overlay */}
                {isSelected && (
                  <span className="absolute inset-0 flex items-center justify-center animate-scale-in">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/90 shadow">
                      <Check className="h-4 w-4 text-obsidian" />
                    </span>
                  </span>
                )}
              </div>

              {/* Label */}
              <span
                className={`text-xs font-semibold text-center leading-tight ${
                  isSelected ? 'text-white' : 'text-text-secondary'
                }`}
              >
                {color.name}
              </span>
            </button>
          );
        })}
      </div>

      {/* Navigation */}
      <div className="mt-10 flex justify-between">
        <button type="button" onClick={prevStep} className="btn-secondary px-6">
          ← Back
        </button>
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
