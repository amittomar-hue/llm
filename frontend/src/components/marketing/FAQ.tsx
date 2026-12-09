"use client";

import { useState } from "react";

export const FAQ_ITEMS = [
  {
    question: "What is DMOOP?",
    answer:
      "DMOOP (Digital Marketing Operations & Optimization Platform) is an enterprise AI platform built for marketing teams. It covers the full marketing surface — SEO, Generative Engine Optimization (GEO), AI Engine Optimization (AEO), Account-Based Marketing (ABM), ad copy, and GTM strategy — all grounded in your brand voice and refreshed market intelligence.",
  },
  {
    question: "How does DMOOP differ from using ChatGPT or other general AI for marketing?",
    answer:
      "Unlike general-purpose AI assistants, DMOOP is purpose-built for marketing. It learns your brand voice from uploaded documents, connects to your CRM for deal context, scrapes 130+ marketing topics every 6 hours for real-time intelligence, and uses specialized AI models optimized for different marketing tasks. Every response is grounded in your brand identity, not generic output.",
  },
  {
    question: "What marketing channels does DMOOP support?",
    answer:
      "DMOOP supports SEO content strategy, Generative Engine Optimization (GEO) for AI-powered search engines, AI Engine Optimization (AEO) for brand visibility in LLMs, Account-Based Marketing (ABM), paid media ad copy (Google, Meta, LinkedIn), GTM strategy and positioning, brand voice scoring, and competitive intelligence analysis.",
  },
  {
    question: "How does the Brand Voice feature work?",
    answer:
      "Upload your brand documents — style guides, messaging frameworks, campaign briefs, or any marketing material. DMOOP extracts a comprehensive voice profile including tone, vocabulary, messaging pillars, and style patterns. This profile is applied to every response, ensuring all generated content aligns with your brand identity without manual prompt engineering.",
  },
  {
    question: "Can DMOOP integrate with my CRM?",
    answer:
      "Yes. DMOOP integrates with HubSpot and Zoho CRM. Once connected, the platform injects deal context, buyer personas, account data, and pipeline information into marketing responses. This enables hyper-personalized ABM content, context-aware messaging, and sales-aligned marketing output.",
  },
  {
    question: "How often is the market intelligence updated?",
    answer:
      "DMOOP scrapes and processes intelligence across 130+ marketing topics every 6 hours. This includes SEO algorithm updates, competitor activity, industry news, ad platform changes, and emerging marketing trends. The intelligence is automatically incorporated into your responses, so your marketing strategy stays current.",
  },
  {
    question: "Is there an API for custom integrations?",
    answer:
      "Yes. DMOOP provides a RESTful API that allows you to generate brand-grounded marketing content programmatically. Use it to power automated email campaigns, CMS-driven landing pages, ad copy generation pipelines, or any custom marketing workflow. API documentation is available at /docs/api.",
  },
  {
    question: "What AI models does DMOOP use?",
    answer:
      "DMOOP uses a multi-model architecture with five specialized tiers: Apex and Core for comprehensive marketing analysis, Pulse for fast drafts and brainstorming, Tuned for brand-specific responses, and Strategic for deep competitive analysis and GTM planning. The platform automatically selects the optimal model and falls back gracefully if any provider is unavailable.",
  },
  {
    question: "Is my brand data secure?",
    answer:
      "Brand documents, voice profiles, and CRM data are stored securely and isolated per account. Data is encrypted at rest and in transit. DMOOP does not use your brand data to train AI models. Each Brand Agent's knowledge base is private to your account and accessible only by authenticated users.",
  },
  {
    question: "How do I get started with DMOOP?",
    answer:
      "Sign up for a free account, upload your brand documents, and create your first Brand Agent in under 5 minutes. No credit card required. No model training or prompt engineering needed — DMOOP automatically extracts your brand voice and starts delivering grounded marketing intelligence immediately.",
  },
];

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
