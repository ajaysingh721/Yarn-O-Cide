'use client';

import { useState, useEffect, useCallback } from 'react';
import { X, Gift, Copy, Check, Sparkles } from 'lucide-react';

const STORAGE_KEY = 'yoc-newsletter-dismissed';

export default function NewsletterPopup() {
  const [show, setShow] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [referralCode, setReferralCode] = useState('');
  const [copied, setCopied] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    try {
      const dismissed = localStorage.getItem(STORAGE_KEY);
      if (dismissed) return;
    } catch {
      // localStorage unavailable — show popup anyway
    }

    const timer = setTimeout(() => setShow(true), 5000);
    return () => clearTimeout(timer);
  }, []);

  const dismiss = useCallback(() => {
    setShow(false);
    try {
      localStorage.setItem(STORAGE_KEY, 'true');
    } catch {
      // ignore
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsLoading(true);
    setError('');

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, name }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to subscribe');
      setReferralCode(data.referralCode || '');
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(referralCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
      const el = document.createElement('textarea');
      el.value = referralCode;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-in"
        onClick={dismiss}
      />

      {/* Modal */}
      <div className="relative glass max-w-md w-full p-8 animate-scale-in">
        {/* Decorative top accent */}
        <div className="absolute -top-px left-1/2 -translate-x-1/2 w-24 h-0.5 bg-gradient-to-r from-transparent via-neon-pink to-transparent" />

        {/* Close button */}
        <button
          onClick={dismiss}
          aria-label="Close popup"
          className="absolute top-4 right-4 p-1.5 rounded-lg text-text-muted hover:text-white hover:bg-surface-hover transition-colors"
        >
          <X size={18} />
        </button>

        {!submitted ? (
          <>
            {/* Header */}
            <div className="text-center mb-6">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-neon-pink/10 border border-neon-pink/20 mb-4">
                <Gift size={24} className="text-neon-pink" />
              </div>
              <h3 className="font-heading font-bold text-white text-2xl mb-2">
                JOIN THE <span className="gradient-text">MAKERS CIRCLE</span>
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                Get <span className="text-neon-pink font-bold">15% off</span> your
                first order + early access to limited drops
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input-field text-sm"
              />
              <input
                type="email"
                placeholder="your@email.com"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field text-sm"
              />
              <button type="submit" disabled={isLoading} className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60">
                <Sparkles size={16} />
                {isLoading ? 'Joining…' : 'Get My 15% Off'}
              </button>
              {error && <p className="text-red-400 text-xs text-center">{error}</p>}
            </form>

            <p className="text-text-muted text-xs text-center mt-4">
              No spam, ever. Unsubscribe anytime.
            </p>
          </>
        ) : (
          /* Success state */
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-success/10 border border-success/20 mb-4">
              <Check size={24} className="text-success" />
            </div>
            <h3 className="font-heading font-bold text-white text-2xl mb-2">
              Welcome to the Circle! 🎉
            </h3>
            <p className="text-text-secondary text-sm mb-6">
              Your 15% discount is ready. Here&apos;s your referral code — share it
              and earn even more discounts!
            </p>

            {/* Referral code */}
            <div className="flex items-center gap-2 p-3 bg-obsidian rounded-lg border border-gold/30 mb-4">
              <span className="flex-1 text-gold font-heading font-bold text-lg tracking-widest text-center">
                {referralCode}
              </span>
              <button
                onClick={copyCode}
                className="p-2 rounded-lg bg-surface hover:bg-surface-hover text-text-secondary hover:text-gold transition-colors"
                aria-label="Copy referral code"
              >
                {copied ? <Check size={16} className="text-success" /> : <Copy size={16} />}
              </button>
            </div>

            <button onClick={dismiss} className="btn-secondary w-full">
              Start Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
