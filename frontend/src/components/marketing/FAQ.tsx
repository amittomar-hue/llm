"use client";

import { useState } from "react";
import { FAQ_ITEMS } from "@/lib/faq-data";

export function FAQ() {
  return (
    <section
      id="faq"
      className="scroll-mt-16 px-4 py-20 sm:px-6 sm:py-28"
      style={{ background: "var(--DMOOP-bg-elev)" }}
    >
      <div className="mx-auto max-w-3xl">
        <h2
          className="text-center text-3xl font-extrabold tracking-tight sm:text-4xl"
          style={{ color: "var(--DMOOP-text-primary)" }}
        >
          Frequently asked questions
        </h2>
        <p
          className="mt-4 text-center text-base leading-relaxed sm:text-lg"
          style={{ color: "var(--DMOOP-text-secondary)" }}
        >
          Everything you need to know about DMOOP and enterprise marketing intelligence.
        </p>

        <div className="mt-12 space-y-3">
          {FAQ_ITEMS.map((item) => (
            <FAQItem key={item.question} question={item.question} answer={item.answer} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="rounded-xl border transition-colors"
      style={{
        borderColor: open ? "rgba(193,74,42,0.25)" : "var(--DMOOP-border-soft)",
        background: "var(--DMOOP-bg-app)",
      }}
    >
      <button
        className="flex w-full items-center justify-between px-5 py-4 text-left"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span className="pr-4 text-sm font-semibold sm:text-base" style={{ color: "var(--DMOOP-text-primary)" }}>
          {question}
        </span>
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className="shrink-0 transition-transform duration-200"
          style={{
            color: "var(--DMOOP-text-tertiary)",
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
          }}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      {open && (
        <div className="px-5 pb-4">
          <p className="text-sm leading-relaxed" style={{ color: "var(--DMOOP-text-secondary)" }}>
            {answer}
          </p>
        </div>
      )}
    </div>
  );
}
