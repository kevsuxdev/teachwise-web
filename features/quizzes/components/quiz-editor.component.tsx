"use client";

import { PencilIcon } from "@/components/icons/pencil.icon";
import { DialogForm } from "@/components/ui/dialog-form.component";
import { updateQuiz } from "@/features/quizzes/actions/quiz.action";
import { QuizFields } from "@/features/quizzes/components/quiz-fields.component";
import type { QuizSummary } from "@/features/quizzes/types/quiz.type";
import type { Subject } from "@/features/subjects/types/subject.type";

type QuizEditorProps = { quiz: QuizSummary; subjects: Subject[] };

export function QuizEditor({ quiz, subjects }: QuizEditorProps) {
  return (
    <DialogForm
      title="Edit quiz details"
      variant="option"
      trigger={
        <>
          <PencilIcon className="size-5 shrink-0" />
          Edit details
        </>
      }
      submitLabel="Save details"
      action={updateQuiz.bind(null, quiz.id)}
    >
      {(fieldErrors) => (
        <QuizFields quiz={quiz} subjects={subjects} fieldErrors={fieldErrors} />
      )}
    </DialogForm>
  );
}
