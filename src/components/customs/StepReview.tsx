'use client';

import { useState } from 'react';
import {
  CheckCircle2,
  Scissors,
  Palette,
  Ruler,
  Image as ImageIcon,
  StickyNote,
  Loader2,
  Sparkles,
} from 'lucide-react';
import { useCustomOrderStore } from '@/stores/custom-order-store';
import { yarnOptions, colorOptions } from '@/data';

export default function StepReview() {
  const {
    yarnType,
    selectedColors,
    itemType,
    measurements,
    referenceImages,
    additionalNotes,
    customerName,
    customerEmail,
    customerPhone,
    isSubmitting,
    isSubmitted,
    setCustomerInfo,
    submit,
    prevStep,
    reset,
  } = useCustomOrderStore();

  // Local state for the contact form fields so typing stays responsive
  const [name, setName] = useState(customerName);
  const [email, setEmail] = useState(customerEmail);
  const [phone, setPhone] = useState(customerPhone);
  const [submitError, setSubmitError] = useState('');

  const yarnLabel =
    yarnOptions.find((y) => y.id === yarnType)?.name ?? yarnType ?? '—';

  const colorLabels = selectedColors.map((c) => {
    const opt = colorOptions.find((o) => o.id === c);
    return { name: opt?.name ?? c, hex: opt?.hex ?? '#888' };
  });

  const measurementEntries = Object.entries(measurements).filter(
    ([, v]) => v !== '',
  );

  const canSubmit =
    name.trim() !== '' && email.trim() !== '' && phone.trim() !== '';

  const handleSubmit = async () => {
    setSubmitError('');
    setCustomerInfo(name.trim(), email.trim(), phone.trim());
    try {
      await submit();
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Submission failed. Please try again.');
    }
  };

  /* ---------------------------------------------------------------- */
  /* SUCCESS STATE                                                     */
  /* ---------------------------------------------------------------- */
  if (isSubmitted) {
    return (
      <div className="animate-fade-in flex flex-col items-center justify-center text-center py-12">
        {/* Checkmark animation */}
        <span className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-success/20 ring-4 ring-success/30 animate-scale-in">
          <CheckCircle2 className="h-10 w-10 text-success" />
        </span>

        <h2 className="text-2xl md:text-3xl font-heading font-bold text-white mb-3">
          Order Submitted!
        </h2>
        <p className="text-text-secondary max-w-md leading-relaxed mb-8">
          Your custom order has been submitted! We will get back within{' '}
          <span className="text-gold font-semibold">48 hours</span> with a
          quote.
        </p>

        <button type="button" onClick={reset} className="btn-secondary px-8">
          <Sparkles className="inline h-4 w-4 mr-2 -mt-0.5" />
          Start Another Order
        </button>
      </div>
    );
  }

  /* ---------------------------------------------------------------- */
  /* REVIEW + CONTACT FORM                                             */
  /* ---------------------------------------------------------------- */
  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl md:text-3xl font-heading font-bold text-white mb-2">
        Review Your Custom Order
      </h2>
      <p className="text-text-secondary mb-8">
        Double-check everything, fill in your contact details, and hit submit.
      </p>

      {/* Summary card */}
      <div className="rounded-xl border border-border bg-surface p-6 md:p-8 space-y-6 mb-10">
        {/* Yarn */}
        <SummaryRow icon={<Scissors className="h-5 w-5 text-neon-pink" />} label="Yarn Type">
          <span className="text-white font-semibold">{yarnLabel}</span>
        </SummaryRow>

        {/* Colors */}
        <SummaryRow icon={<Palette className="h-5 w-5 text-neon-pink" />} label="Colors">
          <div className="flex flex-wrap items-center gap-2">
            {colorLabels.map((c) => (
              <span key={c.name} className="flex items-center gap-1.5 text-sm text-text-secondary">
                <span
                  className="inline-block h-4 w-4 rounded-full border border-white/20"
                  style={{ backgroundColor: c.hex }}
                />
                {c.name}
              </span>
            ))}
            {colorLabels.length === 0 && (
              <span className="text-text-muted text-sm">None selected</span>
            )}
          </div>
        </SummaryRow>

        {/* Item + measurements */}
        <SummaryRow icon={<Ruler className="h-5 w-5 text-neon-pink" />} label="Item &amp; Fit">
          <div>
            <span className="text-white font-semibold">{itemType || '—'}</span>
            {measurementEntries.length > 0 && (
              <ul className="mt-1 space-y-0.5">
                {measurementEntries.map(([k, v]) => (
                  <li key={k} className="text-sm text-text-secondary">
                    <span className="capitalize">{k.replace(/([A-Z])/g, ' $1')}</span>:{' '}
                    <span className="text-white">{v}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </SummaryRow>

        {/* References */}
        <SummaryRow icon={<ImageIcon className="h-5 w-5 text-neon-pink" />} label="References">
          <span className="text-white font-semibold">
            {referenceImages.length} image{referenceImages.length !== 1 ? 's' : ''} uploaded
          </span>
        </SummaryRow>

        {/* Notes */}
        {additionalNotes && (
          <SummaryRow icon={<StickyNote className="h-5 w-5 text-neon-pink" />} label="Notes">
            <p className="text-sm text-text-secondary whitespace-pre-wrap">
              {additionalNotes}
            </p>
          </SummaryRow>
        )}
      </div>

      {/* Contact info form */}
      <div className="rounded-xl border border-border bg-surface p-6 md:p-8 mb-10">
        <h3 className="font-heading font-bold text-white text-lg mb-5">
          Contact Information
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-sm font-semibold text-text-secondary mb-1.5">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="input-field"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-text-secondary mb-1.5">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="input-field"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-text-secondary mb-1.5">
              Phone
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98765 43210"
              className="input-field"
            />
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        {!isSubmitting && (
          <button type="button" onClick={prevStep} className="btn-secondary px-6">
            ← Back
          </button>
        )}

        <div className="flex flex-col sm:w-auto w-full gap-2">
          {submitError && (
            <p className="text-red-400 text-sm p-3 bg-red-900/20 rounded-lg border border-red-500/30">
              {submitError}
            </p>
          )}
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!canSubmit || isSubmitting}
            className={`btn-primary px-10 flex items-center justify-center gap-2 ${
              !canSubmit || isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Submitting…
              </>
            ) : (
              'Submit Custom Order'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Summary row helper                                                  */
/* ------------------------------------------------------------------ */
function SummaryRow({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-4">
      <span className="mt-0.5 flex-shrink-0">{icon}</span>
      <div className="min-w-0">
        <p className="text-xs uppercase tracking-wider text-text-muted mb-0.5">
          {label}
        </p>
        {children}
      </div>
    </div>
  );
}
