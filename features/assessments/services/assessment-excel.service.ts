import type {
  Assessment,
  StudentScore,
} from "@/features/assessments/types/assessment.type";
import { getClassLabel } from "@/features/classes/services/class-label.service";
import { getScoreValue } from "@/features/gradebook/services/grade-text.service";
import { describeResult } from "@/features/reports/services/pass-text.service";
import type { ClassReport } from "@/features/reports/types/report.type";
import type { ExcelSheet } from "@/lib/excel/excel-sheet";
import { formatDate } from "@/lib/format-date";

const HUNDREDTHS = 10_000;

type AssessmentResults = {
  assessment: Assessment;
  scores: StudentScore[];
  report: ClassReport;
};

export function createAssessmentSheet({
  assessment,
  scores,
  report: { rules, categories, assessments },
}: AssessmentResults): ExcelSheet {
  const { id, title, heldOn, maxScore, categoryId } = assessment;
  const category = categories.find((option) => option.id === categoryId);
  const result = assessments.find((option) => option.id === id);
  const results = scores.map((entry) => ({
    ...entry,
    percentage:
      entry.score === null
        ? null
        : Math.round((entry.score / maxScore) * HUNDREDTHS) / 100,
  }));
  const passedCount = results.filter(
    ({ percentage }) => percentage !== null && percentage >= rules.passingGrade,
  ).length;

  return {
    name: "Scores",
    title,
    details: [
      getClassLabel(assessment.class),
      [formatDate(heldOn), category?.name, `out of ${maxScore}`]
        .filter(Boolean)
        .join(", "),
    ],
    columns: [
      { heading: "Last name", width: 20 },
      { heading: "First name", width: 20 },
      { heading: "Middle name", width: 17 },
      { heading: "Student number", width: 18 },
      { heading: `Score (out of ${maxScore})`, width: 14, format: "number" },
      { heading: "Percentage", width: 14, format: "percent" },
      { heading: `Result (${rules.passingGrade}% to pass)`, width: 17 },
    ],
    rows: results.map(({ student, percentage, ...entry }) => [
      student.lastName,
      student.firstName,
      student.middleName,
      student.studentNumber,
      getScoreValue(entry),
      percentage,
      describeResult(percentage, rules.passingGrade),
    ]),
    totals: [
      "Class average",
      null,
      null,
      null,
      null,
      result?.average ?? null,
      result?.scoredCount
        ? `${passedCount} of ${result.scoredCount} passed`
        : null,
    ],
  };
}
