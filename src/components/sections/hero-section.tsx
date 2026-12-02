'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#010101] border-b border-white/[0.08] px-6 pt-28 pb-20 md:px-12">
      {/* Subtle gold ambient glow */}
      <div
        className="pointer-events-none absolute -top-24 right-0 h-[500px] w-[500px] rounded-full opacity-15 blur-[140px]"
        style={{ background: 'radial-gradient(circle, #c9a747 0%, transparent 70%)' }}
      />

      <div className="relative z-10 mx-auto max-w-7xl flex flex-col lg:flex-row lg:items-center gap-12 lg:gap-16">
        {/* ── LEFT: TEXT COLUMN ── */}
        <div className="flex-1 flex flex-col gap-6 order-last lg:order-first">
          {/* Pill badge */}
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#c9a747]/35 bg-[#c9a747]/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#c9a747]">
            <span className="h-2 w-2 rounded-full bg-[#c9a747] animate-pulse" />
            Boxing Coach · 700K+ Followers · Hamden, CT
          </div>

          {/* Headline */}
          <div>
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-[#8f8f8f] mb-2">
              Coach Josh Official
            </p>
            <h1
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-6xl sm:text-7xl lg:text-[96px] font-normal uppercase leading-[0.88] tracking-wide text-[#f5f5f5]"
            >
              Fight IQ
              <br />
              <span className="text-[#c9a747]">Unlocked</span>
            </h1>
            <div className="mt-4 h-1 w-16 rounded-full bg-[#c9a747]" />
          </div>

          {/* Sub-copy */}
          <p className="text-base sm:text-lg text-[#8f8f8f] max-w-lg leading-relaxed">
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
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-white/[0.1] pt-6">
            <div>
              <div
                style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                className="font-display text-4xl font-normal tracking-wide text-[#c9a747]"
              >
                700K+
              </div>
              <div className="text-xs font-medium text-[#8f8f8f]">Followers</div>
            </div>
            <div>
              <div
                style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                className="font-display text-4xl font-normal tracking-wide text-[#c9a747]"
              >
                150M+
              </div>
              <div className="text-xs font-medium text-[#8f8f8f]">Social Media Views</div>
            </div>
            <div>
              <div
                style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                className="font-display text-4xl font-normal tracking-wide text-[#c9a747]"
              >
                200+
              </div>
              <div className="text-xs font-medium text-[#8f8f8f]">Athletes Trained</div>
            </div>
            <div>
              <div
                style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                className="font-display text-4xl font-normal tracking-wide text-[#c9a747]"
              >
                5.0 ★
              </div>
              <div className="text-xs font-medium text-[#8f8f8f]">37+ Google Reviews</div>
            </div>
          </div>
        </div>

        {/* ── RIGHT: IMAGE FRAME ── */}
        <div className="relative lg:w-[420px] xl:w-[460px] w-full shrink-0 order-first lg:order-last">
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.12] bg-[#090909] h-[340px] sm:h-[420px] lg:h-auto lg:[aspect-ratio:3/4] shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
            <Image
              src="/coach-josh-hero.webp"
              alt="Coach Josh, Boxing Coach"
              fill
              sizes="(max-width: 1024px) 100vw, 460px"
              className="object-cover object-top"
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
