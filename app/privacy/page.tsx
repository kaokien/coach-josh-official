import { Metadata } from 'next';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import Navigation from '@/components/layout/navigation';
import Footer from '@/components/layout/footer';

export const metadata: Metadata = {
  title: 'Privacy Policy | Coach Josh Official',
  description:
    'Privacy Policy for Coach Josh Official explaining how we collect, use, and protect your personal data across our boxing training platform and digital products.',
};

export default function PrivacyPage() {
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
            Privacy <span className="text-[#c9a747]">Policy</span>
          </h1>
          <div className="mt-2 h-1 w-14 rounded-full bg-[#c9a747]" />
          <p className="text-sm text-[var(--text-muted)] mt-3">Last updated: April 2026</p>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-4xl mx-auto px-6 py-14">
        <div
          style={{ boxShadow: 'var(--card-shadow)' }}
          className="rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] p-7 sm:p-10 space-y-7 text-sm sm:text-base text-[var(--text-muted)] leading-relaxed"
        >
          <div>
            <h2
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-2xl font-normal uppercase tracking-wide text-[var(--text-primary)] mb-2"
            >
              Information We Collect
            </h2>
            <p>When you use Coach Josh Official, we collect:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>
                <strong className="text-[var(--text-primary)]">Account Information:</strong> Name, email address, and profile picture (via Clerk authentication)
              </li>
              <li>
                <strong className="text-[var(--text-primary)]">Payment Information:</strong> Processed securely through Stripe; we do not store credit card details
              </li>
              <li>
                <strong className="text-[var(--text-primary)]">Usage Data:</strong> Videos watched, workouts completed, progress metrics
              </li>
              <li>
                <strong className="text-[var(--text-primary)]">Device Information:</strong> Browser type, device type, and IP address
              </li>
            </ul>
          </div>

          <div>
            <h2
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-2xl font-normal uppercase tracking-wide text-[var(--text-primary)] mb-2"
            >
              How We Use Your Information
            </h2>
            <p>We use your information to:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Provide and personalize the Service</li>
              <li>Process payments and manage your subscription</li>
              <li>Track your training progress</li>
              <li>Send important updates about your account</li>
              <li>Improve our content and user experience</li>
            </ul>
          </div>

          <div>
            <h2
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-2xl font-normal uppercase tracking-wide text-[var(--text-primary)] mb-2"
            >
              Data Storage
            </h2>
            <p>Your data is stored securely using industry-standard encryption. We use:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>
                <strong className="text-[var(--text-primary)]">Clerk:</strong> For authentication and user management
              </li>
              <li>
                <strong className="text-[var(--text-primary)]">Stripe:</strong> For secure payment processing
              </li>
              <li>
                <strong className="text-[var(--text-primary)]">Vercel:</strong> For hosting and application delivery
              </li>
            </ul>
          </div>

          <div>
            <h2
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-2xl font-normal uppercase tracking-wide text-[var(--text-primary)] mb-2"
            >
              Third-Party Services
            </h2>
            <p>We integrate with third-party services that have their own privacy policies:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Clerk (authentication)</li>
              <li>Stripe (payments)</li>
              <li>Vercel (hosting &amp; analytics)</li>
              <li>Gumroad (digital course delivery)</li>
              <li>Calendly (scheduling)</li>
              <li>Discord (community)</li>
            </ul>
          </div>

          <div>
            <h2
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-2xl font-normal uppercase tracking-wide text-[var(--text-primary)] mb-2"
            >
              Cookies
            </h2>
            <p>We use cookies and local storage to:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Keep you signed in</li>
              <li>Remember your preferences (such as Light/Dark theme)</li>
              <li>Track workout progress locally</li>
              <li>Analyze site usage</li>
            </ul>
          </div>

          <div>
            <h2
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-2xl font-normal uppercase tracking-wide text-[var(--text-primary)] mb-2"
            >
              Your Rights
            </h2>
            <p>You have the right to:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Access your personal data</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your account and data</li>
              <li>Export your data</li>
              <li>Opt out of marketing communications</li>
            </ul>
            <p className="mt-3">
              To exercise any of these rights, email{' '}
              <a
                href="mailto:coachjoshofficial@playersclubllc.com"
                className="text-[var(--gold-text)] hover:text-[#c9a747] underline"
              >
                coachjoshofficial@playersclubllc.com
              </a>{' '}
              with the subject line &ldquo;Data Request&rdquo; and we will respond within 30 days.
            </p>
          </div>

          <div>
            <h2
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-2xl font-normal uppercase tracking-wide text-[var(--text-primary)] mb-2"
            >
              Data Retention
            </h2>
            <p>
              We retain your data for as long as your account is active. Upon account deletion, we remove personal data within 30 days, except where required by law.
            </p>
          </div>

          <div>
            <h2
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-2xl font-normal uppercase tracking-wide text-[var(--text-primary)] mb-2"
            >
              Children&apos;s Privacy
            </h2>
            <p>
              Our Service is not intended for users under 18 years of age. We do not knowingly collect personal information from minors.
            </p>
          </div>

          <div>
            <h2
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-2xl font-normal uppercase tracking-wide text-[var(--text-primary)] mb-2"
            >
              Changes to This Policy
            </h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of significant changes via email or through the Service.
            </p>
          </div>

          <div>
            <h2
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-2xl font-normal uppercase tracking-wide text-[var(--text-primary)] mb-2"
            >
              Contact Us
            </h2>
            <p>
              For privacy-related questions or requests, contact us at{' '}
              <a
                href="mailto:coachjoshofficial@playersclubllc.com"
                className="text-[var(--gold-text)] hover:text-[#c9a747] underline"
              >
                coachjoshofficial@playersclubllc.com
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
