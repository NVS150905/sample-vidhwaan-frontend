import { BookOpen } from "lucide-react";

export function HeroBookSlot() {
  return (
    <div
      id="hero-3d-book-slot"
      data-component-slot="3d-rotating-book"
      className="mt-4 flex min-h-[250px] flex-col items-center justify-center rounded-xl border border-dashed border-[var(--vl-accent-border)] bg-[var(--vl-accent-soft)]/60 p-6 text-center sm:min-h-[280px]"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[var(--vl-accent)] shadow-sm ring-1 ring-[var(--vl-accent-border)]">
        <BookOpen className="h-7 w-7" aria-hidden="true" />
      </div>
      <p className="mt-4 text-sm font-semibold text-[var(--vl-navy)]">
        Interactive Chapter Preview
      </p>
      <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[var(--vl-muted)]">
        Flip through board-aligned chapters, highlighted terms, and visual guides built for your class.
      </p>
    </div>
  );
}
