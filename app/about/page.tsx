import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  ChevronLeft,
  Target,
  Globe,
  Trophy,
  Quote,
  Instagram,
  Youtube,
  ArrowUpRight,
  Check,
} from 'lucide-react';
import Navigation from '@/components/layout/navigation';
import Footer from '@/components/layout/footer';

export const metadata: Metadata = {
  title: 'About Coach Josh | Coach Josh Official',
  description:
    'Meet Coach Josh, professional boxing coach and creator with 700K+ followers and 150M+ views. Learn about his training philosophy, background, and approach to building fighters from the ground up.',
  openGraph: {
    title: 'About Coach Josh | Boxing Coach & Creator',
    description:
      'Professional boxing coach with 700K+ followers and 150M+ views. Mechanics over muscle. Fundamentals-first training.',
    images: ['/og-image.jpg'],
  },
};

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.53a8.27 8.27 0 0 0 4.76 1.5v-3.4a4.85 4.85 0 0 1-1-.06z" />
  </svg>
);

export default function AboutPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    mainEntity: {
      '@type': 'Person',
      '@id': 'https://www.coachjoshofficial.com/#coach',
    },
    name: 'About Coach Josh',
    url: 'https://www.coachjoshofficial.com/about',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main
        id="main-content"
        style={{ fontFamily: "var(--font-barlow), 'Barlow', sans-serif" }}
        className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)] transition-colors duration-200 selection:bg-[#c9a747] selection:text-[#010101]"
      >
        <Navigation />

        {/* ═══════════ HERO BANNER ═══════════ */}
        <section className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-page)] pt-28 pb-16 px-6 md:px-12">
          <div
            className="pointer-events-none absolute -top-24 right-0 h-[450px] w-[450px] rounded-full opacity-15 blur-[130px]"
            style={{ background: 'radial-gradient(circle, #c9a747 0%, transparent 70%)' }}
          />

          <div className="relative z-10 max-w-6xl mx-auto">
            <div className="mb-8">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] hover:text-[var(--gold-text)] transition-colors"
              >
                <ChevronLeft size={15} />
                Back to Home
              </Link>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-center gap-12 lg:gap-16">
              {/* Left: Text */}
              <div className="flex-1">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--gold-badge-border)] bg-[var(--gold-badge-bg)] px-4 py-1.5 text-xs font-semibold text-[var(--gold-text)]">
                  <Trophy size={14} /> The Coach
                </div>

                <h1
                  style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                  className="font-display text-6xl sm:text-7xl lg:text-8xl font-normal uppercase leading-[0.88] tracking-wide text-[var(--text-primary)]"
                >
                  Meet
                  <br />
                  <span className="text-[#c9a747]">Coach Josh</span>
                </h1>
                <div className="mt-4 h-1 w-16 rounded-full bg-[#c9a747]" />

                <p className="mt-6 text-base sm:text-lg text-[var(--text-muted)] max-w-lg leading-relaxed">
                  Professional boxing coach and creator with 700K+ followers and 150M+ views teaching the science of striking.
                </p>
              </div>

              {/* Right: Portrait Image Frame */}
              <div className="relative w-full lg:w-[380px] xl:w-[420px] shrink-0">
                <div className="relative overflow-hidden rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] h-[340px] sm:h-[400px] lg:h-auto lg:[aspect-ratio:3/4] shadow-[0_20px_50px_rgba(0,0,0,0.28)]">
                  <Image
                    src="/coach-josh-hero.webp"
                    alt="Coach Josh, Professional Boxing Coach"
                    fill
                    sizes="(max-width: 1024px) 100vw, 420px"
                    quality={90}
                    className="object-cover object-[50%_42%]"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#010101]/75 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/15 px-3 py-1 text-xs font-semibold text-[#f5f5f5]">
                      Hamden, CT
                    </span>
                    <span className="rounded-full bg-[#c9a747] px-3 py-1 text-xs font-bold uppercase text-[#010101]">
                      Est. 2020
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════ STATS BAR ═══════════ */}
        <div className="border-b border-[var(--border-subtle)] bg-[var(--bg-section-alt)]">
          <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 divide-x divide-[var(--border-subtle)]">
            {[
              { value: '700K+', label: 'Followers' },
              { value: '150M+', label: 'Total Views' },
              { value: '6+', label: 'Years Coaching' },
              { value: '60+', label: 'Video Lessons' },
            ].map((stat) => (
              <div key={stat.label} className="px-6 py-8 text-center">
                <p
                  style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                  className="font-display text-4xl md:text-5xl font-normal tracking-wide text-[var(--gold-text)]"
                >
                  {stat.value}
                </p>
                <p className="text-xs font-medium uppercase tracking-wider text-[var(--text-muted)] mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ═══════════ STORY + PHILOSOPHY ═══════════ */}
        <section className="max-w-6xl mx-auto px-6 md:px-12 py-20 md:py-24">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left: The Story */}
            <div className="lg:col-span-7 flex flex-col gap-8">
              <div
                style={{ boxShadow: 'var(--card-shadow)' }}
                className="relative rounded-2xl border border-[var(--gold-badge-border)] border-l-4 border-l-[#c9a747] bg-[var(--bg-card)] p-7"
              >
                <Quote className="absolute top-4 right-5 h-7 w-7 text-[#c9a747]/25" />
                <p
                  style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                  className="font-display text-2xl md:text-3xl font-normal uppercase tracking-wide text-[var(--text-primary)] leading-snug relative z-10"
                >
                  &ldquo;You need someone in your corner who has been where you are and knows the path forward.&rdquo;
                </p>
              </div>

              <div className="space-y-5 text-base text-[var(--text-muted)] leading-relaxed">
                <p>
                  <span className="font-semibold text-[var(--text-primary)]">
                    Boxing isn&apos;t just a sport.
                  </span>{' '}
                  It&apos;s a way of life.
                </p>
                <p>
                  I&apos;ve traveled, exposed myself to different styles, and learned from coaches with{' '}
                  <span className="font-semibold text-[var(--gold-text)]">
                    World Championship experience
                  </span>
                  . I have over six years of training in elite gyms, taking in everything I could.
                </p>
                <p>
                  I&apos;ve seen what works for pressure fighters and what works for technicians. My experience comes from the shared knowledge of many people who pushed me to apply what I know in the ring.
                </p>
                <p className="font-medium text-[var(--text-primary)]">
                  The habits, focus, and confidence you develop here show up in your work, your relationships, and the way you face challenges outside the gym.
                </p>
              </div>
            </div>

            {/* Right: Philosophy cards */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              <div
                style={{ boxShadow: 'var(--card-shadow)' }}
                className="rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] p-7 hover:border-[#c9a747]/50 transition-colors"
              >
                <div className="mb-4 inline-flex items-center justify-center h-11 w-11 rounded-xl border border-[var(--gold-badge-border)] bg-[var(--bg-subtle)] text-[var(--gold-text)]">
                  <Target size={20} />
                </div>
                <h3
                  style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                  className="font-display text-2xl font-normal uppercase tracking-wide text-[var(--text-primary)] mb-2"
                >
                  My Philosophy
                </h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                  Mechanics over muscle. We build from the ground up: stance, balance, timing, then power. The fundamentals aren&apos;t boring. They&apos;re everything.
                </p>
              </div>

              <div
                style={{ boxShadow: 'var(--card-shadow)' }}
                className="rounded-2xl border border-[var(--gold-badge-border)] bg-[var(--bg-card)] p-7 hover:border-[#c9a747] transition-colors"
              >
                <div className="mb-4 inline-flex items-center justify-center h-11 w-11 rounded-xl bg-[#c9a747] text-[#010101]">
                  <Globe size={20} />
                </div>
                <h3
                  style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                  className="font-display text-2xl font-normal uppercase tracking-wide text-[var(--text-primary)] mb-2"
                >
                  The Ambition
                </h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                  To create the most technical, supportive boxing community on the planet. Real feedback, real growth, no ego.
                </p>
              </div>

              <div
                style={{ boxShadow: 'var(--card-shadow)' }}
                className="rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] p-7"
              >
                <h3
                  style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                  className="font-display text-2xl font-normal uppercase tracking-wide text-[var(--text-primary)] mb-3"
                >
                  What You Get
                </h3>
                <ul className="text-sm text-[var(--text-secondary)] space-y-2.5">
                  {[
                    'Step-by-step digital boxing courses',
                    'The Striking Blueprint 11-chapter manual',
                    '1-on-1 online coaching & video breakdowns',
                    'Active Discord training community',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <Check size={15} className="text-[#c9a747] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════ SOCIAL LINKS ═══════════ */}
        <section className="border-y border-[var(--border-subtle)] bg-[var(--bg-section-alt)]">
          <div className="max-w-6xl mx-auto px-6 md:px-12 py-16">
            <h2
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-4xl md:text-5xl font-normal uppercase tracking-wide text-[var(--text-primary)] mb-8"
            >
              Follow the <span className="text-[#c9a747]">Work</span>
            </h2>

            <div className="grid sm:grid-cols-3 gap-5">
              {[
                {
                  icon: <TikTokIcon className="h-5 w-5" />,
                  platform: 'TikTok',
                  handle: '@coachjoshofficial',
                  url: 'https://www.tiktok.com/@coachjoshofficial',
                },
                {
                  icon: <Instagram size={20} />,
                  platform: 'Instagram',
                  handle: '@coachjoshofficial',
                  url: 'https://www.instagram.com/coachjoshofficial',
                },
                {
                  icon: <Youtube size={20} />,
                  platform: 'YouTube',
                  handle: '@coachjoshofficial',
                  url: 'https://www.youtube.com/@coachjoshofficial',
                },
              ].map((social) => (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ boxShadow: 'var(--card-shadow)' }}
                  className="group flex items-center gap-4 rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] p-5 hover:border-[#c9a747] transition-all"
                >
                  <div className="h-11 w-11 rounded-xl border border-[var(--gold-badge-border)] bg-[var(--bg-subtle)] text-[var(--gold-text)] flex items-center justify-center group-hover:bg-[#c9a747] group-hover:text-[#010101] transition-colors">
                    {social.icon}
                  </div>
                  <div>
                    <p
                      style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                      className="font-display text-xl font-normal uppercase tracking-wide text-[var(--text-primary)]"
                    >
                      {social.platform}
                    </p>
                    <p className="text-xs text-[var(--text-muted)]">{social.handle}</p>
                  </div>
                  <ArrowUpRight
                    size={16}
                    className="ml-auto text-[var(--text-muted)] group-hover:text-[#c9a747] transition-colors"
                  />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════ CTA ═══════════ */}
        <section className="bg-[var(--bg-page)]">
          <div className="max-w-4xl mx-auto px-6 py-20 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--text-muted)] mb-3">
              Ready to train?
            </p>
            <h2
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-5xl md:text-6xl font-normal uppercase tracking-wide text-[var(--text-primary)] mb-8"
            >
              Start the <span className="text-[#c9a747]">Courses</span>
            </h2>
            <Link
              href="/#programs"
              className="inline-flex items-center gap-2 rounded-full bg-[#c9a747] px-8 py-4 text-sm font-bold uppercase tracking-wide text-[#010101] hover:bg-[#efd689] transition-colors"
            >
              Explore Programs <ArrowUpRight size={16} />
            </Link>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}
