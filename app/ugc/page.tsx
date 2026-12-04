import React from 'react';
import { Metadata } from 'next';
import { Mail, Users, Video, ShieldCheck, Trophy, ArrowUpRight } from 'lucide-react';
import Navigation from '@/components/layout/navigation';
import Footer from '@/components/layout/footer';
import FAQItem from './faq-item';
import CountUpStat from './count-up-stat';

export const metadata: Metadata = {
  title: 'Partner with Coach Josh | UGC & Sponsorships',
  description:
    'Tap into 700K+ followers and 150M+ views with a highly engaged combat sports and fitness audience. Work with Coach Josh for authentic UGC, sponsorships, and paid media.',
  openGraph: {
    title: 'Partner with Coach Josh | UGC & Sponsorships',
    description: 'Authentic Reach. Hard-Hitting Results. Partner with Coach Josh.',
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
        'Authentic UGC content creation, sponsored posts, and brand partnerships for fitness, combat sports, and wellness brands.',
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

const StatsBar = () => (
  <div className="w-full overflow-hidden border-y border-[var(--border-subtle)] bg-[var(--bg-section-alt)] py-3.5 transition-colors duration-200">
    <div
      style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
      className="flex animate-marquee whitespace-nowrap font-display text-xl sm:text-2xl tracking-widest text-[var(--gold-text)] uppercase"
    >
      <span className="mx-5">700K+ FOLLOWERS</span> ·
      <span className="mx-5">150M+ TOTAL VIEWS</span> ·
      <span className="mx-5">6+ YEARS EXP.</span> ·
      <span className="mx-5">60.7K TIKTOK</span> ·
      <span className="mx-5">325K IG</span> ·
      <span className="mx-5">50K YOUTUBE</span> ·
      <span className="mx-5">3.4M TIKTOK LIKES</span> ·
      {/* Duplicate for infinite loop */}
      <span className="mx-5">700K+ FOLLOWERS</span> ·
      <span className="mx-5">150M+ TOTAL VIEWS</span> ·
      <span className="mx-5">6+ YEARS EXP.</span> ·
      <span className="mx-5">60.7K TIKTOK</span> ·
      <span className="mx-5">325K IG</span> ·
      <span className="mx-5">50K YOUTUBE</span> ·
      <span className="mx-5">3.4M TIKTOK LIKES</span>
    </div>
  </div>
);

const CtaButton = ({ className = '' }: { className?: string }) => (
  <a
    href="mailto:coachjoshofficial@playersclubllc.com?subject=Partnership%20Inquiry"
    className={`inline-flex items-center justify-center gap-2.5 rounded-full bg-[#c9a747] px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-[#010101] transition-colors hover:bg-[#efd689] ${className}`}
  >
    <Mail className="h-4 w-4" />
    Book a Collab Call
    <ArrowUpRight className="h-4 w-4" />
  </a>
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
      <Navigation />

      {/* Hero Section */}
      <section className="relative overflow-hidden px-6 pt-32 pb-20 md:px-12 flex flex-col items-center text-center mx-auto max-w-5xl">
        <div
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[420px] w-[520px] rounded-full opacity-15 blur-[130px]"
          style={{ background: 'radial-gradient(circle, #c9a747 0%, transparent 70%)' }}
        />

        <div className="relative z-10 flex flex-col items-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--gold-badge-border)] bg-[var(--gold-badge-bg)] px-4 py-1.5 text-xs font-semibold text-[var(--gold-text)]">
            <Trophy size={14} /> Brands &amp; Partnerships
          </div>

          <h1
            style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
            className="font-display text-6xl sm:text-7xl md:text-8xl font-normal uppercase leading-[0.88] tracking-wide text-[var(--text-primary)]"
          >
            Authentic Reach.
            <br />
            <span className="text-[#c9a747]">Hard-Hitting Results.</span>
          </h1>
          <div className="mt-4 h-1 w-16 rounded-full bg-[#c9a747]" />

          <p className="mt-6 text-base sm:text-lg text-[var(--text-muted)] max-w-2xl leading-relaxed mb-9">
            Partner with Coach Josh to put your brand in front of a highly engaged, action-taking combat sports and fitness audience.
          </p>

          <CtaButton />
        </div>
      </section>

      {/* Stats Bar */}
      <StatsBar />

      {/* The Digital Footprint */}
      <section className="py-24 px-6 md:px-12 max-w-6xl mx-auto">
        <div
          style={{ boxShadow: 'var(--card-shadow)' }}
          className="rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] p-8 md:p-14"
        >
          <div className="text-center mb-14">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--gold-badge-border)] bg-[var(--gold-badge-bg)] px-3.5 py-1 text-xs font-semibold text-[var(--gold-text)]">
              Media Kit Overview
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
                <CountUpStat end={700} suffix="K+" />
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
                <CountUpStat end={60.7} decimals={1} suffix="K Followers" />
              </div>
              <div className="text-xs text-[var(--text-muted)] mt-1">
                3.4M Likes · 5.6M Views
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
                <CountUpStat end={325} suffix="K Followers" />
              </div>
              <div className="text-xs text-[var(--text-muted)] mt-1">
                13.0M 90-Day Views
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
                <CountUpStat end={50} suffix="K Subs" />
              </div>
              <div className="text-xs text-[var(--text-muted)] mt-1">
                5.0M 90-Day Views
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Audience Demographics */}
      <section className="border-y border-[var(--border-subtle)] bg-[var(--bg-section-alt)] px-6 py-24 md:px-12 transition-colors duration-200">
        <div className="max-w-6xl mx-auto">
          <div className="mb-14 text-center">
            <h2
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-5xl md:text-6xl font-normal uppercase tracking-wide text-[var(--text-primary)]"
            >
              Audience <span className="text-[#c9a747]">Demographics</span>
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-muted)] mt-2">
              A highly targeted, purchasing-power demographic.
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
                  <CountUpStat end={84} suffix="%" />
                </div>
                <div className="text-base font-semibold uppercase tracking-wide text-[var(--text-primary)]">
                  Male
                </div>
              </div>
              <div className="w-full rounded-full bg-[var(--bg-subtle)] h-2.5 overflow-hidden mb-4">
                <div className="bg-[#c9a747] h-full rounded-full" style={{ width: '84%' }} />
              </div>
              <div className="flex justify-between text-xs font-medium text-[var(--text-muted)]">
                <span>Female: 14%</span>
                <span>Other: 2%</span>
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
                  <CountUpStat end={73} suffix="%" />
                </div>
                <div className="text-base font-semibold uppercase tracking-wide text-[var(--text-primary)]">
                  Ages 18-34
                </div>
              </div>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs font-medium text-[var(--text-muted)] mb-1">
                    <span>18-24</span>
                    <span>37%</span>
                  </div>
                  <div className="w-full rounded-full bg-[var(--bg-subtle)] h-2 overflow-hidden">
                    <div className="bg-[#c9a747] h-full rounded-full" style={{ width: '37%' }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-medium text-[var(--text-muted)] mb-1">
                    <span>25-34</span>
                    <span>36%</span>
                  </div>
                  <div className="w-full rounded-full bg-[var(--bg-subtle)] h-2 overflow-hidden">
                    <div className="bg-[#c9a747]/75 h-full rounded-full" style={{ width: '36%' }} />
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
                  <CountUpStat end={46} suffix="%" />
                </div>
                <div className="text-base font-semibold uppercase tracking-wide text-[var(--text-primary)]">
                  USA
                </div>
              </div>
              <ul className="space-y-3 text-sm text-[var(--text-secondary)]">
                <li className="flex justify-between items-center">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#c9a747]" />
                    United Kingdom
                  </div>
                  <span className="font-semibold text-[var(--gold-text)]">6%</span>
                </li>
                <li className="flex justify-between items-center">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#c9a747]/75" />
                    Canada
                  </div>
                  <span className="font-semibold text-[var(--gold-text)]">6%</span>
                </li>
                <li className="flex justify-between items-center">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-[#c9a747]/50" />
                    Australia
                  </div>
                  <span className="font-semibold text-[var(--gold-text)]">6%</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why Brands Choose Josh */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-page)] px-6 py-24 md:px-12 transition-colors duration-200">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <h2
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-5xl md:text-6xl font-normal uppercase tracking-wide text-[var(--text-primary)]"
            >
              Why Brands <span className="text-[#c9a747]">Win</span>
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-muted)] mt-2">
              Beyond vanity metrics. Real influence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: <ShieldCheck className="h-5 w-5" />,
                title: 'High-Trust Authority',
                desc: '6+ years of professional coaching experience gives strong credibility to product recommendations and reviews.',
              },
              {
                icon: <Users className="h-5 w-5" />,
                title: 'Hyper-Engaged Audience',
                desc: 'A dedicated following of fighters, athletes, and fitness enthusiasts who take action and buy what works.',
              },
              {
                icon: <Video className="h-5 w-5" />,
                title: 'High-Quality Production',
                desc: 'Crisp audio, clean lighting, and dynamic editing tailored to hooks that stop the scroll.',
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
                  className="font-display text-2xl font-normal uppercase tracking-wide mb-2.5 text-[var(--text-primary)]"
                >
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study: CES Boxing */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-section-alt)] px-6 py-24 md:px-12 transition-colors duration-200">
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

          <div className="flex-1 w-full max-w-sm lg:max-w-md flex justify-center">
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
          </div>
        </div>
      </section>

      {/* Portfolio Embeds */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-page)] px-6 py-24 md:px-12 transition-colors duration-200">
        <div className="max-w-6xl mx-auto">
          <div className="mb-14 text-center">
            <h2
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-5xl md:text-6xl font-normal uppercase tracking-wide text-[var(--text-primary)]"
            >
              Recent <span className="text-[#c9a747]">High-Performers</span>
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-muted)] mt-2">
              Examples of hooks, editing, and pacing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { id: 'DP-nRgKjdFb', badge: '1M+ Views' },
              { id: 'DTWXvZajTAu', badge: '1M+ Views' },
              { id: 'DSSpgJgDp38', badge: '1M+ Views' },
              { id: 'DVwW5wLDtca', badge: 'Product Review' },
            ].map((video) => (
              <div
                key={video.id}
                style={{ boxShadow: 'var(--card-shadow)' }}
                className="aspect-[4/5] rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] relative flex flex-col items-center justify-center group overflow-hidden hover:border-[#c9a747]/60 transition-all duration-200"
              >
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
            ))}
          </div>
        </div>
      </section>

      {/* Collaboration Process */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-section-alt)] px-6 py-24 md:px-12 transition-colors duration-200">
        <div className="max-w-6xl mx-auto">
          <div className="mb-14 text-center">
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
                desc: 'I script, shoot, and edit high-quality assets. You review the first draft, and we make one round of included revisions if needed.',
              },
              {
                step: '03',
                title: 'Launch & Scale',
                desc: 'Final deliverables are sent optimized for native platform performance. If whitelisting is included, access is granted to scale.',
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
      </section>

      {/* FAQs */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-page)] px-6 py-24 md:px-12 transition-colors duration-200">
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
                  'Yes, standard packages include 30-day organic usage. Paid media usage is negotiable based on the scope of the campaign.',
              },
              {
                question: 'What is the standard turnaround time?',
                answer: 'Typically 5-7 business days from product receipt and brief approval.',
              },
              {
                question: 'Do you offer revisions?',
                answer: 'One round of minor editing revisions is included in all standard packages.',
              },
              {
                question: 'Can we run whitelisted ads?',
                answer: 'Yes, whitelisting access (Spark Ads, Partnership Ads) is available as an add-on.',
              },
            ].map((faq, i) => (
              <FAQItem key={i} question={faq.question} answer={faq.answer} />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-[var(--bg-section-alt)] px-6 py-24 text-center transition-colors duration-200">
        <div className="max-w-3xl mx-auto">
          <h2
            style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
            className="font-display text-5xl sm:text-6xl md:text-7xl font-normal uppercase tracking-wide text-[var(--text-primary)] mb-8"
          >
            Ready to <span className="text-[#c9a747]">Build?</span>
          </h2>
          <CtaButton />
          <p className="text-sm text-[var(--text-muted)] mt-6">
            Or email directly at{' '}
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
    </main>
  );
}
