import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden px-4 pb-16 pt-16 sm:px-6 sm:pb-24 sm:pt-24">
      {/* Subtle gradient backdrop */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(193,74,42,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="mx-auto max-w-4xl text-center">
        <p
          className="mb-4 inline-block rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest"
          style={{
            background: "var(--DMOOP-accent-soft)",
            color: "var(--DMOOP-accent)",
          }}
        >
          Enterprise Marketing Intelligence
        </p>

        <h1
          className="text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl"
          style={{ color: "var(--DMOOP-text-primary)" }}
        >
          Marketing intelligence,{" "}
          <span
            style={{
              backgroundImage: "var(--DMOOP-gradient-accent)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            fine-tuned for your brand
          </span>
        </h1>

        <p
          className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed sm:text-xl"
          style={{ color: "var(--DMOOP-text-secondary)" }}
        >
          DMOOP is the AI platform for the full marketing surface &mdash; SEO, AEO, GEO,
          ABM, ad copy, and GTM strategy. Upload your brand documents, create a Brand Agent,
          and get answers grounded in 130+ marketing topics refreshed every 6&nbsp;hours.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/signup"
            className="DMOOP-btn-primary rounded-xl px-8 py-3.5 text-base font-semibold"
          >
            Start Free
          </Link>
          <Link
            href="#features"
            className="rounded-xl border px-8 py-3.5 text-base font-semibold transition-colors hover:border-[var(--DMOOP-accent)]"
            style={{
              borderColor: "var(--DMOOP-border-soft)",
              color: "var(--DMOOP-text-primary)",
            }}
          >
            Explore Features
          </Link>
        </div>
      </div>
    </section>
  );
}
