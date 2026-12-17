"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "Which school boards are supported?",
    a: "Vidhwan Labs supports CBSE, ICSE, and State Board students. Pick your board, class, and subject to see matching lessons and practice.",
  },
  {
    q: "How can teachers use this with their classes?",
    a: "Teachers can align reading passages, vocabulary lists, grammar drills, and diagrams directly to what they are teaching in class.",
  },
  {
    q: "Does it work well on phones and slower connections?",
    a: "Yes. Every page is kept lightweight so students can learn comfortably on phones, tablets, and laptops.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2
          id="faq-heading"
          className="text-2xl font-bold tracking-tight text-[var(--vl-navy)] sm:text-3xl"
        >
          Frequently asked questions
        </h2>

        <div className="mt-8 divide-y divide-[var(--vl-border)] border-t border-b border-[var(--vl-border)]">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex min-h-[54px] w-full items-center justify-between gap-4 py-4 text-left text-sm font-semibold text-[var(--vl-navy)] transition-colors duration-200 hover:text-[var(--vl-accent)] sm:text-base"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[var(--vl-accent)] transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="vl-panel-reveal pb-5 text-sm leading-relaxed text-[var(--vl-muted)]">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
