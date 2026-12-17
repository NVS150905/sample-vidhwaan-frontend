export interface StudioItem {
  id: string;
  title: string;
  audience: string;
  description: string;
}

export interface StepItem {
  stepNumber: string;
  title: string;
  detail: string;
}

export const HERO_CONTENT = {
  eyebrow: "For Students & Teachers · Classes 1–12",
  headline: "A single classroom companion for every school board.",
  subheadline:
    "Read chapters, practice grammar and vocabulary, explore labeled diagrams, and track progress across CBSE, ICSE, and State Boards—designed to feel calm, clear, and easy to use.",
  primaryCta: { label: "Get Started Free", href: "/dashboard" },
  secondaryCta: { label: "Explore Studios", href: "#studios" },
  profilePreview: {
    label: "Live Student Workspace",
    activeSummary: "Class 7 · CBSE · Science & English",
    boards: ["CBSE", "ICSE", "State Board"],
  },
};

export const LEARNING_STUDIOS: StudioItem[] = [
  {
    id: "reading",
    title: "Reading Studio",
    audience: "Guided reading",
    description:
      "Chapter-aligned passages with read-aloud audio, instant word meanings, adjustable text size, and comfortable reading modes.",
  },
  {
    id: "vocabulary",
    title: "Vocabulary Cards",
    audience: "Memory & recall",
    description:
      "Flip flashcards with pronunciation cues, example sentences, daily word practice, and simple mastery tracking.",
  },
  {
    id: "grammar",
    title: "Grammar Lab",
    audience: "Daily practice",
    description:
      "Fill-in-the-blanks, sentence building, matching pairs, error spotting, and quick quizzes with helpful hints.",
  },
  {
    id: "writing",
    title: "Writing Studio",
    audience: "Structured writing",
    description:
      "Essay and story templates alongside a clean writing canvas with live word counts, autosaved drafts, and history.",
  },
  {
    id: "explore",
    title: "Location-Based Learning",
    audience: "Geography & maps",
    description:
      "Interactive regional maps, landmarks, and landform discovery with a lightweight fallback view for basic devices.",
  },
  {
    id: "diagrams",
    title: "Visual Learning Lab",
    audience: "Science & visuals",
    description:
      "Zoomable labeled diagrams with tap-to-learn explanations and quick review checks for classroom or home study.",
  },
];

export const HOW_IT_WORKS_STEPS: StepItem[] = [
  {
    stepNumber: "1",
    title: "Choose your board and class",
    detail:
      "Select CBSE, ICSE, or your State Board along with your class, subject, and preferred language.",
  },
  {
    stepNumber: "2",
    title: "Study and teach with six studios",
    detail:
      "Students practice independently while teachers share aligned reading passages, drills, and diagrams.",
  },
  {
    stepNumber: "3",
    title: "Save progress automatically",
    detail:
      "Completed chapters, flashcards, and writing drafts stay synced across phones, tablets, and laptops.",
  },
];
