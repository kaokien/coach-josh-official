'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function BlueprintCheckoutPage() {
  const [error, setError] = useState(false);

  useEffect(() => {
    const startCheckout = async () => {
      try {
        const res = await fetch('/api/checkout', { method: 'POST' });
        if (res.ok) {
          const data = await res.json();
          if (data.url) {
            window.location.href = data.url;
            return;
          }
        }
        setError(true);
      } catch (err) {
        console.error(err);
        setError(true);
      }
    };

    startCheckout();
  }, []);

  if (error) {
    return (
      <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)] flex flex-col items-center justify-center gap-5 px-6 text-center">
        <p
          style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
          className="font-display text-4xl font-normal uppercase tracking-wide"
        >
          Something Went Wrong
        </p>
        <p className="text-sm text-[var(--text-muted)]">
          We couldn&apos;t start your checkout. Please try again.
        </p>
        <Link
          href="/#programs"
          className="rounded-full bg-[#c9a747] px-7 py-3 text-xs font-bold uppercase tracking-wide text-[#010101] hover:bg-[#efd689] transition-colors"
        >
          Go Back
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)] flex flex-col items-center justify-center gap-5 px-6 text-center">
      <div className="relative flex items-center justify-center">
        <span className="absolute inline-flex h-16 w-16 rounded-full bg-[#c9a747] opacity-30 animate-ping" />
        <span className="relative inline-flex h-10 w-10 rounded-full bg-[#c9a747]" />
      </div>
      <p
        style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
        className="font-display text-3xl font-normal uppercase tracking-wide"
      >
        Preparing Your Checkout...
      </p>
      <p className="text-sm text-[var(--text-muted)] max-w-xs">
        You&apos;ll be redirected to secure payment in a moment.
      </p>
    </div>
  );
}
