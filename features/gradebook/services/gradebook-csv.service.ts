import { groupByCategory } from "@/features/gradebook/services/assessment-group.service";
import { getScoreText } from "@/features/gradebook/services/grade-text.service";
import type { Gradebook } from "@/features/gradebook/types/gradebook.type";
import type { CsvRow } from "@/lib/csv";

export function createGradebookRows({
  setup,
  assessments,
  items,
}: Pick<Gradebook, "setup" | "assessments" | "items">): CsvRow[] {
  const groups =
    setup.categories.length > 0
      ? groupByCategory(setup, assessments)
      : [{ category: null, assessments }];
  const header = [
    "Last name",
    "First name",
    "Middle name",
    "Student number",
    ...groups.flatMap(({ category, assessments: grouped }) => [
      ...grouped.map(({ title, maxScore }) => `${title} (out of ${maxScore})`),
      ...(category
        ? [`${category.name} average (${category.weight}% of the grade)`]
        : []),
    ]),
    "Grade (%)",
    "All scores recorded",
  ];

  return [
    header,
    ...items.map(({ student, grade, isComplete, categories, scores }) => [
      student.lastName,
      student.firstName,
      student.middleName,
      student.studentNumber,
      ...groups.flatMap(({ category, assessments: grouped }) => [
        ...grouped.map(({ id }) => {
          const recorded = scores.find(
            ({ assessmentId }) => assessmentId === id,
          );

          return recorded && recorded.status !== "ungraded"
            ? getScoreText(recorded)
            : null;
        }),
        ...(category
          ? [
              categories.find(({ categoryId }) => categoryId === category.id)
                ?.grade ?? null,
            ]
          : []),
      ]),
      grade,
      isComplete ? "Yes" : "No",
    ]),
  ];
}
