import Link from "next/link";

const COLUMNS = [
  {
    heading: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "Use Cases", href: "#use-cases" },
      { label: "API Docs", href: "/docs/api" },
      { label: "Sign In", href: "/signin" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "FAQ", href: "#faq" },
      { label: "How It Works", href: "#how-it-works" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
  {
    heading: "Marketing Channels",
    links: [
      { label: "SEO Strategy", href: "#use-cases" },
      { label: "GEO Optimization", href: "#use-cases" },
      { label: "AEO & AI Visibility", href: "#use-cases" },
      { label: "Account-Based Marketing", href: "#use-cases" },
    ],
  },
];

export function MarketingFooter() {
  return (
    <footer
      className="border-t px-4 pb-8 pt-14 sm:px-6"
      style={{ borderColor: "var(--DMOOP-border-soft)" }}
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand column */}
          <div>
            <Link href="/" className="flex items-center gap-2.5 font-heading text-lg font-bold tracking-tight">
              <span
                className="flex h-7 w-7 items-center justify-center rounded-lg text-xs font-extrabold text-white"
                style={{ background: "var(--DMOOP-gradient-accent)" }}
                aria-hidden="true"
              >
                d
              </span>
              <span style={{ color: "var(--DMOOP-text-primary)" }}>DMOOP</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed" style={{ color: "var(--DMOOP-text-secondary)" }}>
              Enterprise marketing intelligence, fine-tuned for your brand.
              Covering SEO, GEO, AEO, ABM, and every channel that drives pipeline.
            </p>
          </div>

          {/* Link columns */}
          {COLUMNS.map((col) => (
            <div key={col.heading}>
              <h3 className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--DMOOP-text-tertiary)" }}>
                {col.heading}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm transition-colors hover:text-[var(--DMOOP-accent)]"
                      style={{ color: "var(--DMOOP-text-secondary)" }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className="mt-12 flex flex-col items-center justify-between gap-4 border-t pt-6 text-xs sm:flex-row"
          style={{
            borderColor: "var(--DMOOP-border-soft)",
            color: "var(--DMOOP-text-tertiary)",
          }}
        >
          <p>&copy; {new Date().getFullYear()} DMOOP. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="transition-colors hover:text-[var(--DMOOP-accent)]">Privacy</Link>
            <Link href="/terms" className="transition-colors hover:text-[var(--DMOOP-accent)]">Terms</Link>
            <Link href="/docs/api" className="transition-colors hover:text-[var(--DMOOP-accent)]">API</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
