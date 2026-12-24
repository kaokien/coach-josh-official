import React from 'react';
import { Metadata } from 'next';
import Image from 'next/image';
import {
  Users,
  Video,
  ShieldCheck,
  Trophy,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import Navigation from '@/components/layout/navigation';
import Footer from '@/components/layout/footer';
import FAQItem from './faq-item';
import CountUpStat from './count-up-stat';
import { MediaKitHeroActions, CopyEmailButton } from './media-kit-actions';
import SponsorFormatsAndInquiry from './sponsor-inquiry';
import PrintableMediaKit from './printable-media-kit';

export const metadata: Metadata = {
  title: 'Partner with Coach Josh | Media Kit, UGC & Sponsorships',
  description:
    'Official media kit for Coach Josh. Tap into 800K+ followers and 150M+ organic views across combat sports and fitness. Sponsored integrations, paid social UGC ads, and live event coverage.',
  openGraph: {
    title: 'Partner with Coach Josh | Media Kit, UGC & Sponsorships',
    description:
      '800K+ followers, 150M+ organic views, 90% male, 75% ages 18-44 on Instagram. Authentic UGC, sponsored posts, and brand partnerships.',
    images: ['/og-image.jpg'],
  },
};

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': 'https://www.coachjoshofficial.com/#coach',
    },
    {
      '@type': 'Service',
      name: 'UGC & Brand Partnerships',
      description:
        'Authentic UGC content creation, sponsored posts, live event coverage, and brand partnerships for fitness, combat sports, and wellness brands.',
      provider: { '@id': 'https://www.coachjoshofficial.com/#coach' },
      serviceType: 'Content Creation',
      areaServed: 'Worldwide',
      url: 'https://www.coachjoshofficial.com/ugc',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Do packages include usage rights?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes, standard packages include 30-day organic usage. Paid media usage is negotiable based on the scope of the campaign.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the standard turnaround time?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Typically 5-7 business days from product receipt and brief approval.',
          },
        },
        {
          '@type': 'Question',
          name: 'Do you offer revisions?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'One round of minor editing revisions is included in all standard packages.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can we run whitelisted ads?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes, whitelisting access (Spark Ads, Partnership Ads) is available as an add-on.',
          },
        },
      ],
    },
  ],
};

const FEATURED_PARTNERS = [
  {
    name: 'Lead Boxing Gear',
    role: 'Official Equipment Partner',
    detail: 'Featured across daily gym training videos, tutorials, and Link-in-Bio.',
  },
  {
    name: 'CES Boxing',
    role: 'Fight-Night Content Team',
    detail: '944K+ total organic campaign views across live New England boxing events.',
  },
  {
    name: 'Coach Josh Boxing Gym',
    role: 'Private Production Facility (CT)',
    detail: 'Dedicated boxing ring, heavy bags, and real athletes for authentic shoots.',
  },
];

const IDEAL_CATEGORIES = [
  'Combat Sports & Boxing Gear',
  'Supplements & Hydration',
  'Athletic Apparel & Footwear',
  'Recovery & Wearables',
  'Men’s Grooming & Wellness',
  'Fitness & Nutrition Apps',
];

const HIGH_PERFORMERS = [
  {
    id: 'DP-nRgKjdFb',
    badge: '1M+ Views',
    angle: 'Visual Hook & Authority',
    note: 'Immediate pattern-interrupt movement in first 2 seconds.',
  },
  {
    id: 'DTWXvZajTAu',
    badge: '1M+ Views',
    angle: 'High-Retention Breakdown',
    note: 'Step-by-step coaching style driving high saves & shares.',
  },
  {
    id: 'DSSpgJgDp38',
    badge: '1M+ Views',
    angle: 'Actionable Drill Demo',
    note: 'Direct viewer utility built for repeat watches.',
  },
  {
    id: 'DVwW5wLDtca',
    badge: 'Product Review',
    angle: 'Native Gear Integration',
    note: 'Authentic in-gym product showcase with zero ad fatigue.',
  },
];

const StatsBar = () => (
  <div className="w-full overflow-hidden border-y border-[var(--border-subtle)] bg-[var(--bg-section-alt)] py-3.5 transition-colors duration-200 no-print">
    <div
      style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
      className="flex animate-marquee whitespace-nowrap font-display text-xl sm:text-2xl tracking-widest text-[var(--gold-text)] uppercase"
    >
      <span className="mx-5">800K+ FOLLOWERS</span> ·
      <span className="mx-5">150M+ ORGANIC VIEWS</span> ·
      <span className="mx-5">90% MALE</span> ·
      <span className="mx-5">75% AGES 18-44</span> ·
      <span className="mx-5">TOP MARKET: USA</span> ·
      <span className="mx-5">944K+ CES BOXING CAMPAIGN</span> ·
      <span className="mx-5">6+ YEARS PRO COACHING</span> ·
      {/* Duplicate for infinite loop */}
      <span className="mx-5">800K+ FOLLOWERS</span> ·
      <span className="mx-5">150M+ ORGANIC VIEWS</span> ·
      <span className="mx-5">90% MALE</span> ·
      <span className="mx-5">75% AGES 18-44</span> ·
      <span className="mx-5">TOP MARKET: USA</span> ·
      <span className="mx-5">944K+ CES BOXING CAMPAIGN</span> ·
      <span className="mx-5">6+ YEARS PRO COACHING</span>
    </div>
  </div>
);

export default function UGCPage() {
  return (
    <main
      id="main-content"
      style={{ fontFamily: "var(--font-barlow), 'Barlow', sans-serif" }}
      className="relative min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)] transition-colors duration-200 selection:bg-[#c9a747] selection:text-[#010101]"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />

      {/* Dedicated Executive 2-Page PDF Media Kit (Print Only) */}
      <PrintableMediaKit />

      {/* Interactive Web Media Kit (Hidden when saving PDF) */}
      <div className="print:hidden">
      <Navigation />

      {/* ═══════════ EXECUTIVE MEDIA KIT HERO ═══════════ */}
      <section className="relative overflow-hidden border-b border-[var(--border-subtle)] px-6 pt-28 pb-20 md:px-12">
        <div
          className="pointer-events-none absolute -top-24 right-0 h-[480px] w-[480px] rounded-full opacity-15 blur-[130px] no-print"
          style={{ background: 'radial-gradient(circle, #c9a747 0%, transparent 70%)' }}
        />

        <div className="relative z-10 mx-auto max-w-6xl flex flex-col lg:flex-row lg:items-center gap-12 lg:gap-16">
          {/* Left: Pitch + Buyer Snapshot + CTAs */}
          <div className="flex-1 flex flex-col gap-6 order-last lg:order-first">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--gold-badge-border)] bg-[var(--gold-badge-bg)] px-4 py-1.5 text-xs font-semibold text-[var(--gold-text)]">
              <Trophy size={14} /> Official Media Kit · Brands &amp; Sponsorships
            </div>

            <div>
              <h1
                style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                className="font-display text-6xl sm:text-7xl lg:text-[84px] font-normal uppercase leading-[0.88] tracking-wide text-[var(--text-primary)]"
              >
                Authentic Reach.
                <br />
                <span className="text-[#c9a747]">Hard-Hitting Results.</span>
              </h1>
              <div className="mt-4 h-1 w-16 rounded-full bg-[#c9a747]" />
            </div>

            <p className="text-base sm:text-lg text-[var(--text-muted)] max-w-xl leading-relaxed">
              Partner with Coach Josh to put your product in front of an action-taking combat sports and fitness audience. Real gym authority, sharp production, and hooks built to convert.
            </p>

            {/* At-a-Glance Buyer Proof Chips */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
              {[
                { value: '800K+', label: 'Followers' },
                { value: '150M+', label: 'Organic Views' },
                { value: '90%', label: 'Male Audience' },
                { value: '75%', label: 'Ages 18-44' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-[var(--border-card)] bg-[var(--bg-card)] px-3.5 py-3"
                >
                  <div
                    style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                    className="font-display text-3xl font-normal tracking-wide text-[#c9a747] leading-none"
                  >
                    {stat.value}
                  </div>
                  <div className="text-[11px] font-medium text-[var(--text-muted)] mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive CTAs */}
            <div className="pt-1">
              <MediaKitHeroActions />
            </div>
          </div>

          {/* Right: Coach Josh Portrait */}
          <div className="relative w-full lg:w-[370px] xl:w-[400px] shrink-0 order-first lg:order-last">
            <div className="relative overflow-hidden rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] h-[320px] sm:h-[380px] lg:h-auto lg:[aspect-ratio:3/4] shadow-[0_20px_50px_rgba(0,0,0,0.28)]">
              <Image
                src="/coach-josh-brands.jpg"
                alt="Coach Josh, Boxing Coach & Content Creator"
                fill
                sizes="(max-width: 1024px) 100vw, 400px"
                quality={90}
                className="object-cover object-[50%_22%]"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#010101]/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/15 px-3 py-1 text-xs font-semibold text-[#f5f5f5]">
                  @coachjoshofficial
                </span>
                <span className="rounded-full bg-[#c9a747] px-3 py-1 text-xs font-bold uppercase text-[#010101]">
                  5-7 Day Turnaround
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Marquee */}
      <StatsBar />

      {/* ═══════════ TRUSTED PARTNERS & CATEGORY FIT ═══════════ */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-section-alt)] px-6 py-16 md:px-12 transition-colors duration-200">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--gold-text)]">
                <Building2 size={14} /> Brand Proof &amp; Category Fit
              </div>
              <h2
                style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                className="font-display text-4xl md:text-5xl font-normal uppercase tracking-wide text-[var(--text-primary)]"
              >
                Trusted By <span className="text-[#c9a747]">Combat &amp; Fitness Brands</span>
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] max-w-md">
              Built for high-intent DTC brands, fight promotions, and performance products.
            </p>
          </div>

          {/* Partner Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
            {FEATURED_PARTNERS.map((partner) => (
              <div
                key={partner.name}
                style={{ boxShadow: 'var(--card-shadow)' }}
                className="rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] p-5"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3
                    style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                    className="font-display text-2xl font-normal uppercase tracking-wide text-[var(--text-primary)]"
                  >
                    {partner.name}
                  </h3>
                  <CheckCircle2 size={16} className="text-[#c9a747] shrink-0" />
                </div>
                <div className="text-xs font-semibold text-[var(--gold-text)] mb-1.5">
                  {partner.role}
                </div>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                  {partner.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Ideal Categories */}
          <div className="rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[var(--gold-text)] shrink-0">
              Best-Fit Categories:
            </span>
            <div className="flex flex-wrap gap-2">
              {IDEAL_CATEGORIES.map((category) => (
                <span
                  key={category}
                  className="rounded-full border border-[var(--border-card)] bg-[var(--bg-subtle)] px-3.5 py-1 text-xs font-medium text-[var(--text-secondary)]"
                >
                  {category}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ THE DIGITAL FOOTPRINT ═══════════ */}
      <section className="py-24 px-6 md:px-12 max-w-6xl mx-auto">
        <div
          style={{ boxShadow: 'var(--card-shadow)' }}
          className="rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] p-8 md:p-14"
        >
          <div className="text-center mb-14">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--gold-badge-border)] bg-[var(--gold-badge-bg)] px-3.5 py-1 text-xs font-semibold text-[var(--gold-text)]">
              Audience Scale
            </div>
            <h2
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-5xl md:text-6xl font-normal uppercase tracking-wide text-[var(--text-primary)]"
            >
              The Digital <span className="text-[#c9a747]">Footprint</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-b border-[var(--border-subtle)] pb-12 mb-12 text-center">
            <div>
              <div
                style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                className="font-display text-6xl md:text-7xl font-normal tracking-wide text-[#c9a747]"
              >
                <CountUpStat end={800} suffix="K+" />
              </div>
              <div className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)] mt-1">
                Combined Followers
              </div>
            </div>
            <div className="md:border-l md:border-[var(--border-subtle)]">
              <div
                style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                className="font-display text-6xl md:text-7xl font-normal tracking-wide text-[var(--text-primary)]"
              >
                <CountUpStat end={150} suffix="M+" />
              </div>
              <div className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)] mt-1">
                Total Organic Views
              </div>
            </div>
            <div className="md:border-l md:border-[var(--border-subtle)]">
              <div
                style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                className="font-display text-6xl md:text-7xl font-normal tracking-wide text-[#c9a747]"
              >
                <CountUpStat end={4} suffix="M+" />
              </div>
              <div className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)] mt-1">
                Total Engagements
              </div>
            </div>
          </div>

          {/* Platform Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-[var(--border-card)] bg-[var(--bg-subtle)] p-6 text-center hover:border-[#c9a747]/50 transition-colors">
              <div className="mb-3 inline-flex items-center justify-center h-11 w-11 rounded-xl border border-[var(--gold-badge-border)] bg-[var(--bg-card)] text-[var(--gold-text)]">
                <span
                  style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                  className="font-display text-xl tracking-wide"
                >
                  TT
                </span>
              </div>
              <div
                style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                className="font-display text-2xl font-normal uppercase tracking-wide text-[var(--text-primary)]"
              >
                TikTok
              </div>
              <div className="text-base font-bold text-[var(--gold-text)] mt-1">
                <CountUpStat end={66.8} decimals={1} suffix="K Followers" />
              </div>
              <div className="text-xs text-[var(--text-muted)] mt-1">
                3.9M Likes · 5.6M Views
              </div>
            </div>

            <div className="rounded-2xl border border-[#c9a747]/45 bg-[var(--bg-subtle)] p-6 text-center hover:border-[#c9a747] transition-colors">
              <div className="mb-3 inline-flex items-center justify-center h-11 w-11 rounded-xl bg-[#c9a747] text-[#010101]">
                <span
                  style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                  className="font-display text-xl tracking-wide"
                >
                  IG
                </span>
              </div>
              <div
                style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                className="font-display text-2xl font-normal uppercase tracking-wide text-[var(--text-primary)]"
              >
                Instagram
              </div>
              <div className="text-base font-bold text-[var(--gold-text)] mt-1">
                <CountUpStat end={690} suffix="K Followers" />
              </div>
              <div className="text-xs text-[var(--text-muted)] mt-1">
                65M+ 90-Day Views
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border-card)] bg-[var(--bg-subtle)] p-6 text-center hover:border-[#c9a747]/50 transition-colors">
              <div className="mb-3 inline-flex items-center justify-center h-11 w-11 rounded-xl border border-[var(--gold-badge-border)] bg-[var(--bg-card)] text-[var(--gold-text)]">
                <span
                  style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                  className="font-display text-xl tracking-wide"
                >
                  YT
                </span>
              </div>
              <div
                style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                className="font-display text-2xl font-normal uppercase tracking-wide text-[var(--text-primary)]"
              >
                YouTube
              </div>
              <div className="text-base font-bold text-[var(--gold-text)] mt-1">
                <CountUpStat end={57} suffix="K Subs" />
              </div>
              <div className="text-xs text-[var(--text-muted)] mt-1">
                23.7M Views · 1.9M in 28 Days
              </div>
            </div>
          </div>

          <p className="mt-6 text-center text-xs text-[var(--text-muted)]">
            Plus 21K followers on Facebook. Live platform screenshots &amp; latest 30/90-day analytics exports available upon request.
          </p>
        </div>
      </section>

      {/* ═══════════ AUDIENCE DEMOGRAPHICS ═══════════ */}
      <section className="border-y border-[var(--border-subtle)] bg-[var(--bg-section-alt)] px-6 py-24 md:px-12 transition-colors duration-200">
        <div className="max-w-6xl mx-auto">
          <div className="mb-14 text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--gold-badge-border)] bg-[var(--gold-badge-bg)] px-3.5 py-1 text-xs font-semibold text-[var(--gold-text)]">
              Instagram Audience
            </div>
            <h2
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-5xl md:text-6xl font-normal uppercase tracking-wide text-[var(--text-primary)]"
            >
              Audience <span className="text-[#c9a747]">Demographics</span>
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-muted)] mt-2">
              Source: Instagram account report, Sep 11 – Dec 9, 2026.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Gender */}
            <div
              style={{ boxShadow: 'var(--card-shadow)' }}
              className="rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] p-7"
            >
              <h3
                style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                className="font-display text-3xl font-normal uppercase tracking-wide text-[var(--text-primary)] border-b border-[var(--border-subtle)] pb-3 mb-5"
              >
                Gender
              </h3>
              <div className="flex items-baseline gap-3 mb-3">
                <div
                  style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                  className="font-display text-6xl font-normal text-[#c9a747]"
                >
                  <CountUpStat end={90} suffix="%" />
                </div>
                <div className="text-base font-semibold uppercase tracking-wide text-[var(--text-primary)]">
                  Male
                </div>
              </div>
              <div className="w-full rounded-full bg-[var(--bg-subtle)] h-2.5 overflow-hidden mb-4">
                <div className="bg-[#c9a747] h-full rounded-full" style={{ width: '90%' }} />
              </div>
              <div className="flex justify-between text-xs font-medium text-[var(--text-muted)]">
                <span>Female / Other: 10%</span>
              </div>
            </div>

            {/* Age */}
            <div
              style={{ boxShadow: 'var(--card-shadow)' }}
              className="rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] p-7"
            >
              <h3
                style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                className="font-display text-3xl font-normal uppercase tracking-wide text-[var(--text-primary)] border-b border-[var(--border-subtle)] pb-3 mb-5"
              >
                Age Range
              </h3>
              <div className="flex items-baseline gap-3 mb-4">
                <div
                  style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                  className="font-display text-6xl font-normal text-[#c9a747]"
                >
                  <CountUpStat end={75} suffix="%" />
                </div>
                <div className="text-base font-semibold uppercase tracking-wide text-[var(--text-primary)]">
                  Ages 18-44
                </div>
              </div>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs font-medium text-[var(--text-muted)] mb-1">
                    <span>18-24</span>
                    <span>17%</span>
                  </div>
                  <div className="w-full rounded-full bg-[var(--bg-subtle)] h-2 overflow-hidden">
                    <div className="bg-[#c9a747] h-full rounded-full" style={{ width: '17%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-medium text-[var(--text-muted)] mb-1">
                    <span>25-34</span>
                    <span>33%</span>
                  </div>
                  <div className="w-full rounded-full bg-[var(--bg-subtle)] h-2 overflow-hidden">
                    <div className="bg-[#c9a747]/75 h-full rounded-full" style={{ width: '33%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-medium text-[var(--text-muted)] mb-1">
                    <span>35-44</span>
                    <span>24%</span>
                  </div>
                  <div className="w-full rounded-full bg-[var(--bg-subtle)] h-2 overflow-hidden">
                    <div className="bg-[#c9a747]/50 h-full rounded-full" style={{ width: '24%' }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Top Geographies */}
            <div
              style={{ boxShadow: 'var(--card-shadow)' }}
              className="rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] p-7"
            >
              <h3
                style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                className="font-display text-3xl font-normal uppercase tracking-wide text-[var(--text-primary)] border-b border-[var(--border-subtle)] pb-3 mb-5"
              >
                Top Regions
              </h3>
              <div className="flex items-baseline gap-3 mb-4">
                <div
                  style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                  className="font-display text-6xl font-normal text-[#c9a747]"
                >
                  <CountUpStat end={31} suffix="%" />
                </div>
                <div className="text-base font-semibold uppercase tracking-wide text-[var(--text-primary)]">
                  USA
                </div>
              </div>
              <ul className="space-y-3 text-sm text-[var(--text-secondary)]">
                <li className="flex justify-between items-center">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#c9a747]" />
                    India
                  </div>
                  <span className="font-semibold text-[var(--gold-text)]">11%</span>
                </li>
                <li className="flex justify-between items-center">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#c9a747]/75" />
                    Brazil
                  </div>
                  <span className="font-semibold text-[var(--gold-text)]">5%</span>
                </li>
                <li className="flex justify-between items-center">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#c9a747]/50" />
                    United Kingdom
                  </div>
                  <span className="font-semibold text-[var(--gold-text)]">4%</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ PARTNERSHIP FORMATS + INTERACTIVE BRIEF COMPOSER ═══════════ */}
      <SponsorFormatsAndInquiry />

      {/* ═══════════ CASE STUDY: CES BOXING ═══════════ */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-page)] px-6 py-24 md:px-12 transition-colors duration-200">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          <div className="flex-1">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--gold-badge-border)] bg-[var(--gold-badge-bg)] px-3.5 py-1 text-xs font-semibold text-[var(--gold-text)]">
              Featured Case Study
            </div>
            <h2
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-5xl md:text-6xl font-normal uppercase tracking-wide text-[var(--text-primary)] mb-6"
            >
              CES Boxing <span className="text-[#c9a747]">Campaign</span>
            </h2>

            <div
              style={{ boxShadow: 'var(--card-shadow)' }}
              className="rounded-2xl border border-[var(--gold-badge-border)] border-l-4 border-l-[#c9a747] bg-[var(--bg-card)] p-6 mb-7"
            >
              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                Partnered with CES Boxing as their official fight night content team across multiple live events (including their July 24th fight night). Driven by Coach Josh&apos;s brand authority, real-time ringside reels, and fight breakdowns, we generated 516K+ views in a single 4-5 hour event window, pushing total campaign reach over 944K+ views.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { end: 944, label: 'Total Campaign Views' },
                { end: 516, label: 'Jul 24 Event (4-5 Hrs)' },
                { end: 428, label: 'Event 1 Organic Views' },
                { end: 160, label: 'Peak Reel Views' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  style={{ boxShadow: 'var(--card-shadow)' }}
                  className="rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] p-4"
                >
                  <div
                    style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                    className="font-display text-4xl font-normal tracking-wide text-[#c9a747]"
                  >
                    <CountUpStat end={stat.end} suffix="K+" />
                  </div>
                  <div className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex-1 w-full max-w-sm lg:max-w-md flex flex-col items-center gap-3 no-print">
            <div className="relative w-full aspect-[4/5] rounded-2xl border border-[#c9a747]/45 bg-[var(--bg-card)] overflow-hidden shadow-2xl">
              <iframe
                src="https://www.instagram.com/reel/DXSktwDj69_/embed"
                loading="lazy"
                className="w-full h-full border-0"
                scrolling="no"
                allowTransparency={true}
                allowFullScreen={true}
              />
              <div className="absolute bottom-3 right-3 rounded-full bg-[#c9a747] text-[#010101] text-xs font-bold uppercase tracking-wide px-3.5 py-1.5 z-10 pointer-events-none shadow-lg">
                160K+ Views
              </div>
            </div>
            <a
              href="https://www.instagram.com/reel/DXSktwDj69_/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--gold-text)] hover:text-[#c9a747] transition-colors"
            >
              Watch CES Boxing Reel on Instagram <ExternalLink size={12} />
            </a>
          </div>
        </div>
      </section>

      {/* ═══════════ RECENT HIGH-PERFORMERS ═══════════ */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-section-alt)] px-6 py-24 md:px-12 transition-colors duration-200 no-print">
        <div className="max-w-6xl mx-auto">
          <div className="mb-14 text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--gold-badge-border)] bg-[var(--gold-badge-bg)] px-3.5 py-1 text-xs font-semibold text-[var(--gold-text)]">
              <Sparkles size={13} /> Content Portfolio
            </div>
            <h2
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-5xl md:text-6xl font-normal uppercase tracking-wide text-[var(--text-primary)]"
            >
              Recent <span className="text-[#c9a747]">High-Performers</span>
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-muted)] mt-2">
              Examples of hooks, pacing, and native product integration.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {HIGH_PERFORMERS.map((video) => (
              <div
                key={video.id}
                style={{ boxShadow: 'var(--card-shadow)' }}
                className="flex flex-col overflow-hidden rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] hover:border-[#c9a747]/60 transition-all duration-200"
              >
                <div className="aspect-[4/5] relative bg-[#121212] overflow-hidden">
                  <iframe
                    src={`https://www.instagram.com/reel/${video.id}/embed`}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full border-0"
                    scrolling="no"
                    allowTransparency={true}
                    allowFullScreen={true}
                  />
                  <div className="absolute top-3 right-3 rounded-full bg-[#c9a747] text-[#010101] text-[11px] font-bold uppercase tracking-wide px-3 py-1 pointer-events-none z-10 shadow">
                    {video.badge}
                  </div>
                </div>

                {/* Context Card */}
                <div className="p-4 flex flex-1 flex-col justify-between border-t border-[var(--border-subtle)]">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[var(--gold-text)]">
                      {video.angle}
                    </div>
                    <p className="mt-1 text-xs text-[var(--text-muted)] leading-relaxed">
                      {video.note}
                    </p>
                  </div>
                  <a
                    href={`https://www.instagram.com/reel/${video.id}/`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 pt-2.5 border-t border-[var(--border-subtle)] inline-flex items-center justify-between text-xs font-semibold text-[var(--text-primary)] hover:text-[#c9a747] transition-colors"
                  >
                    <span>Open on Instagram</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ WHY BRANDS WIN + PROCESS ═══════════ */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-page)] px-6 py-24 md:px-12 transition-colors duration-200">
        <div className="mx-auto max-w-6xl space-y-20">
          <div>
            <div className="mb-12 text-center">
              <h2
                style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                className="font-display text-5xl md:text-6xl font-normal uppercase tracking-wide text-[var(--text-primary)]"
              >
                Why Brands <span className="text-[#c9a747]">Win</span>
              </h2>
              <p className="text-sm sm:text-base text-[var(--text-muted)] mt-2">
                Beyond vanity metrics. Real authority and conversion-focused creative.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  icon: <ShieldCheck className="h-5 w-5" />,
                  title: 'High-Trust Authority',
                  desc: '6+ years of real boxing coaching experience gives strong credibility to product recommendations and demos.',
                },
                {
                  icon: <Users className="h-5 w-5" />,
                  title: 'Hyper-Engaged Buyers',
                  desc: 'A dedicated following of fighters, athletes, and fitness enthusiasts who invest in gear, recovery, and training.',
                },
                {
                  icon: <Video className="h-5 w-5" />,
                  title: 'Studio-Grade Production',
                  desc: 'Crisp audio, clean lighting, real boxing gym settings, and dynamic editing engineered to stop the scroll.',
                },
              ].map((item, i) => (
                <div
                  key={i}
                  style={{ boxShadow: 'var(--card-shadow)' }}
                  className="rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] p-7 hover:border-[#c9a747]/50 transition-colors"
                >
                  <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--gold-badge-border)] bg-[var(--bg-subtle)] text-[var(--gold-text)]">
                    {item.icon}
                  </div>
                  <h3
                    style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                    className="font-display text-2xl font-normal uppercase tracking-wide mb-2 text-[var(--text-primary)]"
                  >
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-16 border-t border-[var(--border-subtle)]">
            <div className="mb-12 text-center">
              <h2
                style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                className="font-display text-5xl md:text-6xl font-normal uppercase tracking-wide text-[var(--text-primary)]"
              >
                How We <span className="text-[#c9a747]">Work</span>
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  step: '01',
                  title: 'Strategy & Concept',
                  desc: 'We align on your campaign goals, target audience, hooks, and USPs. I provide a brief or adapt yours to fit my audience.',
                },
                {
                  step: '02',
                  title: 'Production & Review',
                  desc: 'I script, shoot, and edit high-quality assets. You review the first draft, and we include one round of revisions if needed.',
                },
                {
                  step: '03',
                  title: 'Launch & Scale',
                  desc: 'Final deliverables are optimized for native platform performance. If whitelisting is included, ad access is granted to scale.',
                },
              ].map((process) => (
                <div
                  key={process.step}
                  style={{ boxShadow: 'var(--card-shadow)' }}
                  className="rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] p-7 hover:border-[#c9a747]/50 transition-colors"
                >
                  <div
                    style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                    className="font-display text-5xl font-normal text-[#c9a747]/40 mb-3"
                  >
                    {process.step}
                  </div>
                  <h3
                    style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                    className="font-display text-3xl font-normal uppercase tracking-wide text-[var(--text-primary)] mb-3"
                  >
                    {process.title}
                  </h3>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">{process.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ PARTNERSHIP FAQS ═══════════ */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-section-alt)] px-6 py-24 md:px-12 transition-colors duration-200">
        <div className="mx-auto max-w-3xl">
          <div className="mb-12 text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--gold-badge-border)] bg-[var(--gold-badge-bg)] px-4 py-1 text-xs font-semibold text-[var(--gold-text)]">
              Answers
            </div>
            <h2
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-5xl md:text-6xl font-normal uppercase tracking-wide text-[var(--text-primary)]"
            >
              Partnership <span className="text-[#c9a747]">FAQs</span>
            </h2>
          </div>

          <div className="space-y-3">
            {[
              {
                question: 'Do packages include usage rights?',
                answer:
                  'Yes, standard organic packages include 30-day organic usage. Paid media usage (30, 60, 90 days, or perpetual) is available as a clean add-on based on campaign scope.',
              },
              {
                question: 'What is the standard turnaround time?',
                answer:
                  'Typically 5-7 business days from product receipt and brief approval. Expedited 48-72 hour turnaround is available for rush launches and live events.',
              },
              {
                question: 'Do you offer revisions?',
                answer:
                  'Yes, one round of minor editing revisions is included in all standard packages to ensure messaging and brand guidelines are dialed in.',
              },
              {
                question: 'Can we run whitelisted ads?',
                answer:
                  'Yes. Spark Ads (TikTok) and Partnership Ads (Meta/Instagram) whitelisting access is available so your paid media team can scale winning creatives directly from Coach Josh’s handle.',
              },
            ].map((faq, i) => (
              <FAQItem key={i} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ FINAL CTA ═══════════ */}
      <section className="bg-[var(--bg-page)] px-6 py-24 text-center transition-colors duration-200">
        <div className="max-w-3xl mx-auto">
          <h2
            style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
            className="font-display text-5xl sm:text-6xl md:text-7xl font-normal uppercase tracking-wide text-[var(--text-primary)] mb-4"
          >
            Ready to <span className="text-[#c9a747]">Build?</span>
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-muted)] mb-8 max-w-lg mx-auto">
            Send your campaign brief directly or copy our partnerships email to share with your team.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 no-print">
            <a
              href="#inquire"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#c9a747] px-7 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wide text-[#010101] hover:bg-[#efd689] transition-colors"
            >
              Start Campaign Brief <ArrowUpRight size={15} />
            </a>
            <CopyEmailButton />
          </div>

          <p className="text-sm text-[var(--text-muted)] mt-6">
            Direct email:{' '}
            <a
              href="mailto:coachjoshofficial@playersclubllc.com"
              className="text-[var(--gold-text)] hover:text-[#c9a747] underline"
            >
              coachjoshofficial@playersclubllc.com
            </a>
          </p>
          <p className="text-xs text-[var(--text-muted)]/60 mt-10">
            *All paid partnerships adhere to FTC disclosure guidelines.
          </p>
        </div>
      </section>

      <Footer />
      </div>
    </main>
  );
}
