import React from 'react';

const PARTNERSHIP_PACKAGES = [
  {
    title: 'Paid Social UGC Ad Bundle',
    tag: 'Most Popular for DTC',
    turnaround: '5-7 business days',
    bullets: [
      '3 to 5 edited vertical ad creatives (9:16)',
      'Multiple scroll-stopping hook variations for A/B testing',
      'Authentic product demos & boxing gym B-roll',
      'Optional Spark Ads / Meta Partnership whitelisting',
    ],
  },
  {
    title: 'Sponsored Reels & TikToks',
    tag: 'Organic Reach',
    turnaround: '5-7 business days',
    bullets: [
      'Dedicated or integrated short-form video post',
      'Cross-posting options (IG Reels, TikTok, YouTube Shorts)',
      'Pinned comment, brand tag & story link callout',
      '30-day organic usage rights included',
    ],
  },
  {
    title: 'Live Event Coverage',
    tag: '944K+ Proven Case Study',
    turnaround: 'Same-night / 24-48 hrs',
    bullets: [
      'On-site ringside shooting & real-time fight reactions',
      'Same-night / 24-hour rapid social reel turnarounds',
      'Event promo build-up & post-fight breakdown clips',
      'Co-branded tagging & live story coverage',
    ],
  },
  {
    title: 'Brand Ambassador Retainer',
    tag: 'Long-Term Partnership',
    turnaround: '3-12 month terms',
    bullets: [
      'Monthly cadence of organic posts + paid ad assets',
      'Recurring on-camera product visibility in gym videos',
      'Dedicated placement on Coach Josh’s Link-in-Bio',
      'Priority turnaround & category exclusivity option',
    ],
  },
];

const FAQS = [
  {
    q: 'Do packages include usage rights?',
    a: 'Standard organic packages include 30-day organic usage. Paid media usage (30/60/90 days or perpetual) is available as a clean add-on.',
  },
  {
    q: 'What is the standard turnaround time?',
    a: 'Typically 5-7 business days from product receipt and brief approval. Expedited 48-72 hour delivery available for launches.',
  },
  {
    q: 'Do you offer revisions?',
    a: 'Yes. One round of minor editing revisions is included in all standard packages to ensure messaging and brand guidelines align.',
  },
  {
    q: 'Can we run whitelisted ads?',
    a: 'Yes. TikTok Spark Ads and Meta Partnership Ads whitelisting access is available so your media team can scale winning creatives.',
  },
];

export default function PrintableMediaKit() {
  return (
    <div
      className="hidden print:block media-kit-print bg-white text-[#0F172A]"
      style={{
        fontFamily: "var(--font-barlow), 'Barlow', sans-serif",
        WebkitPrintColorAdjust: 'exact',
        printColorAdjust: 'exact',
      }}
    >
      {/* ═══════════════════════════════════════════════
          PAGE 1: OVERVIEW, STATS, DEMOGRAPHICS & BRAND PROOF
         ═══════════════════════════════════════════════ */}
      <div className="space-y-3.5">
        {/* Top Masthead Bar */}
        <div
          className="break-inside-avoid flex items-center justify-between rounded-xl px-6 py-3 text-white"
          style={{ backgroundColor: '#090909' }}
        >
          <div>
            <div
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="text-3xl tracking-wider uppercase leading-none text-white"
            >
              Coach Josh <span style={{ color: '#c9a747' }}>Official</span>
            </div>
            <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70 mt-1">
              Official Sponsor Media Kit · UGC &amp; Brand Partnerships
            </div>
          </div>
          <div className="text-right text-[11px] leading-snug">
            <div className="font-bold" style={{ color: '#c9a747' }}>
              coachjoshofficial@playersclubllc.com
            </div>
            <div className="text-white/80">@coachjoshofficial · coachjoshofficial.com/ugc</div>
          </div>
        </div>

        {/* Hero Row */}
        <div className="break-inside-avoid flex items-stretch gap-5">
          <div className="flex-1 flex flex-col justify-between">
            <div>
              <h1
                style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                className="text-5xl uppercase leading-[0.9] tracking-wide text-[#0F172A]"
              >
                Authentic Reach.{' '}
                <span style={{ color: '#9a7b24' }}>Hard-Hitting Results.</span>
              </h1>
              <div
                className="mt-2.5 h-1 w-14 rounded-full"
                style={{ backgroundColor: '#c9a747' }}
              />
              <p className="mt-3 text-xs leading-relaxed text-[#334155]">
                Partner with Coach Josh to put your product in front of an action-taking combat sports and fitness audience. With 6+ years of real boxing coaching experience, a dedicated gym production facility in Hamden, CT, and 150M+ organic views, every deliverable is built for trust, retention, and conversion.
              </p>
            </div>

            {/* 4 Key Headline Metrics */}
            <div className="grid grid-cols-4 gap-2.5 mt-4">
              {[
                { value: '800K+', label: 'Combined Followers' },
                { value: '150M+', label: 'Organic Views' },
                { value: '90%', label: 'Male Audience' },
                { value: '75%', label: 'Ages 18-44' },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-lg border border-[#E2E8F0] px-3 py-2.5 text-center"
                  style={{ backgroundColor: '#F8FAFC' }}
                >
                  <div
                    style={{
                      fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif",
                      color: '#9a7b24',
                    }}
                    className="text-2xl leading-none tracking-wide"
                  >
                    {s.value}
                  </div>
                  <div className="text-[9px] font-semibold uppercase tracking-wider text-[#475569] mt-1">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Crisp Portrait Photo (Standard img for guaranteed PDF render) */}
          <div className="relative w-[155px] shrink-0 overflow-hidden rounded-xl border border-[#CBD5E1]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/coach-josh-hero.webp"
              alt="Coach Josh"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: '50% 40%',
              }}
            />
          </div>
        </div>

        {/* Digital Footprint & Platform Breakdown */}
        <div className="break-inside-avoid rounded-xl border border-[#CBD5E1] p-4">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2 mb-3">
            <h2
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="text-2xl uppercase tracking-wide text-[#0F172A]"
            >
              The Digital <span style={{ color: '#9a7b24' }}>Footprint</span>
            </h2>
            <span className="text-[10px] font-medium text-[#64748B]">
              4M+ Total Engagements · +21K on Facebook · Live analytics on request
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {[
              {
                code: 'IG',
                name: 'Instagram',
                stat: '690K Followers',
                sub: '65M+ 90-Day Views',
                highlight: true,
              },
              {
                code: 'TT',
                name: 'TikTok',
                stat: '66.8K Followers',
                sub: '3.9M Likes · 5.6M Views',
                highlight: false,
              },
              {
                code: 'YT',
                name: 'YouTube',
                stat: '57K Subscribers',
                sub: '23.7M Views · 1.9M in 28 Days',
                highlight: false,
              },
            ].map((p) => (
              <div
                key={p.code}
                className="rounded-lg border p-3 text-center"
                style={{
                  borderColor: p.highlight ? '#c9a747' : '#E2E8F0',
                  backgroundColor: '#F8FAFC',
                }}
              >
                <div className="text-[10px] font-bold uppercase tracking-widest text-[#64748B]">
                  {p.name}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif",
                    color: '#0F172A',
                  }}
                  className="text-2xl tracking-wide mt-0.5"
                >
                  {p.stat}
                </div>
                <div className="text-[10px] font-semibold" style={{ color: '#9a7b24' }}>
                  {p.sub}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Audience Demographics */}
        <div className="break-inside-avoid grid grid-cols-3 gap-3">
          {/* Gender */}
          <div className="rounded-xl border border-[#CBD5E1] p-4">
            <div className="text-[10px] font-bold uppercase tracking-widest text-[#64748B]">
              Gender Split
            </div>
            <div className="flex items-baseline gap-2 mt-1">
              <span
                style={{
                  fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif",
                  color: '#9a7b24',
                }}
                className="text-4xl leading-none"
              >
                90%
              </span>
              <span className="text-xs font-bold uppercase text-[#0F172A]">Male</span>
            </div>
            <div className="w-full h-2 rounded-full bg-[#E2E8F0] overflow-hidden my-2.5">
              <div
                className="h-full rounded-full"
                style={{ width: '90%', backgroundColor: '#c9a747' }}
              />
            </div>
            <div className="flex justify-between text-[10px] text-[#475569] font-medium">
              <span>Female / Other: 10%</span>
              <span>Instagram, Dec 2026</span>
            </div>
          </div>

          {/* Age Range */}
          <div className="rounded-xl border border-[#CBD5E1] p-4">
            <div className="text-[10px] font-bold uppercase tracking-widest text-[#64748B]">
              Core Buying Age
            </div>
            <div className="flex items-baseline gap-2 mt-1">
              <span
                style={{
                  fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif",
                  color: '#9a7b24',
                }}
                className="text-4xl leading-none"
              >
                75%
              </span>
              <span className="text-xs font-bold uppercase text-[#0F172A]">Ages 18-44</span>
            </div>
            <div className="space-y-1.5 mt-2">
              <div>
                <div className="flex justify-between text-[10px] text-[#475569] font-medium">
                  <span>18-24</span>
                  <span>17%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-[#E2E8F0] overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: '17%', backgroundColor: '#c9a747' }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[10px] text-[#475569] font-medium">
                  <span>25-34</span>
                  <span>33%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-[#E2E8F0] overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: '33%', backgroundColor: '#b39032' }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[10px] text-[#475569] font-medium">
                  <span>35-44</span>
                  <span>24%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-[#E2E8F0] overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: '24%', backgroundColor: '#d9c07a' }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Top Regions */}
          <div className="rounded-xl border border-[#CBD5E1] p-4">
            <div className="text-[10px] font-bold uppercase tracking-widest text-[#64748B]">
              Top Regions
            </div>
            <div className="flex items-baseline gap-2 mt-1">
              <span
                style={{
                  fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif",
                  color: '#9a7b24',
                }}
                className="text-4xl leading-none"
              >
                31%
              </span>
              <span className="text-xs font-bold uppercase text-[#0F172A]">United States</span>
            </div>
            <div className="space-y-1 mt-2 text-[10px] text-[#334155]">
              <div className="flex justify-between">
                <span>India</span>
                <span className="font-bold">11%</span>
              </div>
              <div className="flex justify-between">
                <span>Brazil</span>
                <span className="font-bold">5%</span>
              </div>
              <div className="flex justify-between">
                <span>United Kingdom</span>
                <span className="font-bold">4%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Trusted Partners + Best-Fit Categories */}
        <div className="break-inside-avoid rounded-xl border border-[#CBD5E1] p-4 space-y-3">
          <div className="grid grid-cols-3 gap-3">
            {[
              {
                name: 'Lead Boxing Gear',
                role: 'Official Equipment Partner',
                desc: 'Featured across daily gym videos, tutorials, and Link-in-Bio.',
              },
              {
                name: 'CES Boxing',
                role: 'Fight-Night Content Team',
                desc: '944K+ total organic campaign views across live boxing events.',
              },
              {
                name: 'Coach Josh Boxing Gym',
                role: 'Private Production Facility (CT)',
                desc: 'Full boxing ring, heavy bags & athletes for authentic shoots.',
              },
            ].map((p) => (
              <div key={p.name} className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-3">
                <div
                  style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                  className="text-lg uppercase tracking-wide text-[#0F172A] leading-tight"
                >
                  {p.name}
                </div>
                <div className="text-[10px] font-bold" style={{ color: '#9a7b24' }}>
                  {p.role}
                </div>
                <p className="text-[10px] text-[#475569] mt-1 leading-snug">{p.desc}</p>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-[#E2E8F0] flex flex-wrap items-center gap-1.5 text-[10px]">
            <span className="font-bold uppercase tracking-wider text-[#0F172A] mr-1">
              Ideal Categories:
            </span>
            {[
              'Combat Sports & Gear',
              'Supplements & Hydration',
              'Athletic Apparel & Footwear',
              'Recovery & Wearables',
              'Men’s Grooming',
              'Fitness Apps',
            ].map((cat) => (
              <span
                key={cat}
                className="rounded-full border border-[#CBD5E1] bg-white px-2.5 py-0.5 font-medium text-[#334155]"
              >
                {cat}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════
          PAGE 2: DELIVERABLES, CASE STUDY, PROCESS & FAQS
         ═══════════════════════════════════════════════ */}
      <div className="space-y-3.5" style={{ pageBreakBefore: 'always', breakBefore: 'page' }}>
        {/* Ways to Partner */}
        <div className="break-inside-avoid">
          <div className="flex items-baseline justify-between mb-2">
            <h2
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="text-3xl uppercase tracking-wide text-[#0F172A]"
            >
              Ways to <span style={{ color: '#9a7b24' }}>Partner</span>
            </h2>
            <span className="text-[10px] font-semibold text-[#64748B]">
              Custom bundles &amp; whitelisting available upon brief review
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            {PARTNERSHIP_PACKAGES.map((pkg) => (
              <div
                key={pkg.title}
                className="rounded-xl border px-4 py-3 flex flex-col justify-between"
                style={{
                  borderColor: pkg.tag.includes('Popular') ? '#c9a747' : '#CBD5E1',
                  backgroundColor: '#FFFFFF',
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h3
                      style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                      className="text-lg leading-tight uppercase tracking-wide text-[#0F172A]"
                    >
                      {pkg.title}
                    </h3>
                    <span
                      className="shrink-0 whitespace-nowrap rounded-full px-2 py-0.5 text-[9px] font-bold uppercase"
                      style={{
                        backgroundColor: pkg.tag.includes('Popular') ? '#c9a747' : '#F1F5F9',
                        color: pkg.tag.includes('Popular') ? '#010101' : '#475569',
                      }}
                    >
                      {pkg.tag}
                    </span>
                  </div>
                  <ul className="mt-1.5 space-y-1 text-[10.5px] leading-snug text-[#334155]">
                    {pkg.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-1.5">
                        <span style={{ color: '#9a7b24' }} className="font-bold">
                          ✓
                        </span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-2 pt-1.5 border-t border-[#E2E8F0] text-[10px] font-semibold text-[#64748B]">
                  Turnaround: <span className="text-[#0F172A]">{pkg.turnaround}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Case Study: CES Boxing */}
        <div
          className="break-inside-avoid rounded-xl border border-[#c9a747] px-4 py-3"
          style={{ backgroundColor: '#F8FAFC' }}
        >
          <div className="flex items-center justify-between mb-1.5">
            <h2
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="text-2xl leading-tight uppercase tracking-wide text-[#0F172A]"
            >
              Featured Case Study: <span style={{ color: '#9a7b24' }}>CES Boxing Campaign</span>
            </h2>
            <span className="text-[10px] font-bold uppercase" style={{ color: '#9a7b24' }}>
              Live Fight-Night Coverage
            </span>
          </div>
          <p className="text-[11px] text-[#334155] leading-snug mb-2.5">
            Partnered with CES Boxing as their official fight night content team across multiple live events (including their July 24th fight night). Driven by Coach Josh&apos;s brand authority, real-time ringside reels, and fight breakdowns, we generated 516K+ views in a single 4-5 hour event window, pushing total campaign reach over 944K+ views.
          </p>
          <div className="grid grid-cols-4 gap-2.5">
            {[
              { value: '944K+', label: 'Total Campaign Views' },
              { value: '516K+', label: 'Jul 24 Event (4-5 Hrs)' },
              { value: '428K+', label: 'Event 1 Organic Views' },
              { value: '160K+', label: 'Peak Reel Views' },
            ].map((m) => (
              <div
                key={m.label}
                className="rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-center"
              >
                <div
                  style={{
                    fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif",
                    color: '#9a7b24',
                  }}
                  className="text-2xl leading-none"
                >
                  {m.value}
                </div>
                <div className="text-[9px] font-semibold uppercase tracking-wider text-[#475569] mt-1">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* How We Work */}
        <div className="break-inside-avoid grid grid-cols-3 gap-3">
          {[
            {
              step: '01',
              title: 'Strategy & Concept',
              desc: 'Align on campaign goals, target audience, scroll-stopping hooks, and key product USPs.',
            },
            {
              step: '02',
              title: 'Production & Review',
              desc: 'Script, shoot, and edit studio-grade assets. Review draft with one included revision round.',
            },
            {
              step: '03',
              title: 'Launch & Scale',
              desc: 'Deliver platform-native exports and optional Spark / Partnership whitelisting access to scale.',
            },
          ].map((s) => (
            <div key={s.step} className="rounded-xl border border-[#CBD5E1] px-3.5 py-3">
              <div className="flex items-baseline gap-2">
                <div
                  style={{
                    fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif",
                    color: '#c9a747',
                  }}
                  className="text-2xl leading-none"
                >
                  {s.step}
                </div>
                <div
                  style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                  className="text-lg leading-tight uppercase tracking-wide text-[#0F172A]"
                >
                  {s.title}
                </div>
              </div>
              <p className="text-[10px] text-[#475569] mt-1 leading-snug">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Partnership FAQs */}
        <div className="break-inside-avoid rounded-xl border border-[#CBD5E1] px-4 py-3">
          <h2
            style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
            className="text-2xl leading-tight uppercase tracking-wide text-[#0F172A] mb-1.5"
          >
            Partnership <span style={{ color: '#9a7b24' }}>FAQs</span>
          </h2>
          <div className="grid grid-cols-2 gap-x-5 gap-y-2.5">
            {FAQS.map((f) => (
              <div key={f.q}>
                <div className="text-[11px] font-bold text-[#0F172A]">{f.q}</div>
                <p className="text-[10px] text-[#475569] leading-snug mt-0.5">{f.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Contact Bar */}
        <div
          className="break-inside-avoid rounded-xl px-6 py-3 text-white flex items-center justify-between"
          style={{ backgroundColor: '#090909' }}
        >
          <div>
            <div
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="text-2xl uppercase tracking-wide leading-none"
            >
              Ready to <span style={{ color: '#c9a747' }}>Partner?</span>
            </div>
            <div className="text-[10px] text-white/70 mt-1">
              *All paid partnerships adhere to FTC disclosure guidelines.
            </div>
          </div>
          <div className="text-right text-[11px] leading-snug">
            <div className="font-bold" style={{ color: '#c9a747' }}>
              coachjoshofficial@playersclubllc.com
            </div>
            <div className="text-white/80">
              calendly.com/coachjoshofficial-playersclubllc
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
