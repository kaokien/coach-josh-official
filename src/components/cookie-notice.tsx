'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

const STORAGE_KEY = 'cjo_cookie_dismissed';

export default function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const dismissed = localStorage.getItem(STORAGE_KEY);
      if (dismissed === 'true') return; // Already dismissed — never show again
      const timer = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(timer);
    } catch {
      // localStorage blocked (private mode) — don't show banner
    }
  }, []);

  const dismiss = () => {
    try {
      localStorage.setItem(STORAGE_KEY, 'true');
    } catch {
      // Silently fail if localStorage is blocked
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 animate-slide-up print:hidden">
      <div className="mx-auto max-w-7xl px-4 pb-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-6 rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)]/95 backdrop-blur-md px-5 py-4 shadow-2xl">
          <p className="text-sm text-[var(--text-muted)] flex-1">
            This site uses essential cookies for login and analytics to improve your experience.{' '}
            <Link href="/privacy" className="text-[var(--gold-text)] hover:text-[#c9a747] underline">
              Privacy Policy
            </Link>
          </p>
          <button
            onClick={dismiss}
            className="shrink-0 rounded-full bg-[#c9a747] px-5 py-2 text-xs font-bold uppercase tracking-wide text-[#010101] hover:bg-[#efd689] transition-colors"
          >
            Got It
          </button>
        </div>
      </div>
    </div>
  );
}
