'use client';

import { useState } from 'react';
import { Share2, Copy, Check, Users, Gift, ArrowRight } from 'lucide-react';

function generateReferralLink(email: string): string {
  const slug = email.split('@')[0].replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 8);
  const rand = Math.random().toString(36).substring(2, 5).toUpperCase();
  return `https://yarnocide.com/ref/${slug}${rand}`;
}

export default function ReferralSection() {
  const [email, setEmail] = useState('');
  const [referralLink, setReferralLink] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  // Mock stats
  const mockStats = {
    referrals: 3,
    discount: 450,
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setReferralLink(generateReferralLink(email));
    setSubmitted(true);
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(referralLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const el = document.createElement('textarea');
      el.value = referralLink;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-obsidian-light/50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="mandala-bg absolute inset-0 pointer-events-none" />

      <div className="relative mx-auto max-w-3xl text-center">
        {/* Section heading */}
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-neon-pink/10 border border-neon-pink/20 mb-6">
          <Share2 size={28} className="text-neon-pink" />
        </div>
        <h2 className="section-heading mb-4">
          SPREAD THE <span className="gradient-text">REBELLION</span>
        </h2>
        <p className="section-subheading mx-auto mb-10">
          Share the love, earn rewards. Get ₹150 off for every friend who makes a
          purchase — they get 15% off too!
        </p>

        {!submitted ? (
          /* Email form */
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              placeholder="Enter your email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-field text-sm flex-1"
            />
            <button
              type="submit"
              className="btn-primary flex items-center justify-center gap-2 whitespace-nowrap"
            >
              Get Referral Link
              <ArrowRight size={16} />
            </button>
          </form>
        ) : (
          /* Referral info */
          <div className="space-y-6">
            {/* Referral link */}
            <div className="flex items-center gap-2 max-w-lg mx-auto p-3 bg-surface rounded-xl border border-border">
              <span className="flex-1 text-neon-pink text-sm font-mono truncate text-left">
                {referralLink}
              </span>
              <button
                onClick={copyLink}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neon-pink/10 border border-neon-pink/20 text-neon-pink text-sm font-semibold hover:bg-neon-pink/20 transition-colors flex-shrink-0"
              >
                {copied ? (
                  <>
                    <Check size={14} /> Copied!
                  </>
                ) : (
                  <>
                    <Copy size={14} /> Copy
                  </>
                )}
              </button>
            </div>

            {/* Stats cards */}
            <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
              <div className="card p-4 text-center">
                <Users size={20} className="text-neon-pink mx-auto mb-2" />
                <p className="text-2xl font-heading font-bold text-white">
                  {mockStats.referrals}
                </p>
                <p className="text-text-muted text-xs uppercase tracking-wider">
                  Referrals
                </p>
              </div>
              <div className="card p-4 text-center">
                <Gift size={20} className="text-gold mx-auto mb-2" />
                <p className="text-2xl font-heading font-bold text-gold">
                  ₹{mockStats.discount}
                </p>
                <p className="text-text-muted text-xs uppercase tracking-wider">
                  Earned
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
