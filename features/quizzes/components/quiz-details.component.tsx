import { QuizIcon } from "@/components/icons/quiz.icon";
import { EmptyMessage } from "@/components/shared/empty-message.component";
import { ListCard } from "@/components/shared/list-card.component";
import { PageHeader } from "@/components/shared/page-header.component";
import { ActionButton } from "@/components/ui/action-button.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { ConfirmButton } from "@/components/ui/confirm-button.component";
import { MarkdownText } from "@/components/ui/markdown-text.component";
import {
  duplicateQuiz,
  removeQuiz,
} from "@/features/quizzes/actions/quiz.action";
import { QuizEditor } from "@/features/quizzes/components/quiz-editor.component";
import { QuizQuestionList } from "@/features/quizzes/components/quiz-question-list.component";
import { describeQuiz } from "@/features/quizzes/services/quiz-text.service";
import { getQuiz } from "@/features/quizzes/services/quiz.service";
import { getSubjects } from "@/features/subjects/services/subject.service";
import { requireRecordId } from "@/lib/record-id";

type QuizDetailsProps = Pick<PageProps<"/quizzes/[quizId]">, "params">;

export async function QuizDetails({ params }: QuizDetailsProps) {
  const id = requireRecordId((await params).quizId);
  const [quiz, subjects] = await Promise.all([getQuiz(id), getSubjects()]);
  const hasQuestions = quiz.questions.length > 0;

  return (
    <>
      <PageHeader
        title={quiz.title}
        description={describeQuiz(quiz)}
        action={
          <div className="flex flex-wrap gap-3">
            {hasQuestions && (
              <>
                <ButtonLink href={`/quizzes/${id}/print`}>
                  Print or PDF
                </ButtonLink>
                <ButtonLink
                  href={`/assessments/new?quizId=${id}`}
                  variant="secondary"
                >
                  Add to a gradebook
                </ButtonLink>
              </>
            )}
            <QuizEditor quiz={quiz} subjects={subjects.items} />
            <ActionButton
              variant="secondary"
              pendingLabel="Copying…"
              action={duplicateQuiz.bind(null, id)}
            >
              Duplicate
            </ActionButton>
            <ConfirmButton
              title={`Delete ${quiz.title}?`}
              description="The quiz will be deleted for good. Its questions stay in your question bank."
              confirmLabel="Delete quiz"
              pendingLabel="Deleting…"
              action={removeQuiz.bind(null, id)}
            >
              Delete
            </ConfirmButton>
          </div>
        }
      />
      {quiz.instructions && (
        <MarkdownText text={quiz.instructions} className="mb-6 max-w-prose" />
      )}
      <ListCard
        toolbar={
          <CardHeader title="Questions">
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={`/quizzes/${id}/add`} variant="secondary">
                Add from your bank
              </ButtonLink>
              <ButtonLink
                href={`/quizzes/questions/new?quizId=${id}`}
                variant="secondary"
              >
                Write a question
              </ButtonLink>
            </div>
          </CardHeader>
        }
      >
        {hasQuestions ? (
          <QuizQuestionList quizId={id} questions={quiz.questions} />
        ) : (
          <EmptyMessage
            icon={<QuizIcon />}
            title="No questions yet"
            text="Write new questions, or add ones you already have in your question bank."
          />
        )}
      </ListCard>
    </>
  );
}
