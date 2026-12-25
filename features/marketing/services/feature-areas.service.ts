import type { ScreenName } from "@/features/marketing/services/screens.service";

export type FeatureArea = {
  id: string;
  title: string;
  text: string;
  facts: string[];
  screen: { name: ScreenName; alt: string } | "quiz-papers";
};

export const FEATURE_AREAS: FeatureArea[] = [
  {
    id: "classes",
    title: "Classes and students",
    text: "Set up each section once. Its students, grades, attendance and lessons stay together.",
    facts: [
      "Import a class list from an Excel or CSV file",
      "See problem rows before anyone is added",
      "Copy a class setup for the next term",
      "Archive finished classes and keep their records",
    ],
    screen: {
      name: "class-students",
      alt: "The students of one class, with their student numbers and a button to import a class list.",
    },
  },
  {
    id: "gradebook",
    title: "Gradebook",
    text: "Use your own categories and weights. Every grade updates as you record scores, and you can see how it was worked out.",
    facts: [
      "Different categories and weights for each class",
      "Mark a score as missing or exempt, not just blank",
      "A history of every score and setup change",
      "Download as Excel or CSV, or print",
    ],
    screen: {
      name: "gradebook",
      alt: "A gradebook with quiz and laboratory scores, category averages and each student’s grade.",
    },
  },
  {
    id: "attendance",
    title: "Attendance",
    text: "Mark the class yourself with one tap each, or show a QR code and let students check in.",
    facts: [
      "Present, late, absent or excused, with a note",
      "A check-in code that changes every 30 seconds",
      "Attendance rates for the class and each student",
      "Download the full attendance sheet",
    ],
    screen: {
      name: "attendance",
      alt: "An attendance list where each student is marked present, late, absent or excused.",
    },
  },
  {
    id: "lesson-plans",
    title: "Lesson plans",
    text: "Write objectives, content and activities in one place, and reuse them next term.",
    facts: [
      "Save your own templates",
      "Duplicate a plan and change only what’s new",
      "Attach slides, worksheets and other files",
      "Print, save as PDF or download a Word file",
    ],
    screen: {
      name: "lesson-plan",
      alt: "A printed lesson plan with the school’s header, objectives, content and activities.",
    },
  },
  {
    id: "quizzes",
    title: "Quizzes and question bank",
    text: "Write a question once and use it in as many quizzes as you like. Students answer on paper.",
    facts: [
      "Multiple choice, true or false, short answer and essay",
      "Pick questions yourself or at random",
      "Versions A to D, each with its own answer key",
      "Print, save as PDF or download a Word file",
    ],
    screen: "quiz-papers",
  },
  {
    id: "calendar",
    title: "Calendar and reminders",
    text: "Assessments, lessons and deadlines from all your classes on one page.",
    facts: [
      "Filter by subject or class",
      "Add an assessment or a deadline from the calendar",
      "Choose which events to be reminded of",
      "Get the email on the day, or up to a week before",
    ],
    screen: {
      name: "calendar",
      alt: "A month calendar with quizzes, activities, lessons and deadlines in the color of each subject.",
    },
  },
  {
    id: "reports",
    title: "Reports",
    text: "See how the class is doing, and which students to talk to first.",
    facts: [
      "Class average, passing count and grade chart",
      "Results compared across assessments",
      "Students to check, using limits you set",
      "A page for each student’s scores and attendance",
    ],
    screen: {
      name: "students-to-check",
      alt: "A list of students to check, with the reason for each, such as a low grade or missing scores.",
    },
  },
  {
    id: "files",
    title: "Files",
    text: "Keep worksheets, slides and photos next to the lessons that use them.",
    facts: [
      "500 MB of space, with files up to 20 MB each",
      "Folders with your own colors, and tags",
      "Attach one file to many lessons and assessments",
      "Preview PDFs and images without downloading them",
    ],
    screen: {
      name: "resources",
      alt: "Folders for each subject and a table of recently added files.",
    },
  },
];
