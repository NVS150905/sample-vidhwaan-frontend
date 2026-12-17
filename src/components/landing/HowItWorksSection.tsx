import { HOW_IT_WORKS_STEPS } from "./landing.data";

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-heading"
      className="border-b border-[var(--vl-border)] bg-[var(--vl-surface)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2
            id="how-heading"
            className="text-2xl font-bold tracking-tight text-[var(--vl-navy)] sm:text-3xl"
          >
            How it works
          </h2>
          <p className="mt-2 text-sm text-[var(--vl-muted)] sm:text-base">
            Simple setup for both students learning at home and teachers guiding a classroom.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <div
              key={step.stepNumber}
              className="group rounded-xl border border-[var(--vl-border)] bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[var(--vl-accent-border)] hover:shadow-md"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--vl-accent)] text-sm font-bold text-white transition-transform duration-200 group-hover:scale-105">
                {step.stepNumber}
              </span>
              <h3 className="mt-4 text-base font-semibold text-[var(--vl-navy)]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--vl-muted)]">
                {step.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
