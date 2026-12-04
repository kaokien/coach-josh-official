import { Metadata } from 'next';
import Link from 'next/link';
import { ChevronLeft, CheckCircle2 } from 'lucide-react';
import Navigation from '@/components/layout/navigation';
import Footer from '@/components/layout/footer';

export const metadata: Metadata = {
  title: 'Refund Policy | Coach Josh Official',
  description:
    'Refund Policy for Coach Josh Official digital products and coaching. 7-day money-back guarantee on qualifying purchases.',
};

export default function RefundsPage() {
  return (
    <main
      id="main-content"
      style={{ fontFamily: "var(--font-barlow), 'Barlow', sans-serif" }}
      className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)] transition-colors duration-200 selection:bg-[#c9a747] selection:text-[#010101]"
    >
      <Navigation />

      {/* Header */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-section-alt)] pt-28 pb-12 px-6">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] hover:text-[var(--gold-text)] transition-colors mb-5"
          >
            <ChevronLeft size={15} />
            Back to Home
          </Link>
          <h1
            style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
            className="font-display text-5xl md:text-6xl font-normal uppercase tracking-wide text-[var(--text-primary)]"
          >
            Refund <span className="text-[#c9a747]">Policy</span>
          </h1>
          <div className="mt-2 h-1 w-14 rounded-full bg-[#c9a747]" />
          <p className="text-sm text-[var(--text-muted)] mt-3">Your satisfaction is our priority</p>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-4xl mx-auto px-6 py-14 space-y-6">
        {/* Guarantee Banner */}
        <div className="rounded-2xl border border-[#c9a747]/55 bg-[var(--gold-badge-bg)] p-6 text-center">
          <h2
            style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
            className="font-display text-3xl font-normal uppercase tracking-wide text-[var(--text-primary)] mb-1"
          >
            7-Day Money-Back Guarantee
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            Not satisfied? Get a full refund within 7 days of your first payment. No questions asked.
          </p>
        </div>

        <div
          style={{ boxShadow: 'var(--card-shadow)' }}
          className="rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] p-7 sm:p-10 space-y-7 text-sm sm:text-base text-[var(--text-muted)] leading-relaxed"
        >
          <div>
            <h2
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-2xl font-normal uppercase tracking-wide text-[var(--text-primary)] mb-2"
            >
              Our Commitment
            </h2>
            <p>
              We&apos;re confident that Coach Josh Official will help you level up your boxing game. We understand that every fighter is different, which is why we offer a straightforward refund policy.
            </p>
          </div>

          <div>
            <h2
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-2xl font-normal uppercase tracking-wide text-[var(--text-primary)] mb-3"
            >
              Eligibility for Refund
            </h2>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="text-[#c9a747] shrink-0 mt-0.5" size={18} />
                <p>
                  <strong className="text-[var(--text-primary)]">First-time subscribers</strong> can request a full refund within 7 days of their initial payment.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="text-[#c9a747] shrink-0 mt-0.5" size={18} />
                <p>
                  <strong className="text-[var(--text-primary)]">Technical issues</strong> preventing access to content may qualify for partial or full refunds on a case-by-case basis.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="text-[#c9a747] shrink-0 mt-0.5" size={18} />
                <p>
                  <strong className="text-[var(--text-primary)]">Billing errors</strong> will be refunded immediately upon verification.
                </p>
              </div>
            </div>
          </div>

          <div>
            <h2
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-2xl font-normal uppercase tracking-wide text-[var(--text-primary)] mb-2"
            >
              How to Request a Refund
            </h2>
            <p>To request a refund:</p>
            <ol className="list-decimal pl-5 mt-2 space-y-1">
              <li>
                Email{' '}
                <a
                  href="mailto:coachjoshofficial@playersclubllc.com"
                  className="text-[var(--gold-text)] hover:text-[#c9a747] underline"
                >
                  coachjoshofficial@playersclubllc.com
                </a>{' '}
                with the subject line &quot;Refund Request&quot;
              </li>
              <li>Include your account email address</li>
              <li>Briefly explain why you&apos;re requesting a refund (optional but helpful)</li>
            </ol>
            <p className="mt-3">
              Refunds are typically processed within 5-7 business days and returned to your original payment method.
            </p>
          </div>

          <div>
            <h2
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-2xl font-normal uppercase tracking-wide text-[var(--text-primary)] mb-2"
            >
              Non-Refundable Items
            </h2>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Subscription payments after the 7-day trial period</li>
              <li>Physical merchandise (unless defective)</li>
              <li>One-on-one coaching sessions already completed</li>
            </ul>
          </div>

          <div>
            <h2
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-2xl font-normal uppercase tracking-wide text-[var(--text-primary)] mb-2"
            >
              Cancellation
            </h2>
            <p>You can cancel your subscription at any time. When you cancel:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>You&apos;ll retain access until the end of your current billing period</li>
              <li>No further charges will be made</li>
              <li>You can resubscribe anytime</li>
            </ul>
            <p className="mt-3">To cancel, go to your account settings or email us.</p>
          </div>

          <div>
            <h2
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-2xl font-normal uppercase tracking-wide text-[var(--text-primary)] mb-2"
            >
              Questions?
            </h2>
            <p>
              If you have any questions about our refund policy, please{' '}
              <Link href="/contact" className="text-[var(--gold-text)] hover:text-[#c9a747] underline">
                contact us
              </Link>
              . We&apos;re here to help.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
