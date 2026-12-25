import type { Class } from "@/features/classes/types/class.type";
import { getClassLabel } from "@/features/classes/services/class-label.service";
import { groupByCategory } from "@/features/gradebook/services/assessment-group.service";
import {
  AVERAGING_LABELS,
  describeWeights,
  getScoreValue,
  MISSING_SCORE_LABELS,
} from "@/features/gradebook/services/grade-text.service";
import type { Gradebook } from "@/features/gradebook/types/gradebook.type";
import { describeResult } from "@/features/reports/services/pass-text.service";
import type { ClassReport } from "@/features/reports/types/report.type";
import type { ExcelColumn, ExcelSheet } from "@/lib/excel/excel-sheet";

type ClassResults = {
  exportedClass: Class;
  gradebook: Gradebook;
  report: ClassReport;
};

const NAME_COLUMNS: ExcelColumn[] = [
  { heading: "Last name", width: 18 },
  { heading: "First name", width: 18 },
  { heading: "Middle name", width: 15 },
  { heading: "Student number", width: 16 },
];

export function createClassResultsSheets(results: ClassResults): ExcelSheet[] {
  return [createScoresSheet(results), createAssessmentsSheet(results)];
}

function createScoresSheet({
  exportedClass,
  gradebook: { setup, assessments, items, averages },
  report: { rules, students },
}: ClassResults): ExcelSheet {
  const hasCategories = setup.categories.length > 0;
  const groups = groupByCategory(setup, assessments);
  const reports = new Map(
    students.map((report) => [report.student.id, report]),
  );

  return {
    name: "Scores",
    title: getClassLabel(exportedClass),
    details: [
      `${exportedClass.subject.name}, ${exportedClass.academicPeriod.name}`,
      `${hasCategories ? describeWeights(setup.categories) : AVERAGING_LABELS[setup.averagingMethod]}. ${MISSING_SCORE_LABELS[setup.missingScoreRule]}.`,
    ],
    frozenColumnCount: 2,
    columns: [
      ...NAME_COLUMNS,
      ...groups.flatMap(({ category, assessments: grouped }): ExcelColumn[] => [
        ...grouped.map(({ title, maxScore }) => ({
          heading: `${title} (out of ${maxScore})`,
          width: 14,
          format: "number" as const,
        })),
        ...(category
          ? [
              {
                heading: `${category.name} average (${category.weight}%)`,
                width: 14,
                format: "percent" as const,
              },
            ]
          : []),
      ]),
      { heading: "Grade", width: 11, format: "percent" },
      { heading: `Result (${rules.passingGrade}% to pass)`, width: 15 },
      { heading: "Missing scores", width: 10, format: "number" },
      { heading: "All scores recorded", width: 12 },
    ],
    rows: items.map(({ student, grade, isComplete, categories, scores }) => [
      student.lastName,
      student.firstName,
      student.middleName,
      student.studentNumber,
      ...groups.flatMap(({ category, assessments: grouped }) => [
        ...grouped.map(({ id }) =>
          getScoreValue(scores.find(({ assessmentId }) => assessmentId === id)),
        ),
        ...(category ? [findGrade(categories, category.id)] : []),
      ]),
      grade,
      describeResult(grade, rules.passingGrade),
      reports.get(student.id)?.missingCount ?? null,
      isComplete ? "Yes" : "No",
    ]),
    totals: [
      "Class average",
      ...NAME_COLUMNS.slice(1).map(() => null),
      ...groups.flatMap(({ category, assessments: grouped }) => [
        ...grouped.map(() => null),
        ...(category ? [findGrade(averages.categories, category.id)] : []),
      ]),
      averages.grade,
    ],
  };
}

function createAssessmentsSheet({
  exportedClass,
  gradebook,
  report: { categories, assessments },
}: ClassResults): ExcelSheet {
  return {
    name: "Assessments",
    title: getClassLabel(exportedClass),
    details: ["Averages of the recorded scores, without missing ones."],
    frozenColumnCount: 1,
    columns: [
      { heading: "Assessment", width: 34 },
      { heading: "Date", width: 16, format: "date" },
      { heading: "Category", width: 20 },
      { heading: "Maximum score", width: 14, format: "number" },
      { heading: "Average", width: 13, format: "percent" },
      { heading: "Highest", width: 13, format: "percent" },
      { heading: "Lowest", width: 13, format: "percent" },
      { heading: "Scores recorded", width: 13, format: "number" },
      { heading: "Missing", width: 12, format: "number" },
    ],
    rows: assessments.map((assessment) => [
      assessment.title,
      assessment.heldOn,
      categories.find(({ id }) => id === assessment.categoryId)?.name ?? null,
      gradebook.assessments.find(({ id }) => id === assessment.id)?.maxScore ??
        null,
      assessment.average,
      assessment.highest,
      assessment.lowest,
      assessment.scoredCount,
      assessment.missingCount,
    ]),
  };
}

function findGrade(
  categories: { categoryId: string; grade: number | null }[],
  id: string,
): number | null {
  return categories.find(({ categoryId }) => categoryId === id)?.grade ?? null;
}
