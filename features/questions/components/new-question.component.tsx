import { Card } from "@/components/ui/card.component";
import { QuestionForm } from "@/features/questions/components/question-form.component";
import { getQuiz } from "@/features/quizzes/services/quiz.service";
import { getSubjects } from "@/features/subjects/services/subject.service";
import { findRecordId } from "@/lib/record-id";

type NewQuestionProps = Pick<
  PageProps<"/quizzes/questions/new">,
  "searchParams"
>;

export async function NewQuestion({ searchParams }: NewQuestionProps) {
  const quizId = findRecordId((await searchParams).quizId);
  const [quiz, subjects] = await Promise.all([
    quizId ? getQuiz(quizId) : undefined,
    getSubjects(),
  ]);

  return (
    <>
      {quiz && (
        <p className="mb-5 text-muted">
          This question will be added to {quiz.title} and to your question bank.
        </p>
      )}
      <Card className="max-w-3xl p-5 sm:p-6">
        <QuestionForm
          subjects={subjects.items}
          defaultSubjectId={quiz?.subject?.id}
          quizId={quizId}
        />
      </Card>
    </>
  );
}
