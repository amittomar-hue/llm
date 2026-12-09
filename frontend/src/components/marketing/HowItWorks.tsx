const STEPS = [
  {
    step: "01",
    title: "Upload your brand documents",
    description:
      "PDFs, style guides, messaging frameworks, campaign briefs — DMOOP ingests them, extracts your brand voice profile, and builds a searchable knowledge base.",
  },
  {
    step: "02",
    title: "Create your Brand Agent",
    description:
      "Name your agent, choose its model tier, and connect your CRM. The agent combines your voice profile, brand docs, CRM context, and live market intel into one unified context.",
  },
  {
    step: "03",
    title: "Get grounded marketing intelligence",
    description:
      "Ask anything — SEO strategy, competitor analysis, GEO-optimized content, ABM playbooks. Every answer is grounded in your brand, your data, and the latest market trends.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-16 px-4 py-20 sm:px-6 sm:py-28"
      style={{ background: "var(--DMOOP-bg-elev)" }}
    >
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl" style={{ color: "var(--DMOOP-text-primary)" }}>
            From zero to brand-grounded AI in minutes
          </h2>
          <p className="mt-4 text-base leading-relaxed sm:text-lg" style={{ color: "var(--DMOOP-text-secondary)" }}>
            Three steps. No model training. No prompt engineering. Just your brand, your data, your intelligence.
          </p>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <div key={s.step} className="relative">
              {/* Connecting line (desktop) */}
              {i < STEPS.length - 1 && (
                <div
                  className="absolute right-0 top-8 hidden h-0.5 w-full translate-x-1/2 md:block"
                  style={{ background: "var(--DMOOP-border-soft)" }}
                  aria-hidden="true"
                />
              )}
              <div className="relative">
                <span
                  className="flex h-14 w-14 items-center justify-center rounded-2xl text-lg font-extrabold text-white"
                  style={{ background: "var(--DMOOP-gradient-accent)" }}
                >
                  {s.step}
                </span>
                <h3 className="mt-5 text-lg font-bold" style={{ color: "var(--DMOOP-text-primary)" }}>
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--DMOOP-text-secondary)" }}>
                  {s.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
