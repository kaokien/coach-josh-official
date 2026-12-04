import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, MapPin, Phone, Mail } from 'lucide-react';
import Navigation from '@/components/layout/navigation';
import Footer from '@/components/layout/footer';

export const metadata = {
  title: 'Class Schedule | Coach Josh Official',
  description:
    'View the full weekly boxing class schedule for kids, teens, and adults. Classes run Mon-Sat in Hamden, CT. First 7 days free.',
  openGraph: {
    title: 'Boxing Class Schedule | Coach Josh Official',
    description: 'Kids, teens, and adult boxing classes Mon-Sat in Hamden, CT. First 7 days free.',
    images: ['/og-image.jpg'],
  },
};

export default function SchedulePage() {
  const tableData = [
    {
      time: '10AM-11AM',
      mon: { text: 'NO CLASS', type: 'muted' },
      tues: { text: 'NO CLASS', type: 'muted' },
      wed: { text: 'NO CLASS', type: 'muted' },
      thurs: { text: 'NO CLASS', type: 'muted' },
      fri: { text: 'NO CLASS', type: 'muted' },
      sat: { text: 'ADULTS &\nTEENS', type: 'adults' },
    },
    {
      time: '5PM-6PM',
      mon: { text: 'KIDS CLASS', type: 'kids' },
      tues: { text: 'NO CLASS', type: 'muted' },
      wed: { text: 'KIDS CLASS', type: 'kids' },
      thurs: { text: 'NO CLASS', type: 'muted' },
      fri: { text: 'KIDS CLASS', type: 'kids' },
      sat: { text: 'NO CLASS', type: 'muted' },
    },
    {
      time: '6PM-7:30PM',
      mon: { text: 'NO CLASS', type: 'muted' },
      tues: { text: 'NO CLASS', type: 'muted' },
      wed: { text: 'NO CLASS', type: 'muted' },
      thurs: { text: 'NO CLASS', type: 'muted' },
      fri: { text: 'ADULTS &\nTEENS', type: 'adults' },
      sat: { text: 'NO CLASS', type: 'muted' },
    },
    {
      time: '7:30PM-9PM',
      mon: { text: 'ADULTS &\nTEENS', type: 'adults' },
      tues: { text: 'ADULTS &\nTEENS', type: 'adults' },
      wed: { text: 'ADULTS &\nTEENS', type: 'adults' },
      thurs: { text: 'ADULTS &\nTEENS', type: 'adults' },
      fri: { text: 'OPEN GYM', type: 'open' },
      sat: { text: 'NO CLASS', type: 'muted' },
    },
  ];

  const getCellBadge = (type: string) => {
    if (type === 'adults') {
      return 'inline-block rounded-lg bg-[#c9a747] px-2.5 py-1.5 text-xs font-bold uppercase tracking-wide text-[#010101] whitespace-pre-wrap';
    }
    if (type === 'kids') {
      return 'inline-block rounded-lg border border-[var(--gold-badge-border)] bg-[var(--gold-badge-bg)] px-2.5 py-1.5 text-xs font-bold uppercase tracking-wide text-[var(--gold-text)] whitespace-pre-wrap';
    }
    if (type === 'open') {
      return 'inline-block rounded-lg border border-[var(--border-card)] bg-[var(--bg-subtle)] px-2.5 py-1.5 text-xs font-bold uppercase tracking-wide text-[var(--text-primary)] whitespace-pre-wrap';
    }
    return 'text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]/50';
  };

  return (
    <main
      id="main-content"
      style={{ fontFamily: "var(--font-barlow), 'Barlow', sans-serif" }}
      className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)] transition-colors duration-200 selection:bg-[#c9a747] selection:text-[#010101]"
    >
      <Navigation />

      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-28 pb-20">
        <div className="mb-6 no-print">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] hover:text-[var(--gold-text)] transition-colors"
          >
            <ChevronLeft size={15} />
            Back to Home
          </Link>
        </div>

        <div
          style={{ boxShadow: 'var(--card-shadow)' }}
          className="rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] p-6 sm:p-10"
        >
          {/* Header */}
          <div className="text-center mb-8">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--gold-badge-border)] bg-[var(--gold-badge-bg)] px-4 py-1 text-xs font-semibold text-[var(--gold-text)]">
              First 7 Days Free · Hamden, CT
            </div>
            <h1
              style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
              className="font-display text-5xl sm:text-6xl md:text-7xl font-normal uppercase leading-none tracking-wide text-[var(--text-primary)]"
            >
              Boxing Class <span className="text-[#c9a747]">Schedule</span>
            </h1>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              Train in person with @coachjoshofficial
            </p>

            <div className="mt-5 flex flex-wrap justify-center items-center gap-x-6 gap-y-2 text-xs font-medium text-[var(--text-muted)] border-y border-[var(--border-subtle)] py-3.5">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={13} className="text-[#c9a747]" /> 55 Connelly Rd, Hamden, CT
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Phone size={13} className="text-[#c9a747]" /> (203) 248-2274
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Mail size={13} className="text-[#c9a747]" /> coachjoshofficial@playersclubllc.com
              </span>
            </div>
          </div>

          {/* Schedule Table */}
          <div className="w-full overflow-x-auto rounded-xl border border-[var(--border-card)]">
            <table className="w-full border-collapse min-w-[680px] table-fixed">
              <thead>
                <tr className="bg-[var(--bg-subtle)] border-b border-[var(--border-card)]">
                  <th className="w-[14%] p-3 text-center text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Time
                  </th>
                  {['Mon', 'Tues', 'Wed', 'Thurs', 'Fri', 'Sat'].map((day) => (
                    <th
                      key={day}
                      style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                      className="w-[14.3%] p-3 text-center font-display text-xl sm:text-2xl font-normal uppercase tracking-wide text-[var(--text-primary)] border-l border-[var(--border-subtle)]"
                    >
                      {day}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {tableData.map((row) => (
                  <tr key={row.time}>
                    <td className="p-3 text-center align-middle text-xs sm:text-sm font-bold text-[var(--gold-text)] whitespace-nowrap bg-[var(--bg-subtle)]/50">
                      {row.time}
                    </td>
                    {[row.mon, row.tues, row.wed, row.thurs, row.fri, row.sat].map((cell, idx) => (
                      <td
                        key={idx}
                        className="p-3 text-center align-middle h-20 sm:h-24 border-l border-[var(--border-subtle)]"
                      >
                        <span className={getCellBadge(cell.type)}>{cell.text}</span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Legend & QR Code */}
          <div className="mt-8 pt-6 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row justify-between items-center gap-6">
            <div className="space-y-2.5 text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-2.5 text-sm">
                <span className="h-3 w-3 rounded-full bg-[#c9a747]" />
                <span className="font-semibold text-[var(--text-primary)]">Adults &amp; Teens:</span>
                <span className="text-[var(--text-muted)]">11 yrs+</span>
              </div>
              <div className="flex items-center justify-center sm:justify-start gap-2.5 text-sm">
                <span className="h-3 w-3 rounded-full border border-[#c9a747] bg-[#c9a747]/20" />
                <span className="font-semibold text-[var(--text-primary)]">Kids Class:</span>
                <span className="text-[var(--text-muted)]">6-11 yrs</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right">
                <p
                  style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
                  className="font-display text-2xl font-normal uppercase tracking-wide text-[var(--text-primary)]"
                >
                  Scan to Join
                </p>
                <p className="text-xs text-[var(--text-muted)]">Claim 7 days free</p>
              </div>
              <div className="w-24 h-24 rounded-xl border border-[var(--border-card)] p-1.5 bg-white relative shrink-0">
                <Image
                  src="/qr-code.png"
                  alt="Scan code to claim 7 days free"
                  fill
                  className="object-contain p-1.5"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
