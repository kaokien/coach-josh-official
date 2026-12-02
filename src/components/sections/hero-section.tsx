'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-[var(--bg-page)] border-b border-[var(--border-subtle)] px-6 pt-28 pb-20 md:px-12 transition-colors duration-200">
      {/* Subtle gold ambient glow */}
      <div
        className="pointer-events-none absolute -top-24 right-0 h-[500px] w-[500px] rounded-full opacity-15 blur-[140px]"
        style={{ background: 'radial-gradient(circle, #c9a747 0%, transparent 70%)' }}
      />

      <div className="relative z-10 mx-auto max-w-7xl flex flex-col lg:flex-row lg:items-center gap-12 lg:gap-16">
        {/* ── LEFT: TEXT COLUMN ── */}
        <div className="flex-1 flex flex-col gap-6 order-last lg:order-first">
          {/* Pill badge */}
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--gold-badge-border)] bg-[var(--gold-badge-bg)] px-4 py-1.5 text-xs font-semibold tracking-wide text-[var(--gold-text)]">
            <span className="h-2 w-2 rounded-full bg-[#c9a747] animate-pulse" />
            Boxing Coach · 700K+ Followers · Hamden, CT
          </div>

          {/* Headline */}
          <div>
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-[var(--text-muted)] mb-2">
              Coach Josh Official
            </p>
            <h1
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-6xl sm:text-7xl lg:text-[96px] font-normal uppercase leading-[0.88] tracking-wide text-[var(--text-primary)]"
            >
              Fight IQ
              <br />
              <span className="text-[#c9a747]">Unlocked</span>
            </h1>
            <div className="mt-4 h-1 w-16 rounded-full bg-[#c9a747]" />
          </div>

          {/* Sub-copy */}
          <p className="text-base sm:text-lg text-[var(--text-muted)] max-w-lg leading-relaxed">
            Stop throwing arm punches. Master the slip, the shift, and the science of striking. The same methodology behind 150M+ views, now structured into complete self-paced courses and 1-on-1 coaching.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3.5 mt-1">
            <Link href="#programs">
              <Button variant="default">Explore Courses &rarr;</Button>
            </Link>
            <Link href="#coaching">
              <Button variant="outline">1-on-1 Coaching</Button>
            </Link>
          </div>

          {/* Stats bar */}
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-[var(--border-subtle)] pt-6">
            <div>
              <div
                style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                className="font-display text-4xl font-normal tracking-wide text-[var(--gold-text)]"
              >
                700K+
              </div>
              <div className="text-xs font-medium text-[var(--text-muted)]">Followers</div>
            </div>
            <div>
              <div
                style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                className="font-display text-4xl font-normal tracking-wide text-[var(--gold-text)]"
              >
                150M+
              </div>
              <div className="text-xs font-medium text-[var(--text-muted)]">Social Media Views</div>
            </div>
            <div>
              <div
                style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                className="font-display text-4xl font-normal tracking-wide text-[var(--gold-text)]"
              >
                200+
              </div>
              <div className="text-xs font-medium text-[var(--text-muted)]">Athletes Trained</div>
            </div>
            <div>
              <div
                style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                className="font-display text-4xl font-normal tracking-wide text-[var(--gold-text)]"
              >
                5.0 ★
              </div>
              <div className="text-xs font-medium text-[var(--text-muted)]">37+ Google Reviews</div>
            </div>
          </div>
        </div>

        {/* ── RIGHT: IMAGE FRAME ── */}
        <div className="relative lg:w-[420px] xl:w-[460px] w-full shrink-0 order-first lg:order-last">
          <div className="relative overflow-hidden rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] h-[340px] sm:h-[420px] lg:h-auto lg:[aspect-ratio:3/4] shadow-[0_20px_50px_rgba(0,0,0,0.28)]">
            <Image
              src="/coach-josh-hero.webp"
              alt="Coach Josh, Boxing Coach"
              fill
              sizes="(max-width: 1024px) 100vw, 460px"
              quality={90}
              className="object-cover object-[50%_42%]"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#010101]/80 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/15 px-3.5 py-1.5 text-xs font-semibold text-[#f5f5f5]">
                Hamden, CT · Online Worldwide
              </span>
              <span className="rounded-full bg-[#c9a747] px-3 py-1 text-xs font-bold uppercase text-[#010101]">
                Est. 2020
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
