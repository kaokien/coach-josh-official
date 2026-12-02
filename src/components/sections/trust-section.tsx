// Server Component — pure JSX, no hooks or browser APIs
import React from 'react';
import { Target, Globe, Trophy, Quote } from 'lucide-react';

export default function TrustSection() {
  return (
    <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-page)] px-6 py-24 md:px-12 transition-colors duration-200">
      <div className="mx-auto max-w-6xl">
        {/* --- HEADER --- */}
        <div className="mb-12">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--gold-badge-border)] bg-[var(--gold-badge-bg)] px-3.5 py-1 text-xs font-semibold text-[var(--gold-text)]">
            <Trophy size={14} /> The Coach
          </div>
          <h2
            style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
            className="font-display text-5xl md:text-6xl font-normal uppercase tracking-wide text-[var(--text-primary)]"
          >
            Meet <span className="text-[#c9a747]">Coach Josh</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* --- LEFT: QUOTE + STORY --- */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            {/* Opening Hook */}
            <div
              style={{ boxShadow: 'var(--card-shadow)' }}
              className="relative rounded-2xl border border-[var(--gold-badge-border)] bg-[var(--bg-card)] p-7 border-l-4 border-l-[#c9a747]"
            >
              <Quote className="absolute top-4 right-5 h-7 w-7 text-[#c9a747]/25" />
              <p
                style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                className="font-display text-2xl md:text-3xl font-normal uppercase tracking-wide text-[var(--text-primary)] leading-snug relative z-10"
              >
                &ldquo;You need someone in your corner who has been where you are and knows the path forward.&rdquo;
              </p>
            </div>

            {/* The Story */}
            <div className="space-y-4 text-base text-[var(--text-muted)] leading-relaxed">
              <p>
                <span className="font-semibold text-[var(--text-primary)]">Boxing isn&apos;t just a sport.</span> It&apos;s a way of life.
              </p>
              <p>
                I&apos;ve traveled, exposed myself to different styles, and learned from coaches with{' '}
                <span className="text-[var(--gold-text)] font-semibold">World Championship experience</span>.
                I have over six years of training in elite gyms, taking in everything I could.
              </p>
              <p>
                I&apos;ve seen what works for pressure fighters and what works for technicians. My experience comes from the shared knowledge of many people who pushed me to apply what I know in the ring.
              </p>
              <p className="font-medium text-[var(--text-primary)]">
                The habits, focus, and confidence you develop here show up in your work, your relationships, and the way you face challenges outside the gym.
              </p>
            </div>
          </div>

          {/* --- RIGHT: PHILOSOPHY CARDS --- */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* Card 1 */}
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

            {/* Card 2 */}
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
          </div>
        </div>
      </div>
    </section>
  );
}
