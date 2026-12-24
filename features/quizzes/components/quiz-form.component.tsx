"use client";

import { useActionState } from "react";
import { FreshOnVisit } from "@/components/shared/fresh-on-visit.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { FormActions } from "@/components/ui/form-actions.component";
import { FormMessage } from "@/components/ui/form-message.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { createQuiz } from "@/features/quizzes/actions/quiz.action";
import { QuizFields } from "@/features/quizzes/components/quiz-fields.component";
import type { Subject } from "@/features/subjects/types/subject.type";
import { INITIAL_FORM_STATE } from "@/lib/form-state";
import { submitWithoutReset } from "@/lib/submit-without-reset";

type QuizFormProps = { subjects: Subject[] };

export function QuizForm(props: QuizFormProps) {
  return (
    <FreshOnVisit>
      <QuizFormFields {...props} />
    </FreshOnVisit>
  );
}

function QuizFormFields({ subjects }: QuizFormProps) {
  const [{ message, fieldErrors }, action] = useActionState(
    createQuiz,
    INITIAL_FORM_STATE,
  );

  return (
    <form
      action={action}
      onSubmit={submitWithoutReset(action)}
      noValidate
      className="flex flex-col gap-5"
    >
      {message && <FormMessage tone="error">{message}</FormMessage>}
      <QuizFields subjects={subjects} fieldErrors={fieldErrors} />
      <FormActions>
        <SubmitButton pendingLabel="Creating…">Create quiz</SubmitButton>
        <ButtonLink href="/quizzes" variant="secondary">
          Cancel
        </ButtonLink>
      </FormActions>
    </form>
  );
}
