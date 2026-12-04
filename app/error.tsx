'use client';

import { useEffect } from 'react';
import { AlertTriangle, RotateCcw, Home } from 'lucide-react';
import Link from 'next/link';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Application error:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)] flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <div
          style={{ boxShadow: 'var(--card-shadow)' }}
          className="rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] p-8"
        >
          <div className="w-14 h-14 mx-auto mb-6 rounded-2xl border border-[var(--gold-badge-border)] bg-[var(--gold-badge-bg)] text-[var(--gold-text)] flex items-center justify-center">
            <AlertTriangle size={28} />
          </div>

          <h1
            style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
            className="font-display text-4xl font-normal uppercase tracking-wide text-[var(--text-primary)] mb-3"
          >
            Something Went Wrong
          </h1>

          <p className="text-sm text-[var(--text-muted)] mb-8">
            We hit an unexpected error. Don&apos;t worry, your progress is saved.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={reset}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#c9a747] text-[#010101] text-xs font-bold uppercase tracking-wide py-3 px-6 hover:bg-[#efd689] transition-colors"
            >
              <RotateCcw size={15} />
              Try Again
            </button>

            <Link
              href="/"
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border-card)] bg-[var(--bg-subtle)] text-[var(--text-primary)] text-xs font-bold uppercase tracking-wide py-3 px-6 hover:border-[#c9a747] transition-colors"
            >
              <Home size={15} />
              Go Home
            </Link>
          </div>
        </div>

        {error.digest && (
          <p className="mt-4 font-mono text-xs text-[var(--text-muted)]/60">
            Error ID: {error.digest}
          </p>
        )}
      </div>
    </div>
  );
}
