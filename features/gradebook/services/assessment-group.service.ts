import type {
  AssessmentCategory,
  GradebookAssessment,
  GradingSetup,
} from "@/features/gradebook/types/gradebook.type";

export type AssessmentGroup = {
  category: AssessmentCategory | null;
  assessments: GradebookAssessment[];
};

export function groupByCategory(
  { categories }: GradingSetup,
  assessments: GradebookAssessment[],
): AssessmentGroup[] {
  const groups = categories.map((category) => ({
    category,
    assessments: assessments.filter(
      ({ categoryId }) => categoryId === category.id,
    ),
  }));
  const others = getUncategorized(assessments);

  return others.length > 0
    ? [...groups, { category: null, assessments: others }]
    : groups;
}

export function getUncategorized(
  assessments: GradebookAssessment[],
): GradebookAssessment[] {
  return assessments.filter(({ categoryId }) => categoryId === null);
}
