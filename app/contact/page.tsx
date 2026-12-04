import { Metadata } from 'next';
import Link from 'next/link';
import { Mail, MessageCircle, ChevronLeft, ArrowUpRight } from 'lucide-react';
import Navigation from '@/components/layout/navigation';
import Footer from '@/components/layout/footer';

export const metadata: Metadata = {
  title: 'Contact | Coach Josh Official',
  description:
    'Get in touch with Coach Josh for questions about training programs, courses, 1-on-1 coaching, or general inquiries. Email or Discord support.',
  openGraph: {
    title: 'Contact Coach Josh',
    description:
      'Questions about training programs, courses, or coaching? Reach out via email or Discord.',
    images: ['/og-image.jpg'],
  },
};

export default function ContactPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact Coach Josh',
    url: 'https://www.coachjoshofficial.com/contact',
    description:
      'Get in touch with Coach Josh for questions about training programs, the Striking Blueprint, or general inquiries.',
    mainEntity: {
      '@type': 'Person',
      '@id': 'https://www.coachjoshofficial.com/#coach',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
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
              Contact <span className="text-[#c9a747]">Us</span>
            </h1>
            <div className="mt-2 h-1 w-14 rounded-full bg-[#c9a747]" />
            <p className="text-sm sm:text-base text-[var(--text-muted)] mt-3">
              Got questions? We&apos;ve got answers.
            </p>
          </div>
        </section>

        {/* Content */}
        <section className="max-w-4xl mx-auto px-6 py-14">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Contact Options */}
            <div className="space-y-6">
              <div
                style={{ boxShadow: 'var(--card-shadow)' }}
                className="rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] p-6 hover:border-[#c9a747]/50 transition-colors"
              >
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--gold-badge-border)] bg-[var(--bg-subtle)] text-[var(--gold-text)]">
                    <Mail size={20} />
                  </div>
                  <h2
                    style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                    className="font-display text-2xl font-normal uppercase tracking-wide text-[var(--text-primary)]"
                  >
                    Email Support
                  </h2>
                </div>
                <p className="text-sm text-[var(--text-muted)] mb-4 leading-relaxed">
                  For billing questions, technical issues, partnerships, or general inquiries.
                </p>
                <a
                  href="mailto:coachjoshofficial@playersclubllc.com"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--gold-text)] hover:text-[#c9a747] break-all transition-colors"
                >
                  coachjoshofficial@playersclubllc.com <ArrowUpRight size={14} className="shrink-0" />
                </a>
              </div>

              <div
                style={{ boxShadow: 'var(--card-shadow)' }}
                className="rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] p-6 hover:border-[#c9a747]/50 transition-colors"
              >
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#c9a747] text-[#010101]">
                    <MessageCircle size={20} />
                  </div>
                  <h2
                    style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                    className="font-display text-2xl font-normal uppercase tracking-wide text-[var(--text-primary)]"
                  >
                    Discord Community
                  </h2>
                </div>
                <p className="text-sm text-[var(--text-muted)] mb-5 leading-relaxed">
                  Join our training Discord for real-time help from Coach Josh and the community.
                </p>
                <a
                  href="https://discord.gg/Vhygw7DpVM"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#c9a747] px-6 py-2.5 text-xs font-bold uppercase tracking-wide text-[#010101] hover:bg-[#efd689] transition-colors"
                >
                  Join Discord <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            {/* FAQ */}
            <div
              style={{ boxShadow: 'var(--card-shadow)' }}
              className="rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] p-6"
            >
              <h2
                style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                className="font-display text-2xl font-normal uppercase tracking-wide text-[var(--text-primary)] mb-5 border-b border-[var(--border-subtle)] pb-3"
              >
                Common Questions
              </h2>
              <div className="space-y-5">
                <div>
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                    How do I cancel my subscription?
                  </h3>
                  <p className="text-sm text-[var(--text-muted)] mt-1 leading-relaxed">
                    You can cancel anytime from your account settings. Email us if you need help.
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                    Can I get a refund?
                  </h3>
                  <p className="text-sm text-[var(--text-muted)] mt-1 leading-relaxed">
                    Yes! See our{' '}
                    <Link href="/refunds" className="text-[var(--gold-text)] hover:text-[#c9a747] underline">
                      Refund Policy
                    </Link>{' '}
                    for details.
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                    How do I access the Blueprint?
                  </h3>
                  <p className="text-sm text-[var(--text-muted)] mt-1 leading-relaxed">
                    After purchasing, log in and visit{' '}
                    <Link href="/blueprint" className="text-[var(--gold-text)] hover:text-[#c9a747] underline">
                      My Training
                    </Link>
                    .
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                    Response time?
                  </h3>
                  <p className="text-sm text-[var(--text-muted)] mt-1 leading-relaxed">
                    We typically respond within 24-48 hours. Discord is faster for quick questions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}
