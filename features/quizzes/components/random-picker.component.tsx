"use client";

import { useActionState } from "react";
import { FIELD_CLASS_NAME } from "@/components/ui/form-field.component";
import { FormMessage } from "@/components/ui/form-message.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import type { QuestionListFilters } from "@/features/questions/services/question-filters.service";
import { addRandomQuestions } from "@/features/quizzes/actions/quiz-question.action";
import { INITIAL_FORM_STATE } from "@/lib/form-state";
import { formatCount } from "@/lib/format-count";
import { submitWithoutReset } from "@/lib/submit-without-reset";

const DEFAULT_COUNT = 5;

type RandomPickerProps = {
  quizId: string;
  filters: QuestionListFilters;
  total: number;
};

export function RandomPicker({ quizId, filters, total }: RandomPickerProps) {
  const [state, action] = useActionState(
    addRandomQuestions.bind(null, quizId, filters),
    INITIAL_FORM_STATE,
  );
  const message = state.fieldErrors?.count?.[0] ?? state.message;

  return (
    <form
      action={action}
      onSubmit={submitWithoutReset(action)}
      noValidate
      className="flex flex-wrap items-center gap-3 border-b border-border px-5 py-3 text-sm sm:px-6"
    >
      <label htmlFor="random-count">Pick</label>
      <input
        id="random-count"
        name="count"
        inputMode="numeric"
        autoComplete="off"
        defaultValue={Math.min(DEFAULT_COUNT, total)}
        aria-invalid={state.fieldErrors?.count ? true : undefined}
        aria-describedby="random-source"
        className={`${FIELD_CLASS_NAME} w-16! text-center tabular-nums`}
      />
      <span id="random-source">
        at random from {formatCount(total, "question")}
      </span>
      <SubmitButton variant="secondary" pendingLabel="Adding…">
        Add random questions
      </SubmitButton>
      {message && (
        <FormMessage tone={state.status === "success" ? "success" : "error"}>
          {message}
        </FormMessage>
      )}
    </form>
  );
}
