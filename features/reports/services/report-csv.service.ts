import { describeSignal } from "@/features/reports/services/report-text.service";
import type { ClassReport } from "@/features/reports/types/report.type";
import type { CsvRow } from "@/lib/csv";

export function createStudentRows({
  rules,
  categories,
  students,
}: ClassReport): CsvRow[] {
  return [
    [
      "Last name",
      "First name",
      "Middle name",
      "Student number",
      ...categories.map(
        ({ name, weight }) => `${name} average (${weight}% of the grade)`,
      ),
      "Grade (%)",
      `Passing (${rules.passingGrade}% or higher)`,
      "Missing scores",
      "To check",
    ],
    ...students.map((report) => [
      report.student.lastName,
      report.student.firstName,
      report.student.middleName,
      report.student.studentNumber,
      ...categories.map(
        ({ id }) =>
          report.categories.find(({ categoryId }) => categoryId === id)
            ?.grade ?? null,
      ),
      report.grade,
      describePassing(report.grade, rules.passingGrade),
      report.missingCount,
      report.signals
        .map((signal) => describeSignal(signal, report, rules))
        .join("; "),
    ]),
  ];
}

export function createAssessmentRows({
  categories,
  assessments,
}: ClassReport): CsvRow[] {
  return [
    [
      "Assessment",
      "Date",
      "Category",
      "Average (%)",
      "Highest (%)",
      "Lowest (%)",
      "Scores recorded",
      "Missing",
    ],
    ...assessments.map((assessment) => [
      assessment.title,
      assessment.heldOn,
      categories.find(({ id }) => id === assessment.categoryId)?.name ?? null,
      assessment.average,
      assessment.highest,
      assessment.lowest,
      assessment.scoredCount,
      assessment.missingCount,
    ]),
  ];
}

function describePassing(
  grade: number | null,
  passingGrade: number,
): string | null {
  if (grade === null) {
    return null;
  }

  return grade >= passingGrade ? "Yes" : "No";
}
