import type { ScoreStatus } from "@/features/assessments/types/assessment.type";
import type { Student } from "@/features/students/types/student.type";
import type { Page } from "@/lib/page";

export type AssessmentCategory = { id: string; name: string; weight: number };

export type MissingScoreRule = "zero" | "excluded";
export type AveragingMethod = "points" | "percentages";

export type GradingRules = {
  missingScoreRule: MissingScoreRule;
  averagingMethod: AveragingMethod;
};

export type GradingSetup = GradingRules & { categories: AssessmentCategory[] };

export type GradebookAssessment = {
  id: string;
  title: string;
  heldOn: string;
  maxScore: number;
  categoryId: string | null;
};

export type RecordedScore = { status: ScoreStatus; score: number | null };

export type StudentGrades = {
  student: Student;
  grade: number | null;
  isComplete: boolean;
  categories: {
    categoryId: string;
    grade: number | null;
    usedWeight: number;
  }[];
  scores: (RecordedScore & { assessmentId: string })[];
};

type GradebookDetails = {
  setup: GradingSetup;
  assessments: GradebookAssessment[];
};

export type Gradebook = GradebookDetails &
  Page<StudentGrades> & {
    averages: {
      grade: number | null;
      categories: { categoryId: string; grade: number | null }[];
    };
  };

export type StudentGradebook = GradebookDetails & StudentGrades;

type AssessmentRules = {
  title: string;
  maxScore: number;
  category: string | null;
};

type RecordedSetup = GradingRules & {
  categories: { name: string; weight: number }[];
};

export type GradeChangeDetails =
  | {
      type: "score";
      assessment: string;
      student: string;
      before: RecordedScore;
      after: RecordedScore;
    }
  | { type: "assessment"; before: AssessmentRules; after: AssessmentRules }
  | { type: "grading"; before: RecordedSetup; after: RecordedSetup };

export type GradeChange = {
  id: string;
  details: GradeChangeDetails;
  createdAt: string;
};
