// Server Component — pure JSX + next/image, no hooks or browser APIs

import React from 'react';
import Image from 'next/image';

export default function TestimonialsSection() {
  const transformations = [
    {
      id: 1,
      duration: '12 WEEKS',
      beforeImage: 'https://coach-josh-official.s3.us-east-2.amazonaws.com/transformation-12weeks-before.jpg',
      afterImage: 'https://coach-josh-official.s3.us-east-2.amazonaws.com/transformation-12weeks-after.jpg',
    },
    {
      id: 2,
      duration: '8 WEEKS',
      beforeImage: 'https://coach-josh-official.s3.us-east-2.amazonaws.com/transformation-8weeks-before.jpg',
      afterImage: 'https://coach-josh-official.s3.us-east-2.amazonaws.com/transformation-8weeks-after.jpg',
    },
    {
      id: 3,
      duration: '10 WEEKS',
      beforeImage: 'https://coach-josh-official.s3.us-east-2.amazonaws.com/transformation-10weeks-before.jpg',
      afterImage: 'https://coach-josh-official.s3.us-east-2.amazonaws.com/transformation-10weeks-after.jpg',
    },
  ];

  return (
    <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-page)] px-6 py-24 md:px-12 transition-colors duration-200">
      <div className="mx-auto max-w-6xl">
        {/* --- GOOGLE REVIEWS --- */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--gold-badge-border)] bg-[var(--gold-badge-bg)] px-4 py-1.5 text-xs font-semibold text-[var(--gold-text)]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="inline-block">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              37+ Google Reviews · 5.0 ★
            </div>
            <h2
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-5xl md:text-6xl font-normal uppercase tracking-wide text-[var(--text-primary)]"
            >
              What <span className="text-[#c9a747]">Students Say</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                initials: 'OG',
                text: "He's motivating, technique driven, and his workouts are also fun.",
                name: 'Google Reviewer',
              },
              {
                initials: 'A',
                text: 'Great boxing gym with a solid atmosphere and quality training.',
                name: 'Google Reviewer',
              },
              {
                initials: 'J',
                text: 'A true gentleman, the kind of man who is welcome at my dinner table.',
                name: 'Google Reviewer',
              },
            ].map((review, i) => (
              <div
                key={i}
                style={{ boxShadow: 'var(--card-shadow)' }}
                className="rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] p-6 flex flex-col gap-4 hover:border-[#c9a747]/50 transition-colors"
              >
                {/* Stars */}
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <svg key={s} width="15" height="15" viewBox="0 0 24 24" fill="#c9a747">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  ))}
                </div>

                {/* Quote */}
                <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed flex-1">
                  &ldquo;{review.text}&rdquo;
                </p>

                {/* Reviewer */}
                <div className="flex items-center gap-3 pt-3 border-t border-[var(--border-subtle)]">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--gold-badge-bg)] border border-[var(--gold-badge-border)] text-xs font-bold text-[var(--gold-text)]">
                    {review.initials}
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[var(--text-primary)]">{review.name}</div>
                    <div className="text-[11px] text-[var(--text-muted)]">Verified Google Review</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <a
              href="https://maps.app.goo.gl/WjuigDBxv9MeaDk99"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] px-6 py-2.5 text-xs font-semibold uppercase tracking-wide text-[var(--text-primary)] hover:border-[#c9a747] hover:text-[var(--gold-text)] transition-colors"
            >
              View All 37+ Google Reviews ↗
            </a>
          </div>
        </div>

        {/* --- TRANSFORMATIONS --- */}
        <div className="border-t border-[var(--border-subtle)] pt-20">
          <div className="text-center mb-14">
            <h2
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-5xl md:text-6xl font-normal uppercase tracking-wide text-[var(--text-primary)]"
            >
              Body <span className="text-[#c9a747]">Transformations</span>
            </h2>
          </div>

          {/* Mobile: Horizontal Scroll | Desktop: Grid */}
          <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-6 -mx-6 px-6 md:grid md:grid-cols-3 md:gap-6 md:pb-0 md:mx-0 md:px-0 scrollbar-hide">
            {transformations.map((item, index) => (
              <div
                key={item.id}
                style={{ animationDelay: `${index * 0.1}s`, boxShadow: 'var(--card-shadow)' }}
                className="relative min-w-[85vw] snap-center overflow-hidden rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] md:min-w-0 animate-fade-in-up"
              >
                <div className="absolute top-3 left-1/2 -translate-x-1/2 z-20">
                  <div className="rounded-full bg-[#c9a747] px-3.5 py-1 text-xs font-bold uppercase tracking-wide text-[#010101] shadow-md">
                    {item.duration}
                  </div>
                </div>

                <div className="flex h-[360px] w-full">
                  {/* Before */}
                  <div className="relative w-1/2 border-r border-[var(--border-subtle)] overflow-hidden group">
                    <div className="absolute bottom-3 left-3 z-10 rounded-md bg-black/75 backdrop-blur-sm border border-white/15 px-2 py-0.5 text-[10px] font-semibold text-[#f5f5f5] uppercase tracking-wider">
                      Before
                    </div>
                    <div className="relative h-full w-full">
                      <Image
                        src={item.beforeImage}
                        alt="Before"
                        fill
                        className="object-cover grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                  </div>

                  {/* After */}
                  <div className="relative w-1/2 overflow-hidden group">
                    <div className="absolute bottom-3 right-3 z-10 rounded-md bg-[#c9a747] px-2 py-0.5 text-[10px] font-bold text-[#010101] uppercase tracking-wider">
                      After
                    </div>
                    <div className="relative h-full w-full">
                      <Image
                        src={item.afterImage}
                        alt="After"
                        fill
                        className="object-cover transition-all duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
