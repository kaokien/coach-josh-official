'use client';

import { Loader2 } from 'lucide-react';

export default function Loading() {
  return (
    <div className="min-h-screen bg-[var(--bg-page)] flex items-center justify-center">
      <div className="text-center">
        <Loader2 className="w-9 h-9 animate-spin text-[#c9a747] mx-auto mb-3" />
        <p
          style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
          className="font-display text-xl uppercase tracking-wide animate-pulse text-[var(--text-primary)]"
        >
          Loading Sign In...
        </p>
      </div>
    </div>
  );
}
