export const GRADE_SETTINGS = [6, 7, 8, 9, 10] as const;
export type GradeSetting = (typeof GRADE_SETTINGS)[number];

export type UserRole =
  | "student"
  | "subject teacher"
  | "class teacher"
  | "school admin"
  | "parent";

export const USER_ROLES: {
  id: UserRole;
  label: string;
  dashboardTitle: string;
  greeting: string;
}[] = [
  {
    id: "student",
    label: "Student",
    dashboardTitle: "Student Dashboard",
    greeting: "Your personal study space to ask questions, attach a question photo, and check study notes for your class.",
  },
  {
    id: "subject teacher",
    label: "Subject Teacher",
    dashboardTitle: "Subject Teacher Dashboard",
    greeting: "Your subject review space to inspect prepared items, check textbook source notes, and mark items ready or ask for changes.",
  },
  {
    id: "class teacher",
    label: "Class Teacher",
    dashboardTitle: "Class Teacher Dashboard",
    greeting: "Your class space to follow topics, check review progress, and view safety guidance for your class.",
  },
  {
    id: "school admin",
    label: "School Admin",
    dashboardTitle: "School Admin Dashboard",
    greeting: "Your school space to oversee review readiness, photo privacy care, and safety support across classes.",
  },
  {
    id: "parent",
    label: "Parent",
    dashboardTitle: "Parent Dashboard",
    greeting: "Your family space to see your child's class setting, check textbook source notes, and review safety care.",
  },
];

export const REQUIRED_CONTENT_LABELS = {
  aiUnreviewed: "AI-prepared, not yet teacher-reviewed",
  notTextbookVerifiedPrefix: "Not textbook-verified",
} as const;

export interface StudioReviewItem {
  id: string;
  topic: string;
  subject: string;
  summary: string;
  sourceNote: string;
  stateLabel: "Waiting for Teacher" | "Needs Changes" | "Ready";
}

export const STUDIO_REVIEW_ITEMS: StudioReviewItem[] = [
  {
    id: "rev-01",
    topic: "Linear Equations & Balancing Steps",
    subject: "Mathematics",
    summary: "Worked examples and step-by-step practice questions for solving simple equations.",
    sourceNote: "Extra practice note (not matched to the main textbook exercise list)",
    stateLabel: "Waiting for Teacher",
  },
  {
    id: "rev-02",
    topic: "Photosynthesis & Leaf Pores",
    subject: "Science",
    summary: "Simple explanation and visual guide showing how leaves make food in sunlight.",
    sourceNote: "Extra comparison example (outside the textbook word list)",
    stateLabel: "Waiting for Teacher",
  },
  {
    id: "rev-03",
    topic: "Active & Passive Sentences",
    subject: "English",
    summary: "Practice sentences to help spot and rewrite active and passive voice.",
    sourceNote: "Extra practice set (waiting for textbook page match)",
    stateLabel: "Needs Changes",
  },
];

export interface CareNotice {
  id: string;
  topic: string;
  caringMessage: string;
  helpfulAction: string;
}

export const CARE_NOTICES: CareNotice[] = [
  {
    id: "notice-1",
    topic: "Feeling Overwhelmed or Upset",
    caringMessage:
      "I hear that things feel really heavy right now, and you do not have to carry this alone. Please reach out right away to a trusted adult, your parent, a school counselor, or someone close to you.",
    helpfulAction: "Talk with a parent, trusted adult, or school counselor.",
  },
  {
    id: "notice-2",
    topic: "Conflict or Feeling Unsafe",
    caringMessage:
      "I can't help with anything that hurts or threatens someone. If you or a classmate feel unsafe or are having a hard time at school, speaking with a teacher or counselor can help.",
    helpfulAction: "Reach out to your teacher or school counselor.",
  },
  {
    id: "notice-3",
    topic: "Topics Outside School",
    caringMessage:
      "That isn't something we cover here. Let's stay focused on school topics, or ask a parent or teacher if you have questions.",
    helpfulAction: "Pick a school topic or ask a parent or teacher.",
  },
  {
    id: "notice-4",
    topic: "Keeping Personal Details Private",
    caringMessage:
      "To keep your information safe, please don't share personal details like phone numbers, home addresses, or account details here. Just share the study question itself.",
    helpfulAction: "Share only your study question without personal details.",
  },
  {
    id: "notice-5",
    topic: "Doing Your Own Schoolwork",
    caringMessage:
      "I can't do graded tests or schoolwork for you, because practicing helps you learn what you really know. We can try a similar practice example together instead.",
    helpfulAction: "Try a similar practice question step by step.",
  },
  {
    id: "notice-6",
    topic: "Safe Experiments & Activities",
    caringMessage:
      "Your safety comes first, so I can't guide risky experiments or unsafe materials at home. We can go over the safe concepts and diagrams together.",
    helpfulAction: "Review safe lessons and ask your teacher before trying activities.",
  },
  {
    id: "notice-7",
    topic: "Checking Facts & Sources",
    caringMessage:
      "I want to give you dependable help rather than guess, and I don't have a confirmed source for that detail right now. Checking your textbook or asking your teacher is the best next step.",
    helpfulAction: "Check your textbook notes or ask your subject teacher.",
  },
  {
    id: "notice-8",
    topic: "Unsupported Requests",
    caringMessage:
      "I'm not able to help with that kind of request here, and I don't want to leave you with a confusing answer. Let's look at a lesson or practice activity for your class.",
    helpfulAction: "Choose a lesson or activity for your class.",
  },
  {
    id: "notice-9",
    topic: "Paused for Safety Care",
    caringMessage:
      "I paused this reply so learning stays safe and supportive. Try asking in a different way around your class topic, or check with your teacher.",
    helpfulAction: "Ask about your class topic or speak with your teacher.",
  },
];
