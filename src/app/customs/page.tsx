'use client';

import { useMemo } from 'react';
import { Check, Scissors, Palette, Ruler, ImageIcon, Send } from 'lucide-react';
import Navbar from '@/components/ui/Navbar';
import Footer from '@/components/ui/Footer';
import CartDrawer from '@/components/ui/CartDrawer';
import StepYarnSelection from '@/components/customs/StepYarnSelection';
import StepColorSelection from '@/components/customs/StepColorSelection';
import StepSizingFit from '@/components/customs/StepSizingFit';
import StepReferenceUpload from '@/components/customs/StepReferenceUpload';
import StepReview from '@/components/customs/StepReview';
import { useCustomOrderStore } from '@/stores/custom-order-store';

/* ------------------------------------------------------------------ */
/* Step metadata                                                       */
/* ------------------------------------------------------------------ */
const STEPS = [
  { label: 'Yarn', icon: Scissors },
  { label: 'Colors', icon: Palette },
  { label: 'Details', icon: Ruler },
  { label: 'Upload', icon: ImageIcon },
  { label: 'Submit', icon: Send },
] as const;

/* ------------------------------------------------------------------ */
/* Progress bar                                                        */
/* ------------------------------------------------------------------ */
function ProgressBar() {
  const { currentStep } = useCustomOrderStore();

  return (
    <div className="w-full max-w-3xl mx-auto mb-12">
      {/* Desktop progress bar */}
      <div className="hidden sm:flex items-center justify-between relative">
        {/* Connecting line – background */}
        <span className="absolute top-5 left-0 right-0 h-0.5 bg-border" />
        {/* Connecting line – filled */}
        <span
          className="absolute top-5 left-0 h-0.5 bg-neon-pink transition-all duration-500 ease-out"
          style={{ width: `${(currentStep / (STEPS.length - 1)) * 100}%` }}
        />

        {STEPS.map((step, idx) => {
          const isCompleted = idx < currentStep;
          const isActive = idx === currentStep;
          const StepIcon = step.icon;

          return (
            <div key={step.label} className="relative z-10 flex flex-col items-center gap-2">
              <span
                className={`
                  flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold
                  transition-all duration-300
                  ${
                    isCompleted
                      ? 'bg-neon-pink text-white shadow-lg shadow-neon-pink-glow'
                      : isActive
                        ? 'bg-neon-pink text-white ring-4 ring-neon-pink/30 shadow-lg shadow-neon-pink-glow animate-glow-pulse'
                        : 'bg-surface border-2 border-border text-text-muted'
                  }
                `}
              >
                {isCompleted ? (
                  <Check className="h-5 w-5" />
                ) : (
                  <StepIcon className="h-4 w-4" />
                )}
              </span>

              <span
                className={`text-xs font-semibold ${
                  isActive ? 'text-neon-pink' : isCompleted ? 'text-white' : 'text-text-muted'
                }`}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Mobile – simple step counter */}
      <div className="flex sm:hidden items-center justify-between">
        <span className="text-sm text-text-secondary font-semibold">
          Step {currentStep + 1} of {STEPS.length}
        </span>
        <span className="badge-pink text-xs">{STEPS[currentStep].label}</span>
      </div>

      {/* Mobile progress bar */}
      <div className="sm:hidden mt-3 h-1.5 w-full rounded-full bg-surface overflow-hidden">
        <div
          className="h-full rounded-full bg-neon-pink transition-all duration-500 ease-out"
          style={{ width: `${((currentStep + 1) / STEPS.length) * 100}%` }}
        />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Main page                                                           */
/* ------------------------------------------------------------------ */
export default function KillerCustomsPage() {
  const { currentStep } = useCustomOrderStore();

  const stepContent = useMemo(() => {
    switch (currentStep) {
      case 0:
        return <StepYarnSelection />;
      case 1:
        return <StepColorSelection />;
      case 2:
        return <StepSizingFit />;
      case 3:
        return <StepReferenceUpload />;
      case 4:
        return <StepReview />;
      default:
        return null;
    }
  }, [currentStep]);

  return (
    <>
      <Navbar />
      <CartDrawer />

      <main className="min-h-screen pt-16">
        {/* -------- Hero -------- */}
        <section className="relative overflow-hidden py-16 md:py-24 mandala-bg">
          {/* Decorative grid */}
          <div className="absolute inset-0 grid-pattern opacity-40 pointer-events-none" />

          <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold tracking-tight mb-4">
              <span className="gradient-text">KILLER CUSTOMS</span>
            </h1>
            <p className="text-text-secondary text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Bespoke, handcrafted-to-order crochet pieces — designed by you,
              brought to life stitch-by-stitch by our master artisans. No
              templates. No compromises.
            </p>
          </div>
        </section>

        {/* -------- Wizard -------- */}
        <section className="relative py-12 md:py-16">
          <div className="mx-auto max-w-3xl px-4">
            <ProgressBar />

            {/* Step content with key-based transition */}
            <div key={currentStep} className="animate-slide-up">
              {stepContent}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
