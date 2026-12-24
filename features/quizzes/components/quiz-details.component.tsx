import { ClipboardIcon } from "@/components/icons/clipboard.icon";
import { ClockIcon } from "@/components/icons/clock.icon";
import { CopyIcon } from "@/components/icons/copy.icon";
import { PencilIcon } from "@/components/icons/pencil.icon";
import { PlusIcon } from "@/components/icons/plus.icon";
import { PrintIcon } from "@/components/icons/print.icon";
import { QuizIcon } from "@/components/icons/quiz.icon";
import { TrashIcon } from "@/components/icons/trash.icon";
import { DetailList } from "@/components/shared/detail-list.component";
import { EmptyMessage } from "@/components/shared/empty-message.component";
import { ListCard } from "@/components/shared/list-card.component";
import { OptionsMenu } from "@/components/shared/options-menu.component";
import { PageHeader } from "@/components/shared/page-header.component";
import { ActionButton } from "@/components/ui/action-button.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { ConfirmButton } from "@/components/ui/confirm-button.component";
import { MarkdownText } from "@/components/ui/markdown-text.component";
import { SubjectTag } from "@/features/classes/components/subject-tag.component";
import {
  duplicateQuiz,
  removeQuiz,
} from "@/features/quizzes/actions/quiz.action";
import { QuizEditor } from "@/features/quizzes/components/quiz-editor.component";
import { QuizQuestionList } from "@/features/quizzes/components/quiz-question-list.component";
import { getQuiz } from "@/features/quizzes/services/quiz.service";
import { getSubjects } from "@/features/subjects/services/subject.service";
import { formatCount } from "@/lib/format-count";
import { requireRecordId } from "@/lib/record-id";

type QuizDetailsProps = Pick<PageProps<"/quizzes/[quizId]">, "params">;

export async function QuizDetails({ params }: QuizDetailsProps) {
  const id = requireRecordId((await params).quizId);
  const [quiz, subjects] = await Promise.all([getQuiz(id), getSubjects()]);
  const hasQuestions = quiz.questions.length > 0;

  return (
    <>
      <PageHeader
        back={{ href: "/quizzes", label: "Quizzes" }}
        title={quiz.title}
        description={
          <DetailList
            details={[
              {
                label: "Subject",
                value: quiz.subject && <SubjectTag {...quiz.subject} />,
              },
              {
                label: "Questions",
                icon: <QuizIcon />,
                value: formatCount(quiz.questionCount, "question"),
              },
              {
                label: "Total",
                icon: <ClipboardIcon />,
                value: formatCount(quiz.totalPoints, "point"),
              },
              {
                label: "Time limit",
                icon: <ClockIcon />,
                value:
                  quiz.timeLimitMinutes &&
                  formatCount(quiz.timeLimitMinutes, "minute"),
              },
            ]}
          />
        }
        action={
          <div className="flex flex-wrap gap-3">
            {hasQuestions && (
              <>
                <ButtonLink href={`/quizzes/${id}/print`}>
                  <PrintIcon className="size-5 shrink-0" />
                  Print or PDF
                </ButtonLink>
                <ButtonLink
                  href={`/assessments/new?quizId=${id}`}
                  variant="secondary"
                >
                  <PlusIcon className="size-5 shrink-0" />
                  Add to a gradebook
                </ButtonLink>
              </>
            )}
            <OptionsMenu>
              <QuizEditor quiz={quiz} subjects={subjects.items} />
              <ActionButton
                variant="option"
                pendingLabel="Copying…"
                action={duplicateQuiz.bind(null, id)}
              >
                <CopyIcon className="size-5 shrink-0" />
                Duplicate
              </ActionButton>
              <ConfirmButton
                variant="option-danger"
                title={`Delete ${quiz.title}?`}
                description="The quiz will be deleted for good. Its questions stay in your question bank."
                confirmLabel="Delete quiz"
                pendingLabel="Deleting…"
                action={removeQuiz.bind(null, id)}
              >
                <TrashIcon className="size-5 shrink-0" />
                Delete
              </ConfirmButton>
            </OptionsMenu>
          </div>
        }
      />
      {quiz.instructions && (
        <MarkdownText text={quiz.instructions} className="mb-6 max-w-prose" />
      )}
      <ListCard
        header={
          <CardHeader title="Questions">
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={`/quizzes/${id}/add`} variant="secondary">
                <PlusIcon className="size-5 shrink-0" />
                Add from your bank
              </ButtonLink>
              <ButtonLink
                href={`/quizzes/questions/new?quizId=${id}`}
                variant="secondary"
              >
                <PencilIcon className="size-5 shrink-0" />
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
