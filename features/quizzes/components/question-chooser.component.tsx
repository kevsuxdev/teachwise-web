"use client";

import { useActionState, useState } from "react";
import { FormMessage } from "@/components/ui/form-message.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { describeQuestion } from "@/features/questions/services/question-text.service";
import type { Question } from "@/features/questions/types/question.type";
import { addChosenQuestions } from "@/features/quizzes/actions/quiz-question.action";
import { INITIAL_FORM_STATE } from "@/lib/form-state";
import { formatCount } from "@/lib/format-count";
import { submitWithoutReset } from "@/lib/submit-without-reset";

type QuestionChooserProps = { quizId: string; questions: Question[] };

export function QuestionChooser({ quizId, questions }: QuestionChooserProps) {
  const [chosenIds, setChosenIds] = useState<string[]>([]);
  const [state, action] = useActionState(
    addChosenQuestions.bind(null, quizId),
    INITIAL_FORM_STATE,
  );
  const chosenCount = questions.filter(({ id }) =>
    chosenIds.includes(id),
  ).length;

  function toggle(id: string, isChosen: boolean) {
    setChosenIds(
      isChosen
        ? [...chosenIds, id]
        : chosenIds.filter((chosenId) => chosenId !== id),
    );
  }

  return (
    <form action={action} onSubmit={submitWithoutReset(action)}>
      <ul className="divide-y divide-border">
        {questions.map((question) => {
          const { id, prompt, topic, subject } = question;

          return (
            <li key={id}>
              <label className="flex cursor-pointer gap-4 px-5 py-4 text-sm transition-colors hover:bg-surface/60 has-checked:bg-surface sm:px-6">
                <input
                  type="checkbox"
                  name="questionId"
                  value={id}
                  checked={chosenIds.includes(id)}
                  onChange={(event) => toggle(id, event.target.checked)}
                  className="mt-0.5 size-5 shrink-0"
                />
                <span className="min-w-0">
                  <span className="line-clamp-2 text-base font-medium break-words">
                    {prompt}
                  </span>
                  <span className="block break-words text-muted">
                    {[describeQuestion(question), subject?.name, topic]
                      .filter(Boolean)
                      .join(", ")}
                  </span>
                </span>
              </label>
            </li>
          );
        })}
      </ul>
      {(questions.length > 0 || state.message) && (
        <div className="sticky bottom-0 flex flex-wrap items-center gap-3 border-t border-border bg-card px-5 py-4 sm:px-6">
          {questions.length > 0 && (
            <SubmitButton pendingLabel="Adding…">Add to the quiz</SubmitButton>
          )}
          {chosenCount > 0 && (
            <p className="text-sm text-muted tabular-nums">
              {formatCount(chosenCount, "question")} chosen
            </p>
          )}
          {state.message && chosenCount === 0 && (
            <FormMessage
              tone={state.status === "success" ? "success" : "error"}
            >
              {state.message}
            </FormMessage>
          )}
        </div>
      )}
    </form>
  );
}
