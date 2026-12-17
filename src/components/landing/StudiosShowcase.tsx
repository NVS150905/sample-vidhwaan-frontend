import {
  BookOpen,
  Layers,
  PenTool,
  FileEdit,
  Compass,
  Microscope,
} from "lucide-react";
import { LEARNING_STUDIOS } from "./landing.data";

function renderStudioSymbol(id: string) {
  switch (id) {
    case "reading":
      return (
        <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--vl-accent-border)] bg-[var(--vl-accent-soft)] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#ccfbf1] group-hover:shadow-sm">
          <BookOpen
            className="h-5 w-5 text-[var(--vl-accent)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
            aria-hidden="true"
          />
        </div>
      );
    case "vocabulary":
      return (
        <div className="relative flex h-11 w-11 items-center justify-center">
          <span
            aria-hidden="true"
            className="absolute inset-0 translate-x-1 translate-y-1 rounded-xl border border-[var(--vl-accent-border)] bg-[var(--vl-accent-soft)]/70 transition-transform duration-300 group-hover:translate-x-2 group-hover:translate-y-2"
          />
          <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--vl-accent-border)] bg-[var(--vl-accent-soft)] transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5">
            <Layers
              className="h-5 w-5 text-[var(--vl-accent)] transition-transform duration-300 group-hover:scale-110"
              aria-hidden="true"
            />
          </div>
        </div>
      );
    case "grammar":
      return (
        <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--vl-accent-border)] bg-[var(--vl-accent-soft)] transition-all duration-300 group-hover:border-[var(--vl-accent)] group-hover:bg-white">
          <PenTool
            className="h-5 w-5 -rotate-12 text-[var(--vl-accent)] transition-transform duration-300 group-hover:rotate-3 group-hover:scale-110"
            aria-hidden="true"
          />
        </div>
      );
    case "writing":
      return (
        <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--vl-accent-border)] bg-[var(--vl-accent-soft)] transition-all duration-300 group-hover:bg-[#ccfbf1]">
          <FileEdit
            className="h-5 w-5 text-[var(--vl-accent)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-110"
            aria-hidden="true"
          />
        </div>
      );
    case "explore":
      return (
        <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--vl-accent-border)] bg-[var(--vl-accent-soft)] transition-all duration-300 group-hover:bg-white group-hover:shadow-sm">
          <Compass
            className="h-5 w-5 text-[var(--vl-accent)] transition-transform duration-500 ease-out group-hover:rotate-45 group-hover:scale-110"
            aria-hidden="true"
          />
        </div>
      );
    case "diagrams":
    default:
      return (
        <div className="vl-lens-pulse relative flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--vl-accent-border)] bg-[var(--vl-accent-soft)] transition-all duration-300 group-hover:bg-white">
          <Microscope
            className="h-5 w-5 text-[var(--vl-accent)] transition-transform duration-300 group-hover:scale-115"
            aria-hidden="true"
          />
        </div>
      );
  }
}

export function StudiosShowcase() {
  return (
    <section
      id="studios"
      aria-labelledby="studios-heading"
      className="border-b border-[var(--vl-border)] bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2
            id="studios-heading"
            className="text-2xl font-bold tracking-tight text-[var(--vl-navy)] sm:text-3xl"
          >
            Six learning studios in one place
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--vl-muted)] sm:text-base">
            Designed so students can move smoothly from reading a chapter to practicing grammar, writing drafts, and reviewing diagrams.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {LEARNING_STUDIOS.map((studio) => (
            <div
              key={studio.id}
              className="group flex flex-col rounded-xl border border-[var(--vl-border)] bg-[var(--vl-surface)]/60 p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[var(--vl-accent-border)] hover:bg-white hover:shadow-md"
            >
              {renderStudioSymbol(studio.id)}
              <h3 className="mt-4 text-base font-semibold text-[var(--vl-navy)] transition-colors duration-200 group-hover:text-[var(--vl-accent)]">
                {studio.title}
              </h3>
              <p className="mt-0.5 text-xs font-semibold text-[var(--vl-accent)]">
                {studio.audience}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--vl-muted)]">
                {studio.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
