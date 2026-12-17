import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { HERO_CONTENT } from "./landing.data";
import { HeroBookSlot } from "./HeroBookSlot";

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="border-b border-[var(--vl-border)] bg-gradient-to-b from-[var(--vl-accent-soft)] via-white to-white py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="vl-fade-up lg:col-span-7">
          <div className="mb-7 inline-flex items-center rounded-lg bg-[var(--vl-navy)] px-3.5 py-2 shadow-sm transition-transform duration-200 hover:scale-[1.01]">
            <img
              src="/logos/01-primary-lockup_dark-colourway_on-dark-background.svg"
              alt="Vidhwan Labs logo"
              className="h-7 w-auto"
            />
          </div>

          <p className="text-sm font-semibold text-[var(--vl-accent)]">
            {HERO_CONTENT.eyebrow}
          </p>

          <h1
            id="hero-heading"
            className="mt-2.5 text-3xl font-bold tracking-tight text-[var(--vl-navy)] sm:text-5xl lg:leading-[1.12]"
          >
            {HERO_CONTENT.headline}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--vl-muted)] sm:text-lg">
            {HERO_CONTENT.subheadline}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href={HERO_CONTENT.primaryCta.href}
              className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[var(--vl-accent)] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--vl-accent-hover)] hover:shadow-md active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vl-accent)]"
            >
              <span>{HERO_CONTENT.primaryCta.label}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            <a
              href={HERO_CONTENT.secondaryCta.href}
              className="inline-flex min-h-[46px] items-center justify-center rounded-lg border border-[var(--vl-border)] bg-white px-6 py-2.5 text-sm font-semibold text-[var(--vl-navy)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--vl-accent-border)] hover:bg-[var(--vl-surface)] active:translate-y-0"
            >
              {HERO_CONTENT.secondaryCta.label}
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[var(--vl-muted)]">
            {HERO_CONTENT.profilePreview.boards.map((board) => (
              <span
                key={board}
                className="inline-flex items-center gap-1.5 font-medium text-[var(--vl-navy)] transition-colors duration-200 hover:text-[var(--vl-accent)]"
              >
                <CheckCircle2 className="h-4 w-4 text-[var(--vl-accent-bright)]" aria-hidden="true" />
                {board}
              </span>
            ))}
          </div>
        </div>

        <div className="vl-fade-up lg:col-span-5" style={{ animationDelay: "90ms" }}>
          <div className="rounded-2xl border border-[var(--vl-border)] bg-white p-5 shadow-sm transition-all duration-300 hover:border-[var(--vl-accent-border)] hover:shadow-md sm:p-6">
            <div className="flex items-center justify-between border-b border-[var(--vl-border)] pb-4">
              <div>
                <p className="text-xs font-medium text-[var(--vl-muted)]">
                  {HERO_CONTENT.profilePreview.label}
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[var(--vl-navy)]">
                  {HERO_CONTENT.profilePreview.activeSummary}
                </p>
              </div>
              <span className="rounded-full bg-[var(--vl-accent-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--vl-accent)]">
                Ready
              </span>
            </div>
            <HeroBookSlot />
          </div>
        </div>
      </div>
    </section>
  );
}
