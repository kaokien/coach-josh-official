'use client';

import React, { useState } from 'react';
import {
  Check,
  Copy,
  Mail,
  ArrowUpRight,
  Calendar,
  Sparkles,
  Video,
  Megaphone,
  Award,
  Radio,
  CheckCircle2,
} from 'lucide-react';

const PARTNER_EMAIL = 'coachjoshofficial@playersclubllc.com';
const CALENDLY_URL = 'https://calendly.com/coachjoshofficial-playersclubllc';

const PARTNERSHIP_FORMATS = [
  {
    id: 'Paid Social UGC Ad Bundle',
    icon: Video,
    badge: 'Most Popular for DTC',
    popular: true,
    title: 'Paid Social UGC Ad Bundle',
    subtitle: 'Direct-response video creative engineered for Meta & TikTok ads',
    deliverables: [
      '3 to 5 edited vertical ad creatives (9:16)',
      'Multiple scroll-stopping hook variations for A/B testing',
      'Authentic product demos & boxing gym B-roll',
      'Optional Spark Ads / Meta Partnership whitelisting',
    ],
    turnaround: '5-7 business days',
  },
  {
    id: 'Sponsored Reels, TikToks & Shorts',
    icon: Megaphone,
    badge: 'Organic Reach',
    popular: false,
    title: 'Sponsored Reels & TikToks',
    subtitle: 'Native organic integration posted to Coach Josh’s 800K+ channels',
    deliverables: [
      'Dedicated or integrated short-form video post',
      'Cross-posting options (IG Reels, TikTok, YouTube Shorts)',
      'Pinned comment, brand tag & story link callout',
      '30-day organic usage rights included',
    ],
    turnaround: '5-7 business days',
  },
  {
    id: 'Live Event & Fight-Night Coverage',
    icon: Radio,
    badge: 'Proven · 944K+ Case Study',
    popular: false,
    title: 'Live Event Coverage',
    subtitle: 'Real-time ringside reels, breakdowns & backstage event content',
    deliverables: [
      'On-site ringside shooting & real-time fight reactions',
      'Same-night / 24-hour rapid social reel turnarounds',
      'Event promo build-up & post-fight breakdown clips',
      'Co-branded tagging & live story coverage',
    ],
    turnaround: 'Same-night / 24-48 hrs',
  },
  {
    id: 'Brand Ambassador Retainer',
    icon: Award,
    badge: 'Long-Term Partnership',
    popular: false,
    title: 'Brand Ambassador Retainer',
    subtitle: 'Multi-month gear, supplement, or apparel category partnership',
    deliverables: [
      'Monthly cadence of organic posts + paid ad assets',
      'Recurring on-camera product visibility in gym videos',
      'Dedicated placement on Coach Josh’s Link-in-Bio',
      'Priority turnaround & category exclusivity option',
    ],
    turnaround: '3-12 month terms',
  },
];

const BUDGET_RANGES = [
  '$500 - $1.5K',
  '$1.5K - $3K',
  '$3K - $7.5K',
  '$7.5K - $15K',
  '$15K+ / Retainer',
];

const TIMELINES = [
  'ASAP (Within 2 weeks)',
  'Next 30 days',
  'Next Quarter / Flexible',
];

export default function SponsorFormatsAndInquiry() {
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [email, setEmail] = useState('');
  const [format, setFormat] = useState(PARTNERSHIP_FORMATS[0].id);
  const [budget, setBudget] = useState('');
  const [timeline, setTimeline] = useState(TIMELINES[1]);
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const selectFormatAndScroll = (formatId: string) => {
    setFormat(formatId);
    setSubmitted(false);
    const el = document.getElementById('inquire');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const buildBriefText = () => {
    const brandLabel = brand.trim() || 'Our Brand';
    const nameLabel = name.trim() || 'Team';
    const emailLabel = email.trim() || '(Reply to sender)';
    const notesLabel = notes.trim() || 'Looking forward to discussing deliverables and rates.';

    return [
      `Hi Coach Josh & Team,`,
      ``,
      `We'd love to explore a partnership with you.`,
      ``,
      `Name: ${nameLabel}`,
      `Brand / Agency: ${brandLabel}`,
      `Work Email: ${emailLabel}`,
      `Partnership Format: ${format}`,
      `Estimated Budget: ${budget || 'Not specified'}`,
      `Target Launch: ${timeline}`,
      ``,
      `Campaign Goals / Product Info:`,
      notesLabel,
      ``,
      `Best,`,
      `${nameLabel}`,
    ].join('\n');
  };

  const buildSubject = () => {
    const brandLabel = brand.trim() || 'Brand Inquiry';
    return `[Partnership Inquiry] ${brandLabel} | ${format}${budget ? ` (${budget})` : ''}`;
  };

  const mailtoHref = `mailto:${PARTNER_EMAIL}?subject=${encodeURIComponent(
    buildSubject()
  )}&body=${encodeURIComponent(buildBriefText())}`;

  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    PARTNER_EMAIL
  )}&su=${encodeURIComponent(buildSubject())}&body=${encodeURIComponent(buildBriefText())}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    window.location.href = mailtoHref;
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(
        `To: ${PARTNER_EMAIL}\nSubject: ${buildSubject()}\n\n${buildBriefText()}`
      );
      setCopiedBrief(true);
      setTimeout(() => setCopiedBrief(false), 2500);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <>
      {/* ═══════════ WAYS TO PARTNER / DELIVERABLES ═══════════ */}
      <section
        id="packages"
        className="border-b border-[var(--border-subtle)] bg-[var(--bg-page)] px-6 py-24 md:px-12 transition-colors duration-200"
      >
        <div className="max-w-6xl mx-auto">
          <div className="mb-14 text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--gold-badge-border)] bg-[var(--gold-badge-bg)] px-3.5 py-1 text-xs font-semibold text-[var(--gold-text)]">
              <Sparkles size={13} /> Partnership Formats
            </div>
            <h2
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-5xl md:text-6xl font-normal uppercase tracking-wide text-[var(--text-primary)]"
            >
              Ways to <span className="text-[#c9a747]">Partner</span>
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-muted)] mt-2 max-w-2xl mx-auto">
              Structured deliverables built for organic authority, paid social ROAS, and live event reach. Custom packages available upon brief review.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PARTNERSHIP_FORMATS.map((pkg) => {
              const Icon = pkg.icon;
              return (
                <div
                  key={pkg.id}
                  style={{
                    boxShadow: pkg.popular
                      ? '0 8px 30px rgba(201,167,71,0.12)'
                      : 'var(--card-shadow)',
                  }}
                  className={`relative flex flex-col justify-between rounded-2xl border bg-[var(--bg-card)] p-6 sm:p-7 transition-all duration-200 ${
                    pkg.popular
                      ? 'border-[#c9a747]/70'
                      : 'border-[var(--border-card)] hover:border-[#c9a747]/50'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                          pkg.popular
                            ? 'bg-[#c9a747] text-[#010101]'
                            : 'border border-[var(--gold-badge-border)] bg-[var(--bg-subtle)] text-[var(--gold-text)]'
                        }`}
                      >
                        <Icon size={20} />
                      </div>
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                          pkg.popular
                            ? 'bg-[#c9a747] text-[#010101] font-bold'
                            : 'border border-[var(--gold-badge-border)] bg-[var(--gold-badge-bg)] text-[var(--gold-text)]'
                        }`}
                      >
                        {pkg.badge}
                      </span>
                    </div>

                    <h3
                      style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                      className="font-display text-3xl font-normal uppercase tracking-wide text-[var(--text-primary)]"
                    >
                      {pkg.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[var(--text-muted)] leading-relaxed">
                      {pkg.subtitle}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {pkg.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                        >
                          <Check size={15} className="text-[#c9a747] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-5 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
                    <div>
                      <div className="text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                        Turnaround
                      </div>
                      <div className="text-xs font-semibold text-[var(--text-primary)]">
                        {pkg.turnaround}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => selectFormatAndScroll(pkg.id)}
                      className={`no-print inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-wide transition-colors ${
                        pkg.popular
                          ? 'bg-[#c9a747] text-[#010101] hover:bg-[#efd689]'
                          : 'border border-[#c9a747]/50 bg-[var(--bg-subtle)] text-[var(--gold-text)] hover:bg-[#c9a747] hover:text-[#010101]'
                      }`}
                    >
                      Request Rates <ArrowUpRight size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════ INTERACTIVE CAMPAIGN BRIEF BUILDER ═══════════ */}
      <section
        id="inquire"
        className="border-b border-[var(--border-subtle)] bg-[var(--bg-section-alt)] px-6 py-24 md:px-12 transition-colors duration-200 no-print"
      >
        <div className="max-w-4xl mx-auto">
          <div className="mb-10 text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--gold-badge-border)] bg-[var(--gold-badge-bg)] px-4 py-1 text-xs font-semibold text-[var(--gold-text)]">
              Fast Response · 24-48 Hours
            </div>
            <h2
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-5xl md:text-6xl font-normal uppercase tracking-wide text-[var(--text-primary)]"
            >
              Build Your <span className="text-[#c9a747]">Campaign Brief</span>
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-muted)] mt-2 max-w-xl mx-auto">
              Select your campaign details below to send a pre-formatted brief straight to Coach Josh&apos;s partnerships inbox, or open directly in Gmail.
            </p>
          </div>

          <div
            style={{ boxShadow: 'var(--card-shadow)' }}
            className="rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] p-6 sm:p-8 md:p-10"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Contact Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="w-full rounded-xl border border-[var(--border-card)] bg-[var(--bg-subtle)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 focus:border-[#c9a747] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                    Brand / Agency
                  </label>
                  <input
                    type="text"
                    required
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    placeholder="Apex Athletics"
                    className="w-full rounded-xl border border-[var(--border-card)] bg-[var(--bg-subtle)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 focus:border-[#c9a747] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                    Work Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@brand.com"
                    className="w-full rounded-xl border border-[var(--border-card)] bg-[var(--bg-subtle)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 focus:border-[#c9a747] focus:outline-none"
                  />
                </div>
              </div>

              {/* Format Pills */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2">
                  Partnership Format
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {PARTNERSHIP_FORMATS.map((item) => {
                    const active = format === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setFormat(item.id)}
                        className={`rounded-xl border px-4 py-2.5 text-left text-xs sm:text-sm font-semibold transition-all ${
                          active
                            ? 'border-[#c9a747] bg-[#c9a747] text-[#010101]'
                            : 'border-[var(--border-card)] bg-[var(--bg-subtle)] text-[var(--text-primary)] hover:border-[#c9a747]/50'
                        }`}
                      >
                        {item.title}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Budget + Timeline */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2">
                    Estimated Budget (Optional)
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {BUDGET_RANGES.map((range) => {
                      const active = budget === range;
                      return (
                        <button
                          key={range}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setBudget(active ? '' : range)}
                          className={`last:col-span-2 rounded-xl border px-3 py-2 text-xs font-semibold transition-all ${
                            active
                              ? 'border-[#c9a747] bg-[var(--gold-badge-bg)] text-[var(--gold-text)]'
                              : 'border-[var(--border-card)] bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:border-[#c9a747]/40 hover:text-[var(--text-primary)]'
                          }`}
                        >
                          {range}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2">
                    Target Launch Window
                  </label>
                  <div className="flex flex-col gap-2">
                    {TIMELINES.map((item) => {
                      const active = timeline === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setTimeline(item)}
                          className={`rounded-xl border px-3.5 py-2 text-left text-xs font-semibold transition-all ${
                            active
                              ? 'border-[#c9a747] bg-[var(--gold-badge-bg)] text-[var(--gold-text)]'
                              : 'border-[var(--border-card)] bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:border-[#c9a747]/40 hover:text-[var(--text-primary)]'
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
                  Product / Campaign Details
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share your product URL, key deliverables, usage rights, or whitelisting needs..."
                  className="w-full rounded-xl border border-[var(--border-card)] bg-[var(--bg-subtle)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 focus:border-[#c9a747] focus:outline-none resize-none"
                />
              </div>

              {/* Actions */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#c9a747] px-7 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wide text-[#010101] hover:bg-[#efd689] transition-colors"
                >
                  <Mail size={15} />
                  Send Brief via Email App
                </button>

                <a
                  href={gmailHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setSubmitted(true)}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#c9a747]/50 bg-[var(--bg-subtle)] px-5 py-3.5 text-xs sm:text-sm font-semibold text-[var(--gold-text)] hover:bg-[#c9a747] hover:text-[#010101] transition-colors"
                >
                  Open in Gmail <ArrowUpRight size={14} />
                </a>

                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border-card)] bg-[var(--bg-subtle)] px-5 py-3.5 text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:border-[#c9a747] transition-colors"
                >
                  {copiedBrief ? (
                    <>
                      <Check size={15} className="text-[#c9a747]" />
                      Brief Copied!
                    </>
                  ) : (
                    <>
                      <Copy size={15} className="text-[#c9a747]" />
                      Copy Formatted Brief
                    </>
                  )}
                </button>
              </div>

              {submitted && (
                <div className="rounded-xl border border-[#c9a747]/40 bg-[var(--gold-badge-bg)] p-4 flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-[#c9a747] shrink-0 mt-0.5" />
                  <div className="text-xs sm:text-sm text-[var(--text-secondary)]">
                    Your brief is pre-filled for{' '}
                    <span className="font-semibold text-[var(--text-primary)]">
                      {PARTNER_EMAIL}
                    </span>
                    . If your default mail app didn&apos;t open, click{' '}
                    <strong className="text-[var(--gold-text)]">Open in Gmail</strong> or{' '}
                    <strong className="text-[var(--gold-text)]">Copy Formatted Brief</strong> above.
                  </div>
                </div>
              )}

              {/* Direct Call Fallback */}
              <div className="pt-5 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
                <span>Prefer to jump straight on a discovery call?</span>
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[var(--gold-text)] hover:text-[#c9a747] transition-colors"
                >
                  <Calendar size={14} />
                  View Coach Josh&apos;s Calendly <ArrowUpRight size={13} />
                </a>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
