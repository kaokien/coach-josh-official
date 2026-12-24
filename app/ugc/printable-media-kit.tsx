import React from 'react';

/**
 * The two-page sponsor media kit. It is the source of public/coach-josh-media-kit.pdf,
 * which the UGC page offers as a download, and it is also what prints from /ugc.
 *
 * After changing this file, run `npm run media-kit` with the site running to rebuild the PDF.
 * Each page is a fixed 8.5 x 11in sheet, so check that new copy still fits.
 */

const BEBAS = { fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" };
const INK = '#0b0b0b';
const GOLD = '#c9a747';
const GOLD_ON_LIGHT = '#856716';
const SHEET: React.CSSProperties = {
  position: 'relative',
  width: '8.5in',
  height: '11in',
  overflow: 'hidden',
  breakInside: 'avoid',
};

const HEADLINE_STATS = [
  { value: '800K+', label: 'Combined followers' },
  { value: '150M+', label: 'Organic views' },
  { value: '90%', label: 'Male audience' },
  { value: '75%', label: 'Ages 18-44' },
];

const OTHER_PLATFORMS = [
  { name: 'TikTok', stat: '66.8K', unit: 'followers', detail: ['3.9M likes', '5.6M views'] },
  { name: 'YouTube', stat: '57K', unit: 'subscribers', detail: ['23.7M views', '1.9M in 28 days'] },
  { name: 'Facebook', stat: '21K', unit: 'followers', detail: [] },
];

const AGES = [
  { range: '18-24', share: 17 },
  { range: '25-34', share: 33 },
  { range: '35-44', share: 24 },
];

const COUNTRIES = [
  { name: 'United States', share: 31 },
  { name: 'India', share: 11 },
  { name: 'Brazil', share: 5 },
  { name: 'United Kingdom', share: 4 },
];

const PARTNERSHIP_PACKAGES = [
  {
    title: 'Paid Social UGC Ad Bundle',
    tag: 'Most popular for DTC',
    turnaround: '5-7 business days',
    bullets: [
      '3 to 5 edited vertical ad creatives (9:16)',
      'Multiple hook variations for A/B testing',
      'Authentic product demos and boxing gym B-roll',
      'Optional Spark Ads / Meta Partnership whitelisting',
    ],
  },
  {
    title: 'Sponsored Reels & TikToks',
    turnaround: '5-7 business days',
    bullets: [
      'Dedicated or integrated short-form video post',
      'Cross-posting to IG Reels, TikTok and YouTube Shorts',
      'Pinned comment, brand tag and story link callout',
      '30-day organic usage rights included',
    ],
  },
  {
    title: 'Live Event Coverage',
    turnaround: 'Same night / 24-48 hrs',
    bullets: [
      'On-site ringside shooting and real-time fight reactions',
      'Same-night or 24-hour social reel turnarounds',
      'Event promo build-up and post-fight breakdown clips',
      'Co-branded tagging and live story coverage',
    ],
  },
  {
    title: 'Brand Ambassador Retainer',
    turnaround: '3-12 month terms',
    bullets: [
      'Monthly cadence of organic posts and paid ad assets',
      'Recurring on-camera product visibility in gym videos',
      'Dedicated placement on Coach Josh’s Link-in-Bio',
      'Priority turnaround and category exclusivity option',
    ],
  },
];

const CASE_STATS = [
  { value: '944K+', label: 'Total campaign views' },
  { value: '516K+', label: 'July 24 event, in 4-5 hours' },
  { value: '428K+', label: 'Event 1 organic views' },
  { value: '160K+', label: 'Peak reel views' },
];

const PARTNERS = [
  { name: 'Lead Boxing Gear', role: 'Official equipment partner' },
  { name: 'CES Boxing', role: 'Fight-night content team' },
  { name: 'Coach Josh Boxing Gym', role: 'Private production facility, CT' },
];

const STEPS = [
  { title: 'Strategy & concept', desc: 'Align on campaign goals, audience, hooks and key product USPs.' },
  { title: 'Production & review', desc: 'Script, shoot and edit. You review the draft, with one revision round included.' },
  { title: 'Launch & scale', desc: 'Platform-native exports, plus optional whitelisting access to scale.' },
];

const FAQS = [
  {
    q: 'Do packages include usage rights?',
    a: 'Organic packages include 30-day organic usage. Paid usage (30/60/90 days or perpetual) is an add-on.',
  },
  {
    q: 'What is the standard turnaround?',
    a: '5-7 business days from product receipt and brief approval. Expedited 48-72 hour delivery is available.',
  },
  {
    q: 'Do you offer revisions?',
    a: 'Yes. One round of minor editing revisions is included in all standard packages.',
  },
  {
    q: 'Can we run whitelisted ads?',
    a: 'Yes. TikTok Spark Ads and Meta Partnership Ads access is available for your media team.',
  },
];

function Heading({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <h2 style={BEBAS} className={`uppercase leading-none tracking-wide ${className}`}>
      {children}
    </h2>
  );
}

function OverviewSheet() {
  return (
    <section style={{ ...SHEET, backgroundColor: INK, color: '#ffffff', breakAfter: 'page' }}>
      {/* The fade to black is part of the photo: some PDF viewers drop CSS gradients */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/media-kit-hero.jpg"
        alt="Coach Josh throwing a straight punch in his gym"
        style={{ position: 'absolute', top: 0, right: 0, width: '470px', height: '588px' }}
      />

      <div className="relative flex h-full flex-col px-12 pb-9 pt-10">
        <div style={BEBAS} className="text-[27px] uppercase leading-none tracking-wider">
          Coach Josh <span style={{ color: GOLD }}>Official</span>
        </div>
        <div className="mt-1.5 text-[12px] font-medium leading-none text-[#c9c5bc]">
          Sponsor media kit, December 2026
        </div>

        <h1 style={BEBAS} className="mt-10 text-[92px] uppercase leading-[0.86] tracking-wide">
          Authentic
          <br />
          reach.
          <br />
          <span style={{ color: GOLD }}>
            Hard-hitting
            <br />
            results.
          </span>
        </h1>
        <p className="mt-5 w-[372px] text-[14px] leading-normal text-[#dedad1]">
          Put your product in front of an action-taking combat sports and fitness audience, filmed in a real boxing gym
          in Hamden, CT by a coach with 6+ years of experience.
        </p>

        <div className="mt-auto grid grid-cols-4">
          {HEADLINE_STATS.map((s, i) => (
            <div key={s.label} className={i ? 'border-l border-[#3a3833] pl-6' : ''}>
              <div style={{ ...BEBAS, color: GOLD }} className="text-[54px] leading-none">
                {s.value}
              </div>
              <div className="mt-1 text-[12.5px] font-medium leading-tight text-[#dedad1]">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-7 flex gap-7">
          <div
            className="flex w-[318px] flex-col justify-between rounded-2xl px-6 py-5"
            style={{ backgroundColor: GOLD, color: INK }}
          >
            <Heading className="text-[25px]">Instagram</Heading>
            <div className="flex items-baseline gap-2 pt-1">
              <span style={BEBAS} className="text-[76px] leading-none">
                690K
              </span>
              <span className="text-[14px] font-semibold leading-none">followers</span>
            </div>
            <div className="text-[12.5px] font-semibold leading-snug">
              +507K followers and 65M+ views in 90 days
              <br />
              Top reels: 3.8M, 3.4M and 2.1M views
            </div>
          </div>
          <div className="flex flex-1 flex-col">
            {OTHER_PLATFORMS.map((p, i) => (
              <div
                key={p.name}
                className={`flex flex-1 items-center py-3 ${i ? 'border-t border-[#3a3833]' : ''}`}
              >
                <Heading className="w-[92px] text-[22px]">{p.name}</Heading>
                <div className="flex w-[142px] items-baseline gap-1.5">
                  <span style={{ ...BEBAS, color: GOLD }} className="text-[33px] leading-none">
                    {p.stat}
                  </span>
                  <span className="text-[12px] leading-none text-[#dedad1]">{p.unit}</span>
                </div>
                <div className="flex-1 text-right text-[12px] leading-snug text-[#c9c5bc]">
                  {p.detail.map((line) => (
                    <div key={line}>{line}</div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-7 grid grid-cols-3 gap-9 border-t border-[#3a3833] pt-5">
          <div>
            <Heading className="text-[22px]">Gender</Heading>
            <div className="mt-3 flex h-[34px] overflow-hidden rounded-md">
              <div style={{ width: '90%', backgroundColor: GOLD }} />
              <div className="flex-1 bg-[#4a463d]" />
            </div>
            <div className="mt-2 flex justify-between text-[12px] leading-none text-[#dedad1]">
              <span>90% male</span>
              <span>10% female / other</span>
            </div>
          </div>
          <div>
            <Heading className="text-[22px]">Age</Heading>
            <div className="mt-2.5 space-y-2">
              {AGES.map((a) => (
                <div key={a.range} className="flex items-center gap-2.5 text-[12px] leading-none text-[#dedad1]">
                  <span className="w-9">{a.range}</span>
                  <span className="flex-1">
                    <span
                      className="block h-[11px] rounded-sm"
                      style={{ width: `${(a.share / 33) * 100}%`, backgroundColor: GOLD }}
                    />
                  </span>
                  <span className="w-8 text-right font-semibold text-white">{a.share}%</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <Heading className="text-[22px]">Top countries</Heading>
            <div className="mt-2.5 space-y-[7px]">
              {COUNTRIES.map((c) => (
                <div key={c.name} className="flex justify-between text-[12px] leading-none text-[#dedad1]">
                  <span>{c.name}</span>
                  <span className="font-semibold text-white">{c.share}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <p className="mt-4 text-[10.5px] leading-none text-[#a39e92]">
          Audience, growth and reel figures: Instagram account report, Sep 11 to Dec 9, 2026. Follower counts: Dec 23,
          2026.
        </p>
      </div>
    </section>
  );
}

function PartnershipSheet() {
  return (
    <section style={{ ...SHEET, backgroundColor: '#ffffff', color: INK }} className="flex flex-col">
      <div className="px-12 pt-10">
        <Heading className="text-[42px]">Ways to partner</Heading>
        <div className="mt-4 grid grid-cols-2 gap-x-10 gap-y-4">
          {PARTNERSHIP_PACKAGES.map((pkg) => (
            <div key={pkg.title} className="border-t-2 pt-3" style={{ borderColor: INK }}>
              <div className="flex items-center justify-between gap-3">
                <h3 style={BEBAS} className="text-[23px] uppercase leading-none tracking-wide">
                  {pkg.title}
                </h3>
                {pkg.tag && (
                  <span
                    className="shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-[10.5px] font-bold leading-none"
                    style={{ backgroundColor: GOLD }}
                  >
                    {pkg.tag}
                  </span>
                )}
              </div>
              <ul className="mt-2 space-y-[3px] text-[12px] leading-snug text-[#2c2a26]">
                {pkg.bullets.map((b) => (
                  <li key={b} className="flex gap-2">
                    <span className="mt-[6px] h-[5px] w-[5px] shrink-0 rounded-full" style={{ backgroundColor: GOLD }} />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-2 text-[12px] leading-none text-[#5d594f]">
                {pkg.turnaround.includes('month') ? 'Commitment' : 'Turnaround'}:{' '}
                <span className="font-semibold" style={{ color: INK }}>
                  {pkg.turnaround}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 px-12 py-5 text-white" style={{ backgroundColor: INK }}>
        <div className="flex items-center justify-between gap-6">
          <div>
            <Heading className="text-[32px]">
              CES Boxing <span style={{ color: GOLD }}>fight nights</span>
            </Heading>
            <p className="mt-2 text-[12.5px] leading-snug text-[#dedad1]">
              Official content team across multiple live events, with real-time ringside reels and fight
              breakdowns.
            </p>
          </div>
          <a
            href="https://www.instagram.com/reel/DXSktwDj69_/"
            className="shrink-0 rounded-full border px-4 py-2 text-[12px] font-semibold leading-none"
            style={{ borderColor: GOLD, color: GOLD }}
          >
            Watch a CES reel
          </a>
        </div>
        <div className="mt-4 grid grid-cols-4">
          {CASE_STATS.map((s, i) => (
            <div key={s.label} className={i ? 'border-l border-[#3a3833] pl-5' : ''}>
              <div style={{ ...BEBAS, color: GOLD }} className="text-[42px] leading-none">
                {s.value}
              </div>
              <div className="mt-1 text-[11.5px] leading-tight text-[#dedad1]">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between px-12 py-6">
        <div className="grid grid-cols-3 gap-8">
          {PARTNERS.map((p) => (
            <div key={p.name}>
              <div style={BEBAS} className="text-[21px] uppercase leading-none tracking-wide">
                {p.name}
              </div>
              <div className="mt-1 text-[12px] leading-tight text-[#5d594f]">{p.role}</div>
            </div>
          ))}
        </div>
        <p className="text-[12px] leading-snug text-[#2c2a26]">
          <span className="font-bold">Best fit for:</span> combat sports gear, supplements, athletic apparel, recovery and
          wearables, men’s grooming, and fitness apps.
        </p>

        <div className="grid grid-cols-[236px_1fr] gap-10 border-t border-[#d9d5ca] pt-5">
          <div>
            <Heading className="text-[25px]">How it works</Heading>
            <ol className="mt-3 space-y-2">
              {STEPS.map((s, i) => (
                <li key={s.title} className="flex gap-3">
                  <span style={{ ...BEBAS, color: GOLD_ON_LIGHT }} className="w-4 text-[25px] leading-[0.9]">
                    {i + 1}
                  </span>
                  <div>
                    <div className="text-[12.5px] font-bold leading-tight">{s.title}</div>
                    <p className="mt-0.5 text-[11.5px] leading-snug text-[#4a463d]">{s.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <Heading className="text-[25px]">Common questions</Heading>
            <div className="mt-3 grid grid-cols-2 gap-x-7 gap-y-3.5">
              {FAQS.map((f) => (
                <div key={f.q}>
                  <div className="text-[12.5px] font-bold leading-tight">{f.q}</div>
                  <p className="mt-0.5 text-[11.5px] leading-snug text-[#4a463d]">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between px-12 py-5" style={{ backgroundColor: GOLD, color: INK }}>
        <div>
          <Heading className="text-[42px]">Ready to partner?</Heading>
          <p className="mt-1 text-[11px] leading-none">All paid partnerships adhere to FTC disclosure guidelines.</p>
        </div>
        <div className="space-y-2 text-right text-[13px] leading-none">
          <a
            href="mailto:coachjoshofficial@playersclubllc.com?subject=Partnership%20Inquiry"
            className="block text-[15px] font-bold"
          >
            coachjoshofficial@playersclubllc.com
          </a>
          <a href="https://calendly.com/coachjoshofficial-playersclubllc" className="block font-medium">
            calendly.com/coachjoshofficial-playersclubllc
          </a>
          <div className="font-medium">
            <a href="https://www.instagram.com/coachjoshofficial">@coachjoshofficial</a>
            {' · '}
            <a href="https://www.coachjoshofficial.com/ugc">coachjoshofficial.com/ugc</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function PrintableMediaKit() {
  return (
    <div
      className="hidden print:block media-kit-print"
      style={{
        fontFamily: "var(--font-barlow), 'Barlow', sans-serif",
        WebkitPrintColorAdjust: 'exact',
        printColorAdjust: 'exact',
      }}
    >
      <OverviewSheet />
      <PartnershipSheet />
    </div>
  );
}
