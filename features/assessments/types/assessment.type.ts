import type { ClassSummary } from "@/features/classes/types/class.type";
import type { Student } from "@/features/students/types/student.type";

export type Assessment = {
  id: string;
  title: string;
  heldOn: string;
  maxScore: number;
  categoryId: string | null;
  class: ClassSummary;
  studentCount: number;
  recordedCount: number;
};

export type ScoreStatus = "ungraded" | "scored" | "missing" | "exempt";

export type StudentScore = {
  student: Student;
  status: ScoreStatus;
  score: number | null;
};

export type ScoreEntry = {
  studentId: string;
  status: ScoreStatus;
  score: number | null;
};
