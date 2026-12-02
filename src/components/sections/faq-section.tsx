'use client';

import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const FAQItem = ({ question, answer }: { question: string; answer: string }) => {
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
};

const FAQSection = () => {
  const faqs = [
    {
      question: 'Do I need any equipment?',
      answer:
        "No. You can start with zero equipment. Shadowboxing is the foundation of all movement. As you progress, a heavy bag or slip bag can help, but they aren't required to build elite mechanics.",
    },
    {
      question: "I've never boxed before. Is this for me?",
      answer:
        "Yes. In fact, it's better if you're a beginner because you don't have bad habits to unlearn. We build your fundamentals from the ground up, the right way.",
    },
    {
      question: 'How is this different from YouTube tutorials?',
      answer:
        "YouTube gives you random moves without context. My program gives you a structured system where Step 1 leads to Step 2. Plus, you join a community for feedback so you know you're doing it right.",
    },
    {
      question: "What if I can't keep up with the schedule?",
      answer:
        'The courses are self-paced with lifetime access. Train on your own time and stay consistent.',
    },
    {
      question: 'Is there a refund policy?',
      answer:
        "We stand by our training. If you do the work and don't see results, reach out to us.",
    },
  ];

  return (
    <section className="relative border-b border-[var(--border-subtle)] bg-[var(--bg-section-alt)] px-6 py-24 md:px-12 transition-colors duration-200">
      <div className="mx-auto max-w-3xl">
        <div className="mb-12 text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--gold-badge-border)] bg-[var(--gold-badge-bg)] px-4 py-1 text-xs font-semibold text-[var(--gold-text)]">
            Answers
          </div>
          <h2
            style={{ fontFamily: "var(--font-bebas), 'Bebas Neue', sans-serif" }}
            className="font-display text-5xl md:text-6xl font-normal uppercase tracking-wide text-[var(--text-primary)]"
          >
            Frequently Asked <span className="text-[#c9a747]">Questions</span>
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <FAQItem key={index} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
