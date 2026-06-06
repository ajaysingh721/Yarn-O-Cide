'use client';

import { useCustomOrderStore } from '@/stores/custom-order-store';

type ItemCategory = 'wearable' | 'bag' | 'wall-hanging' | 'amigurumi' | 'other';

const ITEM_TYPES = [
  { value: 'Crop Top', category: 'wearable' as ItemCategory },
  { value: 'Shawl/Dupatta', category: 'wearable' as ItemCategory },
  { value: 'Bag', category: 'bag' as ItemCategory },
  { value: 'Wall Hanging', category: 'wall-hanging' as ItemCategory },
  { value: 'Amigurumi', category: 'amigurumi' as ItemCategory },
  { value: 'Other', category: 'other' as ItemCategory },
];

const AMIGURUMI_SIZES = ['S', 'M', 'L', 'XL'];

function getCategory(itemType: string): ItemCategory {
  const found = ITEM_TYPES.find((t) => t.value === itemType);
  return found?.category ?? 'other';
}

interface MeasurementFieldProps {
  label: string;
  measurementKey: string;
  unit?: string;
  placeholder?: string;
}

function MeasurementField({ label, measurementKey, unit = 'cm', placeholder }: MeasurementFieldProps) {
  const { measurements, setMeasurement } = useCustomOrderStore();

  return (
    <div>
      <label className="block text-sm font-semibold text-text-secondary mb-1.5">
        {label} {unit && <span className="text-text-muted">({unit})</span>}
      </label>
      <input
        type="text"
        inputMode="numeric"
        value={measurements[measurementKey] ?? ''}
        onChange={(e) => setMeasurement(measurementKey, e.target.value)}
        placeholder={placeholder ?? `Enter ${label.toLowerCase()}`}
        className="input-field"
      />
    </div>
  );
}

function WearableFields() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <MeasurementField label="Chest" measurementKey="chest" />
      <MeasurementField label="Waist" measurementKey="waist" />
      <MeasurementField label="Height" measurementKey="height" />
      <MeasurementField label="Arm Length" measurementKey="armLength" />
    </div>
  );
}

function BagFields() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <MeasurementField label="Width" measurementKey="width" />
      <MeasurementField label="Height" measurementKey="bagHeight" />
      <MeasurementField label="Depth" measurementKey="depth" />
      <MeasurementField label="Strap Length" measurementKey="strapLength" />
    </div>
  );
}

function WallHangingFields() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <MeasurementField label="Width" measurementKey="width" />
      <MeasurementField label="Height" measurementKey="hangingHeight" />
    </div>
  );
}

function AmigurumiFields() {
  const { measurements, setMeasurement } = useCustomOrderStore();

  return (
    <div>
      <label className="block text-sm font-semibold text-text-secondary mb-2">
        Overall Size
      </label>
      <div className="flex flex-wrap gap-3">
        {AMIGURUMI_SIZES.map((size) => {
          const isSelected = measurements.overallSize === size;
          return (
            <button
              key={size}
              type="button"
              onClick={() => setMeasurement('overallSize', size)}
              className={`
                px-5 py-2.5 rounded-lg font-heading font-bold text-sm transition-all duration-300
                ${
                  isSelected
                    ? 'bg-neon-pink text-white shadow-lg shadow-neon-pink-glow'
                    : 'bg-surface border border-border text-text-secondary hover:border-neon-pink/40 hover:text-white'
                }
              `}
            >
              {size}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function OtherFields() {
  const { measurements, setMeasurement } = useCustomOrderStore();

  return (
    <div>
      <label className="block text-sm font-semibold text-text-secondary mb-1.5">
        Custom Dimensions
      </label>
      <textarea
        value={measurements.customDimensions ?? ''}
        onChange={(e) => setMeasurement('customDimensions', e.target.value)}
        placeholder="Describe the size and dimensions you need…"
        rows={4}
        className="input-field resize-none"
      />
    </div>
  );
}

export default function StepSizingFit() {
  const { itemType, setItemType, nextStep, prevStep } = useCustomOrderStore();

  const category = getCategory(itemType);
  const canProceed = itemType !== '';

  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl md:text-3xl font-heading font-bold text-white mb-2">
        Your Measurements
      </h2>
      <p className="text-text-secondary mb-8">
        Tell us what you&apos;re after and we&apos;ll make it fit like it was born for you.
      </p>

      {/* Item type selector */}
      <div className="mb-8">
        <label className="block text-sm font-semibold text-text-secondary mb-2">
          Item Type
        </label>
        <select
          value={itemType}
          onChange={(e) => setItemType(e.target.value)}
          className="input-field appearance-none cursor-pointer"
        >
          <option value="">Select item type…</option>
          {ITEM_TYPES.map((t) => (
            <option key={t.value} value={t.value}>
              {t.value}
            </option>
          ))}
        </select>
      </div>

      {/* Dynamic measurement fields */}
      {itemType && (
        <div className="animate-fade-in">
          <div className="p-6 rounded-xl bg-surface border border-border">
            <h3 className="font-heading font-bold text-white text-lg mb-4">
              Measurements for{' '}
              <span className="text-neon-pink">{itemType}</span>
            </h3>

            {category === 'wearable' && <WearableFields />}
            {category === 'bag' && <BagFields />}
            {category === 'wall-hanging' && <WallHangingFields />}
            {category === 'amigurumi' && <AmigurumiFields />}
            {category === 'other' && <OtherFields />}
          </div>
        </div>
      )}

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
