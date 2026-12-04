import Link from 'next/link';
import { Home, BookOpen } from 'lucide-react';
import Navigation from '@/components/layout/navigation';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)] transition-colors duration-200 flex flex-col">
      <Navigation />
      <div className="flex-1 flex items-center justify-center px-4 pt-20">
        <div className="max-w-md w-full text-center">
          <div
            style={{ boxShadow: 'var(--card-shadow)' }}
            className="rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] p-8"
          >
            <div className="mb-5">
              <span
                style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                className="font-display text-8xl font-normal text-[#c9a747] block leading-none"
              >
                404
              </span>
              <span
                style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                className="font-display text-2xl font-normal uppercase tracking-wide text-[var(--text-primary)]"
              >
                Page Not Found
              </span>
            </div>

            <p className="text-sm text-[var(--text-muted)] mb-8">
              Looks like this page slipped past our defense. Let&apos;s get you back in the ring.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#c9a747] text-[#010101] text-xs font-bold uppercase tracking-wide py-3 px-6 hover:bg-[#efd689] transition-colors"
              >
                <Home size={15} />
                Home
              </Link>

              <Link
                href="/links"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border-card)] bg-[var(--bg-subtle)] text-[var(--text-primary)] text-xs font-bold uppercase tracking-wide py-3 px-6 hover:border-[#c9a747] transition-colors"
              >
                <BookOpen size={15} />
                Courses &amp; Links
              </Link>
            </div>
          </div>

          <p className="mt-6 text-xs text-[var(--text-muted)]">
            Looking for your manual? Head to{' '}
            <Link href="/blueprint" className="text-[var(--gold-text)] hover:text-[#c9a747] underline">
              Striking Blueprint
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
