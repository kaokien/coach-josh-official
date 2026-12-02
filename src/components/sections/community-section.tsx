// Server Component — pure JSX, no hooks or browser APIs

import React from 'react';
import { MessageCircle, Check, ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const CommunitySection = () => {
  return (
    <section id="community" className="border-b border-[var(--border-subtle)] bg-[var(--bg-section-alt)] px-6 py-24 md:px-12 transition-colors duration-200">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          <div className="flex-1">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--gold-badge-border)] bg-[var(--gold-badge-bg)] px-4 py-1.5 text-xs font-semibold text-[var(--gold-text)]">
              <MessageCircle size={15} /> Discord Community
            </div>
            <h2
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-5xl md:text-6xl font-normal uppercase tracking-wide text-[var(--text-primary)] leading-none"
            >
              Join <span className="text-[#c9a747]">400+ Fighters</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[var(--text-muted)] leading-relaxed">
              Get feedback on your technique, share wins, and connect with other fighters training with Coach Josh.
            </p>
            <ul className="mt-7 space-y-3">
              {[
                'Post form check videos for feedback',
                'Weekly live Q&A sessions',
                'Exclusive training tips & drills',
                'Accountability & motivation',
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-sm sm:text-base text-[var(--text-secondary)]">
                  <Check size={17} className="text-[#c9a747] shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-9">
              <a
                href="https://discord.gg/Vhygw7DpVM"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#c9a747] px-7 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wide text-[#010101] hover:bg-[#efd689] transition-colors"
              >
                Join Discord (Free) <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          <div className="flex-1 w-full max-w-md">
            <div
              style={{ boxShadow: 'var(--card-shadow)' }}
              className="rounded-2xl border border-[var(--border-card)] bg-[var(--bg-page)] overflow-hidden"
            >
              <div className="bg-[var(--bg-subtle)] border-b border-[var(--border-subtle)] px-5 py-4 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-[#c9a747] flex items-center justify-center">
                  <span
                    style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                    className="font-display text-[#010101] text-lg tracking-wide"
                  >
                    CJ
                  </span>
                </div>
                <div>
                  <div className="text-sm font-bold text-[var(--text-primary)]">Coach Josh Official</div>
                  <div className="text-xs text-[var(--gold-text)] flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
                    Active Training Community
                  </div>
                </div>
              </div>

              <div className="p-4 space-y-1.5">
                {[
                  { name: '# road-work', unread: true },
                  { name: '# corner-work', unread: true },
                  { name: '# fight-fuel', unread: false },
                  { name: '# locker-room', unread: true },
                  { name: '# knockouts', unread: false },
                  { name: '# ask-the-coach', unread: true },
                  { name: '# outside-the-ring', unread: false },
                ].map((channel, i) => (
                  <div
                    key={i}
                    className={cn(
                      "px-3.5 py-2 rounded-xl text-sm flex items-center justify-between",
                      channel.unread
                        ? "text-[var(--text-primary)] bg-[var(--bg-subtle)] font-medium"
                        : "text-[var(--text-muted)]"
                    )}
                  >
                    <span>{channel.name}</span>
                    {channel.unread && (
                      <span className="h-2 w-2 rounded-full bg-[#c9a747] inline-block"></span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommunitySection;
