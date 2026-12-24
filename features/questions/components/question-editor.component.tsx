import { TrashIcon } from "@/components/icons/trash.icon";
import { PageHeader } from "@/components/shared/page-header.component";
import { Card } from "@/components/ui/card.component";
import { ConfirmButton } from "@/components/ui/confirm-button.component";
import { removeQuestion } from "@/features/questions/actions/question.action";
import { QuestionForm } from "@/features/questions/components/question-form.component";
import { getQuestion } from "@/features/questions/services/question.service";
import { getSubjects } from "@/features/subjects/services/subject.service";
import { formatCount } from "@/lib/format-count";
import { findRecordId, requireRecordId } from "@/lib/record-id";

type QuestionEditorProps = PageProps<"/quizzes/questions/[questionId]">;

export async function QuestionEditor({
  params,
  searchParams,
}: QuestionEditorProps) {
  const id = requireRecordId((await params).questionId);
  const quizId = findRecordId((await searchParams).quizId);
  const [question, subjects] = await Promise.all([
    getQuestion(id),
    getSubjects(),
  ]);
  const { quizCount } = question;

  return (
    <>
      <PageHeader
        back={
          quizId
            ? { href: `/quizzes/${quizId}`, label: "Back to the quiz" }
            : { href: "/quizzes/questions", label: "Question bank" }
        }
        title="Edit question"
        description={
          quizCount > 0
            ? `Used in ${formatCount(quizCount, "quiz", "quizzes")}. Changes show there too.`
            : "Not used in a quiz yet."
        }
        action={
          quizCount === 0 && (
            <ConfirmButton
              variant="secondary-danger"
              title="Delete this question?"
              description="No quiz uses it. This can’t be undone."
              confirmLabel="Delete question"
              pendingLabel="Deleting…"
              action={removeQuestion.bind(null, id)}
            >
              <TrashIcon className="size-5 shrink-0" />
              Delete
            </ConfirmButton>
          )
        }
      />
      <Card className="p-5 sm:p-6">
        <QuestionForm
          question={question}
          subjects={subjects.items}
          quizId={quizId}
        />
      </Card>
    </>
  );
}
