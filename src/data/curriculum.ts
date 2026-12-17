export interface Assignment {
  id: string;
  title: string;
  dueDate: string;
  status: "Pending" | "In Progress" | "Submitted";
}

export interface SyllabusUnit {
  unit: string;
  title: string;
  completed: boolean;
}

export interface ClassCurriculum {
  label: string;
  board: "CBSE" | "ICSE" | "State Board";
  syllabus: SyllabusUnit[];
  assignments: Assignment[];
}

export const CLASS_OPTIONS = [
  "Class 6",
  "Class 7",
  "Class 8",
  "Class 9",
  "Class 10",
] as const;

export type ClassKey = (typeof CLASS_OPTIONS)[number];

export const CURRICULUM_BY_CLASS: Record<ClassKey, ClassCurriculum> = {
  "Class 6": {
    label: "Class 6",
    board: "CBSE",
    syllabus: [
      { unit: "Unit 1", title: "Knowing Our Numbers & Fractions", completed: true },
      { unit: "Unit 2", title: "Components of Food & Materials", completed: true },
      { unit: "Unit 3", title: "Reading Comprehension & Grammar Basics", completed: false },
    ],
    assignments: [
      {
        id: "a6-1",
        title: "Fraction Word Problems Worksheet",
        dueDate: "Dec 20, 2026",
        status: "Pending",
      },
      {
        id: "a6-2",
        title: "Balanced Diet Chart Activity",
        dueDate: "Dec 22, 2026",
        status: "In Progress",
      },
      {
        id: "a6-3",
        title: "Short Story Draft (200 words)",
        dueDate: "Dec 24, 2026",
        status: "Submitted",
      },
    ],
  },
  "Class 7": {
    label: "Class 7",
    board: "CBSE",
    syllabus: [
      { unit: "Unit 1", title: "Integers, Equations & Lines", completed: true },
      { unit: "Unit 2", title: "Plant Nutrition & Heat Transfer", completed: false },
      { unit: "Unit 3", title: "Active/Passive Voice & Formal Writing", completed: false },
    ],
    assignments: [
      {
        id: "a7-1",
        title: "Solve Linear Equations Set B",
        dueDate: "Dec 19, 2026",
        status: "Pending",
      },
      {
        id: "a7-2",
        title: "Photosynthesis Labeled Diagram",
        dueDate: "Dec 21, 2026",
        status: "In Progress",
      },
      {
        id: "a7-3",
        title: "Formal Letter to Principal",
        dueDate: "Dec 23, 2026",
        status: "Submitted",
      },
    ],
  },
  "Class 8": {
    label: "Class 8",
    board: "CBSE",
    syllabus: [
      { unit: "Unit 1", title: "Linear Equations & Quadrilaterals", completed: true },
      { unit: "Unit 2", title: "Force, Pressure & Light", completed: true },
      { unit: "Unit 3", title: "Resources & Modern History", completed: false },
    ],
    assignments: [
      {
        id: "a8-1",
        title: "Quadrilateral Angle Proofs",
        dueDate: "Dec 20, 2026",
        status: "Pending",
      },
      {
        id: "a8-2",
        title: "Pressure Experiment Summary",
        dueDate: "Dec 22, 2026",
        status: "Submitted",
      },
      {
        id: "a8-3",
        title: "Map Work: Major Soil Types",
        dueDate: "Dec 25, 2026",
        status: "In Progress",
      },
    ],
  },
  "Class 9": {
    label: "Class 9",
    board: "CBSE",
    syllabus: [
      { unit: "Unit 1", title: "Number Systems & Coordinate Geometry", completed: true },
      { unit: "Unit 2", title: "Matter, Motion & Cell Structure", completed: false },
      { unit: "Unit 3", title: "Reported Speech & Descriptive Writing", completed: false },
    ],
    assignments: [
      {
        id: "a9-1",
        title: "Polynomial Factorization Practice",
        dueDate: "Dec 19, 2026",
        status: "Pending",
      },
      {
        id: "a9-2",
        title: "Newton's Laws Numericals",
        dueDate: "Dec 21, 2026",
        status: "In Progress",
      },
      {
        id: "a9-3",
        title: "Diary Entry & Speech Draft",
        dueDate: "Dec 24, 2026",
        status: "Submitted",
      },
    ],
  },
  "Class 10": {
    label: "Class 10",
    board: "CBSE",
    syllabus: [
      { unit: "Unit 1", title: "Quadratic Equations & Trigonometry", completed: true },
      { unit: "Unit 2", title: "Chemical Reactions, Electricity & Life Processes", completed: true },
      { unit: "Unit 3", title: "Nationalism, Power Sharing & Economy", completed: false },
    ],
    assignments: [
      {
        id: "a10-1",
        title: "Trigonometric Identities Sheet",
        dueDate: "Dec 18, 2026",
        status: "Pending",
      },
      {
        id: "a10-2",
        title: "Ohm's Law Circuit Lab Report",
        dueDate: "Dec 20, 2026",
        status: "In Progress",
      },
      {
        id: "a10-3",
        title: "Board Mock Paper — History",
        dueDate: "Dec 23, 2026",
        status: "Submitted",
      },
    ],
  },
};
