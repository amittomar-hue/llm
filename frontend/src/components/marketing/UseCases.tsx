const USE_CASES = [
  {
    title: "SEO Content Strategy",
    description:
      "Generate keyword-targeted briefs, topic clusters, and long-form content that ranks — all grounded in your brand voice and competitive landscape.",
    tags: ["Keyword Research", "Content Briefs", "Topic Clusters"],
  },
  {
    title: "Generative Engine Optimization",
    description:
      "Optimize content for AI-powered search engines like Google AI Overviews, Perplexity, and ChatGPT Search. Structure answers that get cited in AI responses.",
    tags: ["GEO", "AI Overviews", "Citation Optimization"],
  },
  {
    title: "AI Engine Optimization",
    description:
      "Ensure your brand appears in AI-generated answers. DMOOP analyzes how LLMs see your brand and helps you optimize for AI visibility across all major models.",
    tags: ["AEO", "Brand Visibility", "LLM Presence"],
  },
  {
    title: "Account-Based Marketing",
    description:
      "CRM-connected playbooks that personalize messaging per account, buying stage, and persona. Turn deal context into compelling outreach at scale.",
    tags: ["ABM", "Personalization", "CRM Context"],
  },
  {
    title: "Ad Copy & Creative",
    description:
      "Generate on-brand ad copy for Google Ads, Meta, LinkedIn, and programmatic — with A/B variants, character-count compliance, and brand voice scoring.",
    tags: ["Paid Media", "A/B Variants", "Brand Voice"],
  },
  {
    title: "GTM Strategy",
    description:
      "Build comprehensive go-to-market plans with competitive positioning, ICP definition, channel strategy, and messaging frameworks — in minutes, not weeks.",
    tags: ["Go-to-Market", "Positioning", "ICP"],
  },
];

export function UseCases() {
  return (
    <section id="use-cases" className="scroll-mt-16 px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl" style={{ color: "var(--DMOOP-text-primary)" }}>
            One platform, every marketing channel
          </h2>
          <p className="mt-4 text-base leading-relaxed sm:text-lg" style={{ color: "var(--DMOOP-text-secondary)" }}>
            From search engine optimization to generative AI visibility — DMOOP covers
            the channels that drive pipeline today and tomorrow.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {USE_CASES.map((uc) => (
            <article
              key={uc.title}
              className="DMOOP-card flex flex-col px-6 py-7"
            >
              <h3 className="text-lg font-bold" style={{ color: "var(--DMOOP-text-primary)" }}>
                {uc.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed" style={{ color: "var(--DMOOP-text-secondary)" }}>
                {uc.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {uc.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full px-2.5 py-0.5 text-xs font-medium"
                    style={{
                      background: "var(--DMOOP-accent-soft)",
                      color: "var(--DMOOP-accent)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
