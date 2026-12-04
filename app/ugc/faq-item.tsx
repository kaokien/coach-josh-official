'use client';

import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

export default function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      style={{ boxShadow: 'var(--card-shadow)' }}
      className="overflow-hidden rounded-2xl border border-[var(--border-card)] bg-[var(--bg-card)] transition-colors hover:border-[#c9a747]/50"
    >
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
      >
        <span
          style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
          className="font-display text-xl sm:text-2xl font-normal uppercase tracking-wide text-[var(--text-primary)] pr-6"
        >
          {question}
        </span>
        <div
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
            isOpen
              ? 'border-[#c9a747] bg-[#c9a747] text-[#010101]'
              : 'border-[var(--border-card)] bg-[var(--bg-subtle)] text-[var(--gold-text)]'
          }`}
        >
          {isOpen ? <Minus size={16} /> : <Plus size={16} />}
        </div>
      </button>

      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-96 opacity-100 border-t border-[var(--border-subtle)]' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-6 py-5 text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
          {answer}
        </div>
      </div>
    </div>
  );
}
