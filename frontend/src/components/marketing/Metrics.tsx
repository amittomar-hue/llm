const STATS = [
  { value: "130+", label: "Marketing topics covered" },
  { value: "6 hr", label: "Intel refresh cycle" },
  { value: "5", label: "Specialized AI models" },
  { value: "24/7", label: "Always-on intelligence" },
];

export function Metrics() {
  return (
    <section className="border-y border-[var(--DMOOP-border-soft)] bg-white/60 py-10" aria-label="Key metrics">
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 px-4 sm:px-6 lg:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} className="text-center">
            <p className="text-3xl font-extrabold tracking-tight sm:text-4xl" style={{ color: "var(--DMOOP-accent)" }}>
              {s.value}
            </p>
            <p className="mt-1 text-sm font-medium" style={{ color: "var(--DMOOP-text-secondary)" }}>
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
