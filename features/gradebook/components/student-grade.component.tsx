import { PrintButton } from "@/components/shared/print-button.component";
import { Card } from "@/components/ui/card.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { TextLink } from "@/components/ui/text-link.component";
import { GradeValue } from "@/features/gradebook/components/grade-value.component";
import { StudentScoreGroup } from "@/features/gradebook/components/student-score-group.component";
import { groupByCategory } from "@/features/gradebook/services/assessment-group.service";
import {
  AVERAGING_LABELS,
  MISSING_SCORE_LABELS,
} from "@/features/gradebook/services/grade-text.service";
import { getStudentGradebook } from "@/features/gradebook/services/gradebook.service";
import { describeFormula } from "@/features/gradebook/services/sample-grade.service";

type StudentGradeProps = { classId: string; studentId: string };

export async function StudentGrade({ classId, studentId }: StudentGradeProps) {
  const { setup, assessments, grade, isComplete, categories, scores } =
    await getStudentGradebook(classId, studentId);
  const hasCategories = setup.categories.length > 0;
  const formula = describeFormula(
    categories.map(({ grade: result, usedWeight }) => ({
      result,
      weight: usedWeight,
    })),
  );

  return (
    <Card className="print:border-0">
      <CardHeader title="Grade">
        <p className="text-lg font-semibold tabular-nums">
          <GradeValue grade={grade} isComplete={isComplete} />
        </p>
      </CardHeader>
      {assessments.length === 0 ? (
        <p className="px-5 py-6 text-sm text-muted sm:px-6">
          This class has no assessments yet.
        </p>
      ) : (
        <>
          <div className="flex flex-col gap-1 border-b border-border px-5 py-3.5 text-sm text-muted sm:px-6">
            {hasCategories && grade !== null && (
              <p className="break-words tabular-nums">
                {formula} ={" "}
                <span className="font-medium text-foreground">{grade}%</span>
              </p>
            )}
            <p>
              {hasCategories &&
                "Each category’s result is multiplied by its weight. "}
              {AVERAGING_LABELS[setup.averagingMethod]}
              {hasCategories && " within a category"}.{" "}
              {MISSING_SCORE_LABELS[setup.missingScoreRule]}.
            </p>
          </div>
          {groupByCategory(setup, assessments).map((group) => (
            <StudentScoreGroup
              key={group.category?.id ?? "none"}
              group={group}
              setup={setup}
              grade={
                categories.find(
                  ({ categoryId }) => categoryId === group.category?.id,
                )?.grade ?? null
              }
              scores={scores}
            />
          ))}
          <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-6 print:hidden">
            <TextLink
              href={`/classes/${classId}/gradebook/history?studentId=${studentId}`}
              className="text-sm"
            >
              Grade history
            </TextLink>
            <PrintButton />
          </div>
        </>
      )}
    </Card>
  );
}
