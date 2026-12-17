"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

const BOARDS = ["CBSE", "ICSE", "State Board"] as const;
const CLASSES = ["Class 6", "Class 7", "Class 8"] as const;

const PREVIEW_CONTENT: Record<string, string> = {
  CBSE: "NCERT-aligned chapters, clear diagrams, and exam-ready concept checks tailored for students and teachers.",
  ICSE: "Detailed reading passages, structured grammar exercises, and visual lab guides built for deeper understanding.",
  "State Board": "Syllabus-matched lessons, regional map activities, and bilingual-friendly support for everyday classroom learning.",
};

export function LiveProfilePreview() {
  const [board, setBoard] = useState<(typeof BOARDS)[number]>("CBSE");
  const [grade, setGrade] = useState<(typeof CLASSES)[number]>("Class 7");

  return (
    <section
      aria-labelledby="preview-heading"
      className="border-b border-[var(--vl-border)] bg-[var(--vl-surface)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2
              id="preview-heading"
              className="text-2xl font-bold tracking-tight text-[var(--vl-navy)] sm:text-3xl"
            >
              See what students learn
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--vl-muted)] sm:text-base">
              Pick a board and class to preview how chapters, vocabulary, and activities adapt to match your syllabus.
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--vl-border)] bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-md lg:col-span-7">
            <div className="flex flex-wrap gap-2">
              {BOARDS.map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setBoard(b)}
                  className={`min-h-[40px] rounded-lg border px-4 py-2 text-xs font-semibold transition-all duration-200 active:scale-[0.98] ${
                    board === b
                      ? "border-[var(--vl-accent)] bg-[var(--vl-accent)] text-white shadow-sm"
                      : "border-[var(--vl-border)] bg-white text-[var(--vl-navy)] hover:border-[var(--vl-accent-border)] hover:bg-[var(--vl-surface)]"
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {CLASSES.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setGrade(c)}
                  className={`min-h-[36px] rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-all duration-200 active:scale-[0.98] ${
                    grade === c
                      ? "border-[var(--vl-accent-border)] bg-[var(--vl-accent-soft)] text-[var(--vl-accent)]"
                      : "border-[var(--vl-border)] bg-[var(--vl-surface)] text-[var(--vl-muted)] hover:border-[var(--vl-accent-border)] hover:text-[var(--vl-navy)]"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            <div
              key={`${board}-${grade}`}
              className="vl-panel-reveal mt-5 rounded-xl border border-[var(--vl-accent-border)] bg-[var(--vl-accent-soft)]/60 p-4"
            >
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--vl-navy)]">
                <CheckCircle2 className="h-4 w-4 text-[var(--vl-accent)]" aria-hidden="true" />
                <span>
                  {grade} · {board} · English &amp; Science
                </span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--vl-muted)]">
                {PREVIEW_CONTENT[board]}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
