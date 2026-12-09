"use client";

import { useState } from "react";
import Link from "next/link";

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Use Cases", href: "#use-cases" },
  { label: "FAQ", href: "#faq" },
  { label: "API Docs", href: "/docs/api" },
];

export function MarketingHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 DMOOP-glass border-b border-[var(--DMOOP-border-soft)]">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6" aria-label="Main">
        <Link href="/" className="flex items-center gap-2.5 font-heading text-xl font-bold tracking-tight" aria-label="DMOOP home">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg text-sm font-extrabold text-white"
            style={{ background: "var(--DMOOP-gradient-accent)" }}
            aria-hidden="true"
          >
            d
          </span>
          <span style={{ color: "var(--DMOOP-text-primary)" }}>DMOOP</span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-6 text-sm font-medium md:flex" style={{ color: "var(--DMOOP-text-secondary)" }}>
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="transition-colors hover:text-[var(--DMOOP-accent)]">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/signin"
            className="rounded-lg px-4 py-2 text-sm font-medium transition-colors"
            style={{ color: "var(--DMOOP-text-secondary)" }}
          >
            Sign In
          </Link>
          <Link href="/signup" className="DMOOP-btn-primary rounded-lg px-5 py-2 text-sm font-semibold">
            Get Started Free
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="flex h-9 w-9 items-center justify-center rounded-lg md:hidden"
          style={{ color: "var(--DMOOP-text-primary)" }}
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-[var(--DMOOP-border-soft)] px-4 pb-5 pt-3 md:hidden">
          <ul className="space-y-3 text-sm font-medium" style={{ color: "var(--DMOOP-text-secondary)" }}>
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setOpen(false)} className="block py-1">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-col gap-2">
            <Link href="/signin" className="rounded-lg border border-[var(--DMOOP-border-soft)] px-4 py-2 text-center text-sm font-medium">
              Sign In
            </Link>
            <Link href="/signup" className="DMOOP-btn-primary rounded-lg px-4 py-2 text-center text-sm font-semibold">
              Get Started Free
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
