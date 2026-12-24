import { getScoreText } from "@/features/gradebook/services/grade-text.service";
import type {
  GradebookAssessment,
  StudentGrades,
} from "@/features/gradebook/types/gradebook.type";
import type { AssessmentReport } from "@/features/reports/types/report.type";

export type ResultPoint = {
  id: string;
  title: string;
  heldOn: string;
  result: number | null;
  classAverage: number | null;
  scoreText: string;
};

export function createResultPoints(
  assessments: GradebookAssessment[],
  scores: StudentGrades["scores"],
  reports: AssessmentReport[],
): ResultPoint[] {
  return assessments.flatMap(({ id, title, heldOn, maxScore }) => {
    const recorded = scores.find(({ assessmentId }) => assessmentId === id) ?? {
      status: "ungraded" as const,
      score: null,
    };
    const classAverage =
      reports.find((report) => report.id === id)?.average ?? null;

    if (recorded.status === "ungraded" && classAverage === null) {
      return [];
    }

    const result =
      recorded.score === null ? null : toPercentage(recorded.score, maxScore);

    return {
      id,
      title,
      heldOn,
      result,
      classAverage,
      scoreText:
        result === null
          ? getScoreText(recorded)
          : `${recorded.score} of ${maxScore} (${result}%)`,
    };
  });
}

function toPercentage(score: number, maxScore: number): number {
  return Math.round((score / maxScore) * 10_000) / 100;
}
