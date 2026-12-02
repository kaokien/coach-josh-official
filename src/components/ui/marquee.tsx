'use client';

import React from 'react';

export default function Marquee({ text }: { text: string }) {
  return (
    <div className="relative flex w-full overflow-hidden border-y border-white/[0.1] bg-[#090909] py-3.5 text-[#c9a747]">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...Array(10)].map((_, i) => (
          <span
            key={i}
            style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
            className="mx-8 text-3xl sm:text-4xl font-display font-normal uppercase tracking-widest"
          >
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}