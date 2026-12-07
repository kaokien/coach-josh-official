'use client';

import React, { useState } from 'react';
import { Mail, Copy, Check, FileDown, ArrowDown } from 'lucide-react';

const PARTNER_EMAIL = 'coachjoshofficial@playersclubllc.com';

export function CopyEmailButton({ className = '' }: { className?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PARTNER_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PARTNER_EMAIL}?subject=Partnership%20Inquiry`;
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] px-5 py-3 text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:border-[#c9a747] hover:text-[var(--gold-text)] transition-colors ${className}`}
    >
      {copied ? (
        <>
          <Check size={15} className="text-[#c9a747]" />
          <span>Email Copied</span>
        </>
      ) : (
        <>
          <Copy size={15} className="text-[#c9a747]" />
          <span>Copy Email</span>
        </>
      )}
    </button>
  );
}

export function MediaKitHeroActions() {
  const handlePrintPdf = () => {
    window.print();
  };

  return (
    <div className="flex flex-wrap items-center gap-3 no-print">
      <a
        href="#inquire"
        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#c9a747] px-6 py-3 text-xs sm:text-sm font-bold uppercase tracking-wide text-[#010101] hover:bg-[#efd689] transition-colors"
      >
        <Mail size={15} />
        Start a Campaign Brief
        <ArrowDown size={14} />
      </a>

      <button
        type="button"
        onClick={handlePrintPdf}
        className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] px-5 py-3 text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:border-[#c9a747] hover:text-[var(--gold-text)] transition-colors"
      >
        <FileDown size={15} className="text-[#c9a747]" />
        Save PDF Media Kit
      </button>

      <CopyEmailButton />
    </div>
  );
}
