import { Metadata } from 'next';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import Navigation from '@/components/layout/navigation';
import Footer from '@/components/layout/footer';

export const metadata: Metadata = {
  title: 'Terms of Service | Coach Josh Official',
  description:
    'Terms of Service for Coach Josh Official covering digital product purchases, the Striking Blueprint, coaching, and platform usage policies.',
};

export default function TermsPage() {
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
            Terms of <span className="text-[#c9a747]">Service</span>
          </h1>
          <div className="mt-2 h-1 w-14 rounded-full bg-[#c9a747]" />
          <p className="text-sm text-[var(--text-muted)] mt-3">Last updated: January 2026</p>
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
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing and using Coach Josh Official (&quot;the Service&quot;), you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the Service.
            </p>
          </div>

          <div>
            <h2
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-2xl font-normal uppercase tracking-wide text-[var(--text-primary)] mb-2"
            >
              2. Description of Service
            </h2>
            <p>Coach Josh Official provides online boxing training content, including but not limited to:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Video tutorials and technique breakdowns</li>
              <li>Audio-guided workout sessions</li>
              <li>Breathwork and mental training exercises</li>
              <li>1-on-1 coaching and film review</li>
              <li>Community access via Discord</li>
            </ul>
          </div>

          <div>
            <h2
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-2xl font-normal uppercase tracking-wide text-[var(--text-primary)] mb-2"
            >
              3. Subscription and Billing
            </h2>
            <p>
              Recurring coaching memberships are billed monthly. You authorize us to charge your payment method on file for each billing cycle until you cancel. Prices are subject to change with 30 days notice.
            </p>
          </div>

          <div>
            <h2
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-2xl font-normal uppercase tracking-wide text-[var(--text-primary)] mb-2"
            >
              4. User Responsibilities
            </h2>
            <p>You agree to:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Provide accurate account information</li>
              <li>Not share your login credentials</li>
              <li>Not redistribute or resell our content</li>
              <li>Use the Service at your own risk</li>
              <li>Consult a physician before starting any exercise program</li>
            </ul>
          </div>

          <div>
            <h2
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-2xl font-normal uppercase tracking-wide text-[var(--text-primary)] mb-2"
            >
              5. Health Disclaimer
            </h2>
            <p>
              The content provided is for educational purposes only and is not a substitute for professional medical advice. Boxing and combat sports carry inherent risks of injury. By using this Service, you acknowledge these risks and take full responsibility for your physical health and safety.
            </p>
          </div>

          <div>
            <h2
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-2xl font-normal uppercase tracking-wide text-[var(--text-primary)] mb-2"
            >
              6. Intellectual Property
            </h2>
            <p>
              All content, including videos, audio, text, graphics, and software, is the property of Coach Josh Official and is protected by copyright laws. Unauthorized reproduction or distribution is prohibited.
            </p>
          </div>

          <div>
            <h2
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-2xl font-normal uppercase tracking-wide text-[var(--text-primary)] mb-2"
            >
              7. Termination
            </h2>
            <p>
              We reserve the right to terminate or suspend your account at our discretion, without notice, for conduct that we believe violates these Terms or is harmful to other users.
            </p>
          </div>

          <div>
            <h2
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-2xl font-normal uppercase tracking-wide text-[var(--text-primary)] mb-2"
            >
              8. Limitation of Liability
            </h2>
            <p>
              Coach Josh Official shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of the Service.
            </p>
          </div>

          <div>
            <h2
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-2xl font-normal uppercase tracking-wide text-[var(--text-primary)] mb-2"
            >
              9. Changes to Terms
            </h2>
            <p>
              We may update these Terms from time to time. Continued use of the Service after changes constitutes acceptance of the new Terms.
            </p>
          </div>

          <div>
            <h2
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-2xl font-normal uppercase tracking-wide text-[var(--text-primary)] mb-2"
            >
              10. Contact
            </h2>
            <p>
              For questions about these Terms, please contact us at{' '}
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
