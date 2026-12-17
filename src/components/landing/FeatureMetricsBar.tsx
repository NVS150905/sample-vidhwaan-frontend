const METRICS = [
  { value: "6", label: "Focused learning studios" },
  { value: "3+", label: "Curriculum boards supported" },
  { value: "Classes 1–12", label: "Built for every stage" },
  { value: "Any device", label: "Phone, tablet & desktop" },
];

export function FeatureMetricsBar() {
  return (
    <section
      aria-label="Platform highlights"
      className="border-b border-[var(--vl-border)] bg-white py-8"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 sm:px-6 md:grid-cols-4 lg:px-8">
        {METRICS.map((item) => (
          <div key={item.label} className="border-l-2 border-[var(--vl-accent-bright)] pl-3.5">
            <p className="text-xl font-bold text-[var(--vl-navy)] sm:text-2xl">
              {item.value}
            </p>
            <p className="mt-0.5 text-xs text-[var(--vl-muted)] sm:text-sm">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
