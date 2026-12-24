import type { Student } from "@/features/students/types/student.type";

export type ReportRules = {
  passingGrade: number;
  missingLimit: number | null;
  dropLimit: number | null;
};

export type ReportSummary = {
  average: number | null;
  lowest: number | null;
  highest: number | null;
  gradedCount: number;
  passingCount: number;
};

export type GradeRange = { from: number; to: number; studentCount: number };

export type CategoryReport = {
  id: string;
  name: string;
  weight: number;
  average: number | null;
};

export type AssessmentReport = {
  id: string;
  title: string;
  heldOn: string;
  categoryId: string | null;
  average: number | null;
  lowest: number | null;
  highest: number | null;
  scoredCount: number;
  missingCount: number;
};

export type ReportSignal =
  | { type: "low-grade" }
  | { type: "missing-scores" }
  | { type: "falling-results"; before: number; after: number };

export type StudentReport = {
  student: Student;
  grade: number | null;
  isComplete: boolean;
  categories: { categoryId: string; grade: number | null }[];
  missingCount: number;
  signals: ReportSignal[];
};

export type ClassReport = {
  rules: ReportRules;
  summary: ReportSummary;
  distribution: GradeRange[];
  categories: CategoryReport[];
  assessments: AssessmentReport[];
  students: StudentReport[];
};
