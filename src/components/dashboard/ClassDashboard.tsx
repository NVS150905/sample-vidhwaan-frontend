"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Settings } from "lucide-react";
import { CLASS_OPTIONS, type ClassKey } from "@/data/curriculum";

const STORAGE_KEY = "vidhwan_selected_class";

export function ClassDashboard() {
  const [selectedClass, setSelectedClass] = useState<ClassKey>("Class 7");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY) as ClassKey | null;
    if (saved && CLASS_OPTIONS.includes(saved)) {
      setSelectedClass(saved);
    }
  }, []);

  function handleClassChange(nextClass: ClassKey) {
    setSelectedClass(nextClass);
    window.localStorage.setItem(STORAGE_KEY, nextClass);
  }

  return (
    <div className="min-h-screen bg-[var(--vl-surface)] text-[var(--vl-navy)]">
      <header className="border-b border-[var(--vl-border)] bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-[var(--vl-muted)] transition-colors duration-200 hover:text-[var(--vl-navy)]"
            >
              <ArrowLeft
                className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
              <span>Home</span>
            </Link>
            <span className="h-4 w-px bg-[var(--vl-border)]" aria-hidden="true" />
            <h1 className="text-base font-bold text-[var(--vl-navy)] sm:text-lg">
              Student Dashboard · {selectedClass}
            </h1>
          </div>

          <div className="flex items-center gap-2.5 rounded-lg border border-[var(--vl-accent-border)] bg-[var(--vl-accent-soft)] px-3 py-1.5 transition-colors duration-200 hover:bg-white">
            <Settings className="h-4 w-4 text-[var(--vl-accent)]" aria-hidden="true" />
            <label
              htmlFor="class-setting"
              className="text-xs font-semibold text-[var(--vl-navy)]"
            >
              Class Setting
            </label>
            <select
              id="class-setting"
              value={selectedClass}
              onChange={(e) => handleClassChange(e.target.value as ClassKey)}
              className="rounded-md border border-[var(--vl-border)] bg-white px-2.5 py-1 text-xs font-semibold text-[var(--vl-navy)] transition-colors duration-200 focus:border-[var(--vl-accent)] focus:outline-none"
            >
              {CLASS_OPTIONS.map((cls) => (
                <option key={cls} value={cls}>
                  {cls}
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      <main
        key={selectedClass}
        className="vl-panel-reveal mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 lg:px-8"
      >
        <section
          aria-labelledby="subjects-heading"
          className="min-h-[140px] rounded-xl border border-[var(--vl-border)] border-t-4 border-t-[var(--vl-accent)] bg-white p-6 shadow-sm transition-all duration-200 hover:border-[var(--vl-accent-border)] hover:shadow-md"
        >
          <h2 id="subjects-heading" className="text-base font-bold text-[var(--vl-navy)]">
            Subjects
          </h2>
        </section>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <section
            aria-labelledby="syllabus-heading"
            className="min-h-[220px] rounded-xl border border-[var(--vl-border)] bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--vl-accent-border)] hover:shadow-md lg:col-span-6"
          >
            <h2 id="syllabus-heading" className="text-base font-bold text-[var(--vl-navy)]">
              Syllabus
            </h2>
          </section>

          <section
            aria-labelledby="assignments-heading"
            className="min-h-[220px] rounded-xl border border-[var(--vl-border)] bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--vl-accent-border)] hover:shadow-md lg:col-span-6"
          >
            <h2 id="assignments-heading" className="text-base font-bold text-[var(--vl-navy)]">
              Assignments
            </h2>
          </section>
        </div>
      </main>
    </div>
  );
}
