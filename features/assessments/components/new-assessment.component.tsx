import { Card } from "@/components/ui/card.component";
import { AssessmentForm } from "@/features/assessments/components/assessment-form.component";
import { ClassRequired } from "@/features/classes/components/class-required.component";
import { findChosenClass } from "@/features/classes/services/class-choice.service";
import { getClasses } from "@/features/classes/services/class.service";
import { getGradingSetup } from "@/features/gradebook/services/gradebook.service";
import { getQuiz } from "@/features/quizzes/services/quiz.service";
import { findRecordId } from "@/lib/record-id";

type NewAssessmentProps = Pick<PageProps<"/assessments/new">, "searchParams">;

export async function NewAssessment({ searchParams }: NewAssessmentProps) {
  const [{ classId, quizId }, { items }] = await Promise.all([
    searchParams,
    getClasses(),
  ]);

  if (items.length === 0) {
    return (
      <ClassRequired reason="An assessment belongs to one of your classes." />
    );
  }

  const chosenClass = findChosenClass(items, findRecordId(classId));
  const sourceQuizId = findRecordId(quizId);
  const [setup, quiz] = await Promise.all([
    chosenClass && getGradingSetup(chosenClass.id),
    sourceQuizId ? getQuiz(sourceQuizId) : undefined,
  ]);

  return (
    <Card className="max-w-2xl p-5 sm:p-6">
      <AssessmentForm
        classes={items}
        defaultClassId={chosenClass?.id}
        defaultCategories={setup?.categories ?? []}
        quiz={quiz}
      />
    </Card>
  );
}
