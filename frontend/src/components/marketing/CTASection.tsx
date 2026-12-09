import Link from "next/link";

export function CTASection() {
  return (
    <section className="px-4 py-20 sm:px-6 sm:py-28">
      <div
        className="mx-auto max-w-4xl rounded-3xl px-6 py-14 text-center sm:px-12 sm:py-20"
        style={{
          background: "var(--DMOOP-gradient-accent)",
          boxShadow: "var(--DMOOP-shadow-accent)",
        }}
      >
        <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Ready to transform your marketing with AI?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
          Join marketing teams using DMOOP to generate brand-grounded content,
          track competitive intelligence, and optimize across every channel.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/signup"
            className="rounded-xl bg-white px-8 py-3.5 text-base font-semibold transition-all hover:-translate-y-0.5"
            style={{ color: "var(--DMOOP-accent)" }}
          >
            Get Started Free
          </Link>
          <Link
            href="/docs/api"
            className="rounded-xl border border-white/30 px-8 py-3.5 text-base font-semibold text-white transition-all hover:border-white/60"
          >
            Read the API Docs
          </Link>
        </div>
      </div>
    </section>
  );
}
