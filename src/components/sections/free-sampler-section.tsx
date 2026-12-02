import React from 'react';
import { Youtube, Play, ArrowUpRight } from 'lucide-react';

export function FreeSamplerSection() {
  return (
    <section id="free" className="relative border-b border-white/[0.08] bg-[#010101] px-6 py-24 md:px-12">
      <div className="mx-auto max-w-4xl text-center">
        <div className="animate-fade-in-up">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#c9a747]/30 bg-[#c9a747]/10 px-4 py-1.5 text-xs font-semibold text-[#c9a747]">
            <Youtube size={15} /> Free Training
          </div>

          <h2
            style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
            className="font-display text-5xl md:text-6xl font-normal uppercase tracking-wide text-[#f5f5f5] leading-none"
          >
            The Warm-Up{' '}
            <span className="text-[#c9a747]">Champions Use</span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-[#8f8f8f] max-w-2xl mx-auto leading-relaxed">
            The complete boxing warm-up routine used by elite fighters, based on the Soviet-style boxing system. Watch it free on YouTube.
          </p>

          {/* Video Embed */}
          <div className="mt-10 mx-auto max-w-3xl rounded-2xl border border-white/[0.12] bg-[#090909] overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.5)]">
            <div className="relative" style={{ paddingBottom: '56.25%' }}>
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/M4uyfBR7H1I?rel=0"
                title="The Warm-Up Routine Champions Use (Boxing Fundamentals 101)"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>

          <a
            href="https://www.youtube.com/watch?v=M4uyfBR7H1I"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-[#c9a747] px-7 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wide text-[#010101] hover:bg-[#efd689] transition-colors"
          >
            <Play size={16} /> Watch on YouTube <ArrowUpRight size={16} />
          </a>

          <p className="mt-4 text-xs text-[#8f8f8f]">
            Boxing Fundamentals 101 · Free on YouTube
          </p>
        </div>
      </div>
    </section>
  );
}
