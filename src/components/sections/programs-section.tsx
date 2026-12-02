'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Check,
  Shield,
  Video,
  ArrowUpRight,
  Zap,
  Loader2,
  BookOpen,
  MapPin,
  Calendar,
  Clock,
} from 'lucide-react';
import { useClerk, useAuth, useUser } from '@clerk/nextjs';

const BOOKING_LINK = 'https://calendly.com/coachjoshofficial-playersclubllc';

const DIGITAL_COURSES = [
  {
    href: 'https://coachjosh1.gumroad.com/l/opdee',
    title: 'Boxing Blueprint',
    price: '$97',
    originalPrice: '$197',
    badge: 'Flagship · 4 Modules',
    description:
      'The complete fundamentals course. 4 deep-dive modules covering striking mechanics, defense, footwork progressions, and conditioning.',
    thumbnail: '/images/courses/boxing-blueprint.jpg',
    ctaText: 'Buy now',
    featured: true,
  },
  {
    href: 'https://coachjosh1.gumroad.com/l/boxing-self-defense-fundamentals',
    title: 'Boxing & Self-Defense Fundamentals',
    price: '$49',
    badge: 'New · Complete Beginner',
    description:
      '28-minute step-by-step HD course with slow-motion biomechanical breakdowns, live alignment guides, and zero equipment required.',
    thumbnail: '/images/courses/self-defense-fundamentals.png',
    ctaText: 'Buy now',
    featured: true,
  },
  {
    href: 'https://coachjosh1.gumroad.com/l/cayuxl',
    title: 'Partner Drills',
    price: '$30',
    badge: '2-Person · 20 Min',
    description:
      '20-minute follow-along workout for two. Controlled slip-and-counter drills, partner mobility, and combination rhythm.',
    thumbnail: '/images/courses/partner-drills.jpg',
    ctaText: 'Buy now',
    featured: false,
  },
  {
    href: 'https://coachjosh1.gumroad.com/l/ujrfqt',
    title: 'Home Shadow Boxing',
    price: '$30',
    badge: 'Solo · 22 Min · No Gear',
    description:
      '22-minute follow-along home workout covering stance, punch mechanics, footwork, and fluid boxing rhythm with no equipment needed.',
    thumbnail: '/images/courses/shadow-boxing.jpg',
    ctaText: 'Buy now',
    featured: false,
  },
];

const COACHING_TIERS = [
  {
    href: 'https://buy.stripe.com/eVq28q51463A6VY0dbfw401',
    title: 'Tune Up Coaching',
    cadence: '4 Calls / Month',
    price: '$150',
    description:
      'Monthly coaching for athletes who want expert direction and consistent check-ins. Includes 4 coaching calls per month, training guidance, and messaging support.',
    features: [
      '4 Coaching Calls / Month',
      'Custom Training Guidance & Direction',
      'Direct Messaging Support',
      'Form & Technique Assessment',
      'Fight IQ & Strategy Check-Ins',
    ],
    popular: false,
  },
  {
    href: 'https://buy.stripe.com/8x2aEWdxAcrYa8a9NLfw402',
    title: 'Online Development',
    cadence: '8 Calls / Month',
    price: '$300',
    description:
      'Personalized coaching for athletes ready to train consistently and make real progress. Includes 8 coaching calls per month, custom training plan, and video review.',
    features: [
      '8 Coaching Calls / Month',
      'Fully Custom Training Plan',
      'Weekly Accountability & Check-Ins',
      'Video & Technique Review',
      'Direct Messaging Support',
      'Habit & Routine Tracking',
    ],
    popular: true,
  },
  {
    href: 'https://buy.stripe.com/9B614malo4Zw4NQgc9fw403',
    title: 'Elite 1:1 Coaching',
    cadence: '10 Calls / Month',
    price: '$500',
    description:
      'High-touch one-on-one coaching for athletes who want maximum support and accountability. Includes 10 coaching calls per month and full camp customization.',
    features: [
      '10 Coaching Calls / Month',
      'Fully Customized Training & Camp',
      'Frequent Video & Technique Breakdowns',
      'Weekly Progress Tracking & Metrics',
      'Priority Messaging Support',
      'Full Access to Boxing Blueprints',
    ],
    popular: false,
  },
];

const ProgramsSection = () => {
  const { openSignIn } = useClerk();
  const { isSignedIn } = useAuth();
  const { user } = useUser();
  const hasAccess = !!user?.publicMetadata?.hasBlueprintAccess;
  const [isCheckoutLoading, setIsCheckoutLoading] = useState(false);

  const handleBlueprintCheckout = async () => {
    if (!isSignedIn) {
      openSignIn({ forceRedirectUrl: '/checkout/blueprint' });
      return;
    }

    setIsCheckoutLoading(true);
    try {
      const res = await fetch('/api/checkout', { method: 'POST' });
      if (res.ok) {
        const data = await res.json();
        if (data.url) {
          window.location.href = data.url;
        }
      } else {
        console.error('Checkout route failed');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsCheckoutLoading(false);
    }
  };

  return (
    <section id="programs" className="relative bg-[var(--bg-page)] px-6 py-24 md:px-12 transition-colors duration-200">
      <div className="mx-auto max-w-6xl">
        {/* ─── 1. DIGITAL COURSES ─── */}
        <div className="text-center mb-12">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--gold-badge-border)] bg-[var(--gold-badge-bg)] px-3.5 py-1 text-xs font-semibold text-[var(--gold-text)]">
            Self-Paced Training · Lifetime Access
          </div>
          <h2
            style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
            className="font-display text-5xl md:text-6xl font-normal uppercase tracking-wide text-[var(--text-primary)]"
          >
            Digital Courses
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[var(--text-muted)] max-w-xl mx-auto">
            Instant access to Coach Josh&apos;s step-by-step boxing curriculums and follow-along workouts.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {DIGITAL_COURSES.map((course) => (
            <a
              key={course.title}
              href={course.href}
              target="_blank"
              rel="noopener noreferrer"
              style={{ boxShadow: 'var(--card-shadow)' }}
              className={`group flex flex-col overflow-hidden rounded-2xl border bg-[var(--bg-card)] transition-all duration-200 ${
                course.featured
                  ? 'border-[#c9a747]/45 hover:border-[#c9a747] hover:bg-[var(--bg-card-hover)]'
                  : 'border-[var(--border-card)] hover:border-[#c9a747]/70 hover:bg-[var(--bg-card-hover)]'
              }`}
            >
              {/* Full-Width 16:9 Course Thumbnail */}
              <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-white">
                <Image
                  src={course.thumbnail}
                  alt={course.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 560px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-full bg-black/75 backdrop-blur-sm border border-white/15 px-3 py-1 text-[11px] font-semibold text-[#f5f5f5]">
                  {course.badge}
                </span>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3
                      style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                      className="font-display text-2xl sm:text-3xl font-normal uppercase tracking-wide leading-tight text-[var(--text-primary)]"
                    >
                      {course.title}
                    </h3>
                    <div className="flex items-baseline gap-2 shrink-0">
                      {course.originalPrice && (
                        <span className="text-sm font-medium text-[var(--text-muted)]/60 line-through">
                          {course.originalPrice}
                        </span>
                      )}
                      <span className="text-xl sm:text-2xl font-bold tracking-tight text-[#c9a747]">
                        {course.price}
                      </span>
                    </div>
                  </div>
                  <p className="mt-2 text-sm text-[var(--text-muted)] leading-relaxed">
                    {course.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-[var(--text-muted)]">
                    One-time · Lifetime access
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#c9a747] px-5 py-2 text-xs font-bold uppercase tracking-wide text-[#010101] transition-colors group-hover:bg-[#efd689]">
                    {course.ctaText} <ArrowUpRight size={14} />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Interactive Striking Blueprint Digital Guide (Existing Member / Checkout Bar) */}
        <div
          style={{ boxShadow: 'var(--card-shadow)' }}
          className="mt-6 rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] p-5 sm:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-5"
        >
          <div className="flex items-start sm:items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[var(--gold-badge-border)] bg-[var(--bg-subtle)] text-[var(--gold-text)]">
              <BookOpen size={22} />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3
                  style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                  className="font-display text-2xl font-normal uppercase tracking-wide text-[var(--text-primary)]"
                >
                  Striking Blueprint Digital Manual
                </h3>
                <span className="rounded-full bg-[var(--bg-subtle)] border border-[var(--border-subtle)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--text-muted)]">
                  Interactive E-Book
                </span>
              </div>
              <p className="mt-1 text-xs sm:text-sm text-[var(--text-muted)] max-w-2xl">
                Complete technical manual covering footwork drills, heavy bag workouts, head movement, 4x/week strength program, and printable logs.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end shrink-0">
            <div className="flex items-baseline gap-1">
              <span className="text-xl sm:text-2xl font-bold text-[#c9a747]">$49</span>
              <span className="text-xs text-[var(--text-muted)]">one-time</span>
            </div>
            {hasAccess ? (
              <a
                href="/blueprint"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#c9a747] px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-[#010101] hover:bg-[#efd689] transition-colors"
              >
                Read Now <BookOpen size={15} />
              </a>
            ) : (
              <button
                type="button"
                onClick={handleBlueprintCheckout}
                disabled={isCheckoutLoading}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#c9a747]/50 bg-[var(--bg-subtle)] px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-[var(--gold-text)] hover:bg-[#c9a747] hover:text-[#010101] transition-colors disabled:opacity-50"
              >
                {isCheckoutLoading ? (
                  <>
                    Processing... <Loader2 size={14} className="animate-spin" />
                  </>
                ) : (
                  <>
                    Get Manual <Shield size={14} />
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* ─── 2. IN-PERSON SEMINAR: TAMPA, FLORIDA ─── */}
        <div className="mt-20">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2
                style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                className="font-display text-4xl md:text-5xl font-normal uppercase tracking-wide text-[var(--text-primary)]"
              >
                In-Person Seminar (Florida)
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--gold-badge-border)] bg-[var(--gold-badge-bg)] px-3 py-1 text-xs font-semibold text-[var(--gold-text)]">
              <Clock size={12} /> Limited to 20 Spots
            </span>
          </div>

          <a
            href="https://calendly.com/coachjoshofficial-playersclubllc/coachjosh-boxing-intensive-tampa-90-minutes"
            target="_blank"
            rel="noopener noreferrer"
            className="group block overflow-hidden rounded-2xl border border-[#c9a747]/55 bg-[var(--bg-card)] shadow-[0_4px_24px_rgba(201,167,71,0.1)] transition-all duration-200 hover:border-[#c9a747] hover:bg-[var(--bg-card-hover)]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Seminar Image */}
              <div className="relative aspect-[16/9] lg:aspect-auto lg:min-h-[280px] lg:col-span-5 overflow-hidden bg-[#121212]">
                <Image
                  src="/images/courses/tampa-seminar-banner.jpg"
                  alt="Coach Josh Tampa Florida Boxing Intensive"
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-black/75 backdrop-blur-sm border border-white/15 px-2.5 py-1 text-[11px] font-semibold text-[#f5f5f5]">
                    <MapPin size={12} className="text-[#c9a747]" />
                    Franklin Boxing Gym · Tampa, FL
                  </span>
                  <span className="rounded-md bg-[#c9a747] px-2.5 py-1 text-[11px] font-extrabold text-[#010101]">
                    90 MIN
                  </span>
                </div>
              </div>

              {/* Seminar Content */}
              <div className="p-6 md:p-8 lg:col-span-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3
                      style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                      className="font-display text-3xl md:text-4xl font-normal uppercase tracking-wide text-[var(--text-primary)]"
                    >
                      Tampa Boxing Intensive
                    </h3>
                    <div className="flex items-baseline gap-1 shrink-0">
                      <span className="text-2xl sm:text-3xl font-bold text-[#c9a747]">$60</span>
                      <span className="text-xs text-[var(--text-muted)]">/person</span>
                    </div>
                  </div>
                  <p className="mt-3 text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
                    90-minute hands-on seminar covering combinations, footwork, slips, counters, and live technique corrections with Coach Josh. Limited to 20 spots per session.
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)]">
                    <Calendar size={13} className="text-[#c9a747]" />
                    Dec 12, Dec 14 &amp; Dec 16 · Timed Sessions
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#c9a747] px-5 py-2 text-xs font-bold uppercase tracking-wide text-[#010101] transition-colors group-hover:bg-[#efd689]">
                    Reserve Spot <ArrowUpRight size={14} />
                  </span>
                </div>
              </div>
            </div>
          </a>
        </div>

        {/* ─── 3. 1-ON-1 ONLINE COACHING TIERS ─── */}
        <div id="coaching" className="mt-24 pt-16 border-t border-[var(--border-subtle)]">
          <div className="text-center mb-12">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--gold-badge-border)] bg-[var(--gold-badge-bg)] px-3.5 py-1 text-xs font-semibold text-[var(--gold-text)]">
              Direct Access to Coach Josh
            </div>
            <h2
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-5xl md:text-6xl font-normal uppercase tracking-wide text-[var(--text-primary)]"
            >
              1-on-1 Online Coaching
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[var(--text-muted)] max-w-xl mx-auto">
              Personal training plans, live coaching calls, and video review. Pick the tier that matches your training pace.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {COACHING_TIERS.map((tier) => (
              <div
                key={tier.title}
                style={{ boxShadow: tier.popular ? '0 8px 30px rgba(201,167,71,0.12)' : 'var(--card-shadow)' }}
                className={`relative flex flex-col justify-between rounded-2xl border p-6 sm:p-7 transition-all duration-200 ${
                  tier.popular
                    ? 'border-[#c9a747]/70 bg-[var(--bg-card)]'
                    : 'border-[var(--border-card)] bg-[var(--bg-card)] hover:border-[#c9a747]/50'
                }`}
              >
                {tier.popular && (
                  <span className="absolute -top-3 right-6 rounded-full bg-[#c9a747] px-3 py-0.5 text-[11px] font-bold uppercase tracking-wide text-[#010101]">
                    Most Popular
                  </span>
                )}
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                      className="font-display text-3xl font-normal uppercase tracking-wide text-[var(--text-primary)]"
                    >
                      {tier.title}
                    </h3>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        tier.popular
                          ? 'bg-[var(--gold-badge-bg)] text-[var(--gold-text)] border border-[var(--gold-badge-border)]'
                          : 'bg-[var(--bg-subtle)] text-[var(--text-muted)] border border-[var(--border-subtle)]'
                      }`}
                    >
                      {tier.cadence}
                    </span>
                  </div>

                  <p className="mt-3 text-sm text-[var(--text-muted)] leading-relaxed">
                    {tier.description}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2.5 text-sm text-[var(--text-secondary)]">
                        <Check size={15} className="text-[#c9a747] shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-5 border-t border-[var(--border-subtle)]">
                  <div className="mb-4 flex items-baseline gap-1">
                    <span className="text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                      {tier.price}
                    </span>
                    <span className="text-xs font-medium text-[var(--text-muted)]">/month</span>
                  </div>
                  <a
                    href={tier.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs sm:text-sm font-bold uppercase tracking-wide transition-colors ${
                      tier.popular
                        ? 'bg-[#c9a747] text-[#010101] hover:bg-[#efd689]'
                        : 'border border-[#c9a747]/50 bg-[var(--bg-subtle)] text-[var(--gold-text)] hover:bg-[#c9a747] hover:text-[#010101]'
                    }`}
                  >
                    Apply now <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* ─── 1:1 PRIVATE SESSION CTA ─── */}
          <div className="mx-auto mt-10 max-w-4xl">
            <div
              style={{ boxShadow: 'var(--card-shadow)' }}
              className="rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] p-6 sm:p-7 flex flex-col md:flex-row items-center gap-6"
            >
              <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl border border-[var(--gold-badge-border)] bg-[var(--bg-subtle)] text-[var(--gold-text)]">
                <Video size={26} />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3
                  style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                  className="font-display text-2xl sm:text-3xl font-normal uppercase tracking-wide text-[var(--text-primary)]"
                >
                  Single 1:1 Private Session
                </h3>
                <p className="mt-1 text-sm text-[var(--text-muted)] leading-relaxed">
                  Not ready for a monthly commitment? Book a single 45-minute live online private session with Coach Josh.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row md:flex-col items-center gap-3 flex-shrink-0">
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl sm:text-3xl font-bold text-[#c9a747]">$100</span>
                  <span className="text-xs font-medium text-[var(--text-muted)]">/session</span>
                </div>
                <a
                  href={BOOKING_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#c9a747] px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-[#010101] hover:bg-[#efd689] transition-colors"
                >
                  Book Now <Zap size={14} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;
