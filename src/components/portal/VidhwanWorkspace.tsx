"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Camera,
  CheckCircle2,
  ChevronDown,
  FileCheck2,
  HeartHandshake,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  Upload,
  UserCheck,
  X,
} from "lucide-react";
import {
  CARE_NOTICES,
  GRADE_SETTINGS,
  REQUIRED_CONTENT_LABELS,
  STUDIO_REVIEW_ITEMS,
  USER_ROLES,
  type GradeSetting,
  type StudioReviewItem,
  type UserRole,
} from "@/data/vidhwan-roles";

const GRADE_STORAGE_KEY = "vidhwan_grade_setting";

const STATUS_FILTERS: Array<"All" | StudioReviewItem["stateLabel"]> = [
  "All",
  "Waiting for Teacher",
  "Needs Changes",
  "Ready",
];

const QUICK_PROMPTS = [
  "Explain this step slowly",
  "Show a similar example",
  "Check my working",
];

export function VidhwanWorkspace() {
  const [grade, setGrade] = useState<GradeSetting>(7);
  const [role, setRole] = useState<UserRole>("student");
  const [reviewItems, setReviewItems] = useState<StudioReviewItem[]>(STUDIO_REVIEW_ITEMS);
  const [statusFilter, setStatusFilter] =
    useState<"All" | StudioReviewItem["stateLabel"]>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedItemId, setExpandedItemId] = useState<string>(STUDIO_REVIEW_ITEMS[0].id);

  const [selectedNoticeId, setSelectedNoticeId] = useState<string>(CARE_NOTICES[0].id);

  // Photo question state held only in memory for this session
  const [photoFileName, setPhotoFileName] = useState<string | null>(null);
  const [photoPreviewUrl, setPhotoPreviewUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [questionText, setQuestionText] = useState("");
  const [questionsAskedCount, setQuestionsAskedCount] = useState(0);
  const [submittedNote, setSubmittedNote] = useState("");

  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const savedGrade = window.localStorage.getItem(GRADE_STORAGE_KEY);
    if (savedGrade) {
      const parsed = Number(savedGrade) as GradeSetting;
      if (GRADE_SETTINGS.includes(parsed)) {
        setGrade(parsed);
      }
    }
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    return () => {
      if (photoPreviewUrl) {
        URL.revokeObjectURL(photoPreviewUrl);
      }
    };
  }, [photoPreviewUrl]);

  function showToast(message: string) {
    setToast(message);
  }

  function handleGradeChange(nextGrade: GradeSetting) {
    setGrade(nextGrade);
    window.localStorage.setItem(GRADE_STORAGE_KEY, String(nextGrade));
    showToast(`Switched to Grade ${nextGrade}`);
  }

  function handleRoleSwitch(nextRole: UserRole) {
    setRole(nextRole);
    const label = USER_ROLES.find((r) => r.id === nextRole)?.label ?? nextRole;
    showToast(`Opened ${label} Dashboard`);
  }

  function attachPhoto(file: File) {
    if (photoPreviewUrl) {
      URL.revokeObjectURL(photoPreviewUrl);
    }
    setPhotoFileName(file.name);
    setPhotoPreviewUrl(URL.createObjectURL(file));
    setSubmittedNote("Photo attached for this question only — it won't be saved.");
    showToast("Photo attached for this question");
  }

  function handlePhotoSelected(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) attachPhoto(file);
  }

  function handleDrop(e: React.DragEvent<HTMLLabelElement>) {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("image/")) {
      attachPhoto(file);
    }
  }

  function handleClearPhoto() {
    if (photoPreviewUrl) {
      URL.revokeObjectURL(photoPreviewUrl);
    }
    setPhotoFileName(null);
    setPhotoPreviewUrl(null);
    setSubmittedNote("");
  }

  function handleAskQuestion(e: React.FormEvent) {
    e.preventDefault();
    if (!photoFileName && !questionText.trim()) {
      setSubmittedNote("Add a photo or type a question first.");
      return;
    }
    setQuestionsAskedCount((c) => c + 1);
    setSubmittedNote(
      photoFileName
        ? `Sent for Grade ${grade} with "${photoFileName}". Your photo was not saved.`
        : `Sent your Grade ${grade} question.`
    );
    showToast("Question sent!");
  }

  function updateReviewState(id: string, nextState: StudioReviewItem["stateLabel"]) {
    setReviewItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, stateLabel: nextState } : item))
    );
    showToast(`Marked as "${nextState}"`);
  }

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return reviewItems.filter((item) => {
      const matchesStatus = statusFilter === "All" || item.stateLabel === statusFilter;
      const matchesSearch =
        !q ||
        item.topic.toLowerCase().includes(q) ||
        item.subject.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [reviewItems, statusFilter, searchQuery]);

  const waitingCount = reviewItems.filter((i) => i.stateLabel === "Waiting for Teacher").length;
  const readyCount = reviewItems.filter((i) => i.stateLabel === "Ready").length;

  const activeRoleMeta = USER_ROLES.find((r) => r.id === role) ?? USER_ROLES[0];
  const activeNotice =
    CARE_NOTICES.find((n) => n.id === selectedNoticeId) ?? CARE_NOTICES[0];

  const canReviewItems =
    role === "subject teacher" || role === "class teacher" || role === "school admin";

  function renderReviewStudioCard() {
    return (
      <section
        aria-labelledby="review-studio-heading"
        className="rounded-xl border-2 border-[var(--vl-black)] bg-[var(--vl-white)] p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--vl-gray-border)] pb-4">
          <div>
            <h2
              id="review-studio-heading"
              className="text-xl font-bold text-[var(--vl-black)]"
            >
              Review Studio
            </h2>
            <p className="mt-0.5 text-xs text-[var(--vl-gray-text)]">
              {canReviewItems
                ? `Review and update study items for Grade ${grade}`
                : `Study notes and source labels for Grade ${grade}`}
            </p>
          </div>
          <FileCheck2
            className="h-5 w-5 text-[var(--vl-orange-accessible-text)]"
            aria-hidden="true"
          />
        </div>

        <div className="mt-4 space-y-3">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--vl-gray-text)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by topic or subject..."
              className="w-full rounded-lg border border-[var(--vl-gray-border)] bg-[var(--vl-gray-surface)] py-2 pl-9 pr-3 text-sm text-[var(--vl-black)] transition focus:border-[var(--vl-black)] focus:bg-[var(--vl-white)] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {STATUS_FILTERS.map((filter) => {
              const active = statusFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setStatusFilter(filter)}
                  className={`rounded-full border px-3 py-1 text-xs font-bold transition ${
                    active
                      ? "border-[var(--vl-orange)] bg-[var(--vl-orange)] text-[var(--vl-white)]"
                      : "border-[var(--vl-gray-border)] bg-[var(--vl-white)] text-[var(--vl-black)] hover:border-[var(--vl-black)]"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5 space-y-3">
          {filteredItems.length === 0 ? (
            <div className="rounded-lg border border-dashed border-[var(--vl-gray-border)] bg-[var(--vl-gray-surface)] p-6 text-center text-sm text-[var(--vl-gray-text)]">
              No study items match your filter. Try clearing the search box.
            </div>
          ) : (
            filteredItems.map((item) => {
              const isOpen = expandedItemId === item.id;
              const statePillStyle =
                item.stateLabel === "Ready"
                  ? "border-[var(--vl-orange)] bg-[var(--vl-orange)] text-[var(--vl-white)]"
                  : item.stateLabel === "Needs Changes"
                  ? "border-[var(--vl-black)] bg-[var(--vl-black)] text-[var(--vl-white)]"
                  : "border-[var(--vl-black)] bg-[var(--vl-white)] text-[var(--vl-black)]";

              return (
                <article
                  key={item.id}
                  className="rounded-xl border border-[var(--vl-gray-border)] bg-[var(--vl-gray-surface)] transition-all duration-150 hover:border-[var(--vl-black)]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setExpandedItemId(isOpen ? "" : item.id)}
                    className="flex w-full items-center justify-between gap-3 p-4 text-left"
                  >
                    <div>
                      <span className="text-xs font-bold text-[var(--vl-orange-accessible-text)]">
                        Grade {grade} · {item.subject}
                      </span>
                      <h3 className="text-base font-bold text-[var(--vl-black)]">
                        {item.topic}
                      </h3>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <span
                        className={`rounded-full border px-2.5 py-1 text-xs font-bold ${statePillStyle}`}
                      >
                        {item.stateLabel}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-[var(--vl-black)] transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="vl-panel-in border-t border-[var(--vl-gray-border)] bg-[var(--vl-white)] p-4">
                      <p className="text-sm leading-relaxed text-[var(--vl-gray-text)]">
                        {item.summary}
                      </p>

                      <div className="mt-4 space-y-2">
                        <div className="rounded-lg border border-[var(--vl-orange)] bg-[var(--vl-gray-surface)] px-3 py-2 text-xs font-bold text-[var(--vl-orange-accessible-text)]">
                          {REQUIRED_CONTENT_LABELS.aiUnreviewed}
                        </div>
                        <div className="rounded-lg border border-[var(--vl-black)] bg-[var(--vl-gray-surface)] px-3 py-2 text-xs text-[var(--vl-black)]">
                          <span className="font-bold">
                            {REQUIRED_CONTENT_LABELS.notTextbookVerifiedPrefix}:
                          </span>{" "}
                          {item.sourceNote}
                        </div>
                      </div>

                      {canReviewItems && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => updateReviewState(item.id, "Ready")}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--vl-orange)] px-3.5 py-2 text-xs font-bold text-[var(--vl-white)] transition hover:bg-[var(--vl-orange-accessible-text)] active:scale-[0.98]"
                          >
                            <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Mark Ready</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => updateReviewState(item.id, "Needs Changes")}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--vl-black)] bg-[var(--vl-white)] px-3.5 py-2 text-xs font-bold text-[var(--vl-black)] transition hover:bg-[var(--vl-gray-surface)] active:scale-[0.98]"
                          >
                            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Ask for Changes</span>
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </article>
              );
            })
          )}
        </div>
      </section>
    );
  }

  function renderPhotoQuestionCard() {
    return (
      <section
        aria-labelledby="photo-question-heading"
        className="rounded-xl border-2 border-[var(--vl-black)] bg-[var(--vl-white)] p-6"
      >
        <div className="flex items-center justify-between border-b border-[var(--vl-gray-border)] pb-4">
          <div>
            <h2
              id="photo-question-heading"
              className="text-xl font-bold text-[var(--vl-black)]"
            >
              Ask With a Photo
            </h2>
            <p className="mt-0.5 text-xs text-[var(--vl-gray-text)]">
              Get step-by-step help for Grade {grade}
            </p>
          </div>
          <Camera
            className="h-5 w-5 text-[var(--vl-orange-accessible-text)]"
            aria-hidden="true"
          />
        </div>

        <div className="mt-4 rounded-lg border border-[var(--vl-black)] bg-[var(--vl-gray-surface)] p-3 text-xs leading-relaxed text-[var(--vl-black)]">
          <strong className="text-[var(--vl-orange-accessible-text)]">
            Your photos stay private:
          </strong>{" "}
          Photos go straight with your question and are never saved.
        </div>

        <form onSubmit={handleAskQuestion} className="mt-5 space-y-4">
          <label
            htmlFor="student-photo-input"
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-5 text-center transition ${
              isDragging
                ? "border-[var(--vl-orange)] bg-[var(--vl-gray-hover)]"
                : "border-[var(--vl-black)] bg-[var(--vl-gray-surface)] hover:border-[var(--vl-orange)]"
            }`}
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--vl-gray-border)] bg-[var(--vl-white)] text-[var(--vl-orange-accessible-text)]">
              <Upload className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="mt-2.5 text-xs font-bold text-[var(--vl-black)]">
              Drop a photo here, or tap to choose
            </span>
            <span className="mt-1 text-xs text-[var(--vl-gray-text)]">
              {photoFileName ? photoFileName : "Camera or gallery"}
            </span>
            <input
              id="student-photo-input"
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handlePhotoSelected}
              className="sr-only"
            />
          </label>

          {photoPreviewUrl && (
            <div className="vl-panel-in flex items-center justify-between gap-3 rounded-lg border border-[var(--vl-gray-border)] bg-[var(--vl-gray-surface)] p-2.5">
              <div className="flex items-center gap-3">
                <img
                  src={photoPreviewUrl}
                  alt="Selected question photo preview"
                  className="h-14 w-14 rounded-md border border-[var(--vl-black)] object-cover"
                />
                <div className="text-xs">
                  <p className="line-clamp-1 font-bold text-[var(--vl-black)]">
                    {photoFileName}
                  </p>
                  <p className="text-[var(--vl-gray-text)]">Not saved</p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClearPhoto}
                className="inline-flex items-center gap-1 rounded-md border border-[var(--vl-black)] bg-[var(--vl-white)] px-2.5 py-1.5 text-xs font-bold text-[var(--vl-black)] hover:bg-[var(--vl-gray-hover)]"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Remove</span>
              </button>
            </div>
          )}

          <div>
            <div className="mb-2 flex flex-wrap gap-1.5">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => setQuestionText(prompt)}
                  className="rounded-full border border-[var(--vl-gray-border)] bg-[var(--vl-white)] px-2.5 py-1 text-xs font-medium text-[var(--vl-black)] transition hover:border-[var(--vl-orange)]"
                >
                  {prompt}
                </button>
              ))}
            </div>

            <label
              htmlFor="student-question-box"
              className="block text-xs font-bold text-[var(--vl-black)]"
            >
              Your Question
            </label>
            <textarea
              id="student-question-box"
              rows={3}
              value={questionText}
              onChange={(e) => setQuestionText(e.target.value)}
              placeholder={`Ask about any Grade ${grade} topic...`}
              className="mt-1.5 w-full rounded-lg border border-[var(--vl-black)] bg-[var(--vl-white)] p-2.5 text-sm text-[var(--vl-black)] focus:outline-2 focus:outline-offset-1 focus:outline-[var(--vl-orange)]"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-[var(--vl-orange)] px-4 py-2.5 text-sm font-bold text-[var(--vl-white)] shadow-sm transition hover:bg-[var(--vl-orange-accessible-text)] active:scale-[0.99]"
          >
            Ask Question
          </button>

          {submittedNote && (
            <div className="vl-panel-in flex items-start gap-2 rounded-lg border border-[var(--vl-black)] bg-[var(--vl-gray-surface)] p-3 text-xs font-medium text-[var(--vl-black)]">
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--vl-orange-accessible-text)]"
                aria-hidden="true"
              />
              <span>{submittedNote}</span>
            </div>
          )}
        </form>
      </section>
    );
  }

  function renderSafetyGuidanceCard() {
    return (
      <section
        aria-labelledby="care-notices-heading"
        className="rounded-xl border-2 border-[var(--vl-black)] bg-[var(--vl-white)] p-6"
      >
        <div className="flex items-center justify-between border-b border-[var(--vl-gray-border)] pb-4">
          <div>
            <h2
              id="care-notices-heading"
              className="text-xl font-bold text-[var(--vl-black)]"
            >
              Safety &amp; Helpful Guidance
            </h2>
            <p className="mt-0.5 text-xs text-[var(--vl-gray-text)]">
              Supportive messages designed to keep Grade {grade} learning calm and safe
            </p>
          </div>
          <HeartHandshake
            className="h-5 w-5 text-[var(--vl-orange-accessible-text)]"
            aria-hidden="true"
          />
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {CARE_NOTICES.map((notice) => {
            const active = notice.id === selectedNoticeId;
            return (
              <button
                key={notice.id}
                type="button"
                onClick={() => setSelectedNoticeId(notice.id)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition-all duration-150 ${
                  active
                    ? "border-[var(--vl-orange)] bg-[var(--vl-orange)] text-[var(--vl-white)] shadow-sm"
                    : "border-[var(--vl-gray-border)] bg-[var(--vl-white)] text-[var(--vl-black)] hover:border-[var(--vl-black)]"
                }`}
              >
                {notice.topic}
              </button>
            );
          })}
        </div>

        <div
          key={activeNotice.id}
          className="vl-panel-in mt-5 rounded-xl border-2 border-[var(--vl-black)] bg-[var(--vl-gray-surface)] p-6"
        >
          <p className="text-xs font-bold uppercase tracking-wide text-[var(--vl-orange-accessible-text)]">
            {activeNotice.topic} · Grade {grade}
          </p>
          <p className="mt-2 text-base font-medium leading-relaxed text-[var(--vl-black)]">
            &ldquo;{activeNotice.caringMessage}&rdquo;
          </p>
          <p className="mt-3 text-xs font-semibold text-[var(--vl-gray-text)]">
            Next step: {activeNotice.helpfulAction}
          </p>
        </div>
      </section>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--vl-white)] text-[var(--vl-black)]">
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="vl-panel-in fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-lg border-2 border-[var(--vl-orange)] bg-[var(--vl-black)] px-4 py-2.5 text-xs font-bold text-[var(--vl-white)] shadow-lg"
        >
          <CheckCircle2 className="h-4 w-4 text-[var(--vl-orange-on-dark)]" aria-hidden="true" />
          <span>{toast}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="ml-1 text-[#d4d4d4] hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Top Bar: Brand + Role Selector + Grade Setting */}
      <header className="sticky top-0 z-30 border-b-2 border-[var(--vl-black)] bg-[var(--vl-white)]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3.5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="flex items-center gap-3">
            <div className="inline-flex items-center rounded-lg bg-[var(--vl-black)] px-3 py-1.5 shadow-sm">
              <img
                src="/logos/01-primary-lockup_dark-colourway_on-dark-background.svg"
                alt="Vidhwan Labs logo"
                className="h-7 w-auto"
              />
            </div>
            <p className="hidden border-l border-[var(--vl-gray-border)] pl-3 text-xs font-semibold text-[var(--vl-gray-text)] sm:block">
              {activeRoleMeta.dashboardTitle} · Grade {grade}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <nav
              aria-label="Role dashboards"
              className="flex flex-wrap gap-1.5 rounded-lg border border-[var(--vl-gray-border)] bg-[var(--vl-gray-surface)] p-1"
            >
              {USER_ROLES.map((item) => {
                const isSelected = item.id === role;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleRoleSwitch(item.id)}
                    className={`rounded-md px-3 py-1.5 text-xs font-bold capitalize transition-all duration-150 ${
                      isSelected
                        ? "bg-[var(--vl-black)] text-[var(--vl-white)] shadow-sm"
                        : "text-[var(--vl-black)] hover:bg-[var(--vl-white)]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-2 rounded-lg border-2 border-[var(--vl-black)] bg-[var(--vl-white)] px-3 py-1.5">
              <SlidersHorizontal
                className="h-4 w-4 text-[var(--vl-orange-accessible-text)]"
                aria-hidden="true"
              />
              <label
                htmlFor="grade-setting-select"
                className="text-xs font-bold text-[var(--vl-black)]"
              >
                Class
              </label>
              <select
                id="grade-setting-select"
                value={grade}
                onChange={(e) => handleGradeChange(Number(e.target.value) as GradeSetting)}
                className="rounded bg-[var(--vl-gray-surface)] px-2 py-1 text-xs font-bold text-[var(--vl-black)] focus:outline-2 focus:outline-offset-1 focus:outline-[var(--vl-orange)]"
              >
                {GRADE_SETTINGS.map((g) => (
                  <option key={g} value={g}>
                    Grade {g}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </header>

      {/* Isolated Role Dashboard Body */}
      <main
        key={`${role}-${grade}`}
        aria-label={activeRoleMeta.dashboardTitle}
        className="vl-panel-in mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8"
      >
        {/* Role-Specific Header Banner */}
        <section
          aria-labelledby="role-dashboard-heading"
          className="rounded-xl border-2 border-[var(--vl-black)] bg-[var(--vl-black)] p-6 text-[var(--vl-white)] sm:p-8"
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="inline-flex items-center gap-1.5 rounded-full border border-[var(--vl-orange)] bg-[var(--vl-black-surface)] px-3 py-1 text-xs font-bold text-[var(--vl-orange-on-dark)]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Grade {grade} · {activeRoleMeta.dashboardTitle}
              </p>
              <h1
                id="role-dashboard-heading"
                className="mt-3 text-2xl font-bold tracking-tight text-[var(--vl-white)] sm:text-3xl"
              >
                {activeRoleMeta.dashboardTitle}
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#e5e5e5] sm:text-base">
                {activeRoleMeta.greeting}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:col-span-4">
              <div className="rounded-lg border border-[#333333] bg-[var(--vl-black-surface)] p-3.5">
                <p className="text-xl font-bold text-[var(--vl-orange-on-dark)]">
                  Grade {grade}
                </p>
                <p className="mt-0.5 text-xs text-[#d4d4d4]">Current class</p>
              </div>
              <div className="rounded-lg border border-[#333333] bg-[var(--vl-black-surface)] p-3.5">
                <p className="text-xl font-bold text-[var(--vl-white)]">{readyCount}</p>
                <p className="mt-0.5 text-xs text-[#d4d4d4]">Ready items</p>
              </div>
              <div className="rounded-lg border border-[#333333] bg-[var(--vl-black-surface)] p-3.5">
                <p className="text-xl font-bold text-[var(--vl-orange-on-dark)]">
                  {waitingCount}
                </p>
                <p className="mt-0.5 text-xs text-[#d4d4d4]">Waiting for teacher</p>
              </div>
              <div className="rounded-lg border border-[#333333] bg-[var(--vl-black-surface)] p-3.5">
                <p className="text-xl font-bold text-[var(--vl-white)]">
                  {questionsAskedCount}
                </p>
                <p className="mt-0.5 text-xs text-[#d4d4d4]">Questions asked</p>
              </div>
            </div>
          </div>
        </section>

        {/* Each Role Sees Its Own Dedicated Dashboard Layout */}
        {role === "student" && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">{renderPhotoQuestionCard()}</div>
              <div className="lg:col-span-7">{renderReviewStudioCard()}</div>
            </div>
            {renderSafetyGuidanceCard()}
          </div>
        )}

        {role === "subject teacher" && (
          <div className="space-y-8">
            {renderReviewStudioCard()}
            {renderSafetyGuidanceCard()}
          </div>
        )}

        {role === "class teacher" && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">{renderReviewStudioCard()}</div>
              <div className="lg:col-span-5">{renderSafetyGuidanceCard()}</div>
            </div>
          </div>
        )}

        {role === "school admin" && (
          <div className="space-y-8">
            {renderSafetyGuidanceCard()}
            {renderReviewStudioCard()}
          </div>
        )}

        {role === "parent" && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">{renderSafetyGuidanceCard()}</div>
              <div className="lg:col-span-6">{renderReviewStudioCard()}</div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
