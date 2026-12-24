"use client";

import {
  useLayoutEffect,
  useOptimistic,
  useRef,
  useState,
  useTransition,
} from "react";
import { FormMessage } from "@/components/ui/form-message.component";
import type { Question } from "@/features/questions/types/question.type";
import { arrangeQuestions } from "@/features/quizzes/actions/quiz-question.action";
import { QuizQuestionRow } from "@/features/quizzes/components/quiz-question-row.component";

type QuizQuestionListProps = { quizId: string; questions: Question[] };

export function QuizQuestionList({ quizId, questions }: QuizQuestionListProps) {
  const [shown, setShown] = useOptimistic(questions);
  const [announcement, setAnnouncement] = useState("");
  const [error, setError] = useState<string>();
  const [, startTransition] = useTransition();
  const listRef = useRef<HTMLOListElement>(null);
  const focusTarget = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    focusTarget.current?.focus();
    focusTarget.current = null;
  }, [shown]);

  function arrange(next: Question[], message: string) {
    setAnnouncement(message);
    setError(undefined);
    startTransition(async () => {
      setShown(next);
      const result = await arrangeQuestions(
        quizId,
        next.map(({ id }) => id),
      );

      if (result.status === "error") {
        setAnnouncement("");
        setError(result.message);
      }
    });
  }

  function move(from: number, to: number, button: HTMLButtonElement) {
    if (to < 0 || to >= shown.length) {
      return;
    }

    focusTarget.current = button;
    arrange(
      shown.toSpliced(from, 1).toSpliced(to, 0, shown[from]),
      `Question ${from + 1} is now number ${to + 1} of ${shown.length}.`,
    );
  }

  function remove(index: number) {
    focusTarget.current = listRef.current;
    arrange(
      shown.toSpliced(index, 1),
      `Question ${index + 1} is removed from this quiz. It stays in your question bank.`,
    );
  }

  return (
    <>
      {error && (
        <div className="border-b border-border px-5 py-4 sm:px-6">
          <FormMessage tone="error">{error}</FormMessage>
        </div>
      )}
      <ol
        ref={listRef}
        tabIndex={-1}
        aria-label="Questions in this quiz"
        className="divide-y divide-border focus-visible:-outline-offset-2"
      >
        {shown.map((question, index) => (
          <QuizQuestionRow
            key={question.id}
            quizId={quizId}
            question={question}
            position={index + 1}
            isLast={index === shown.length - 1}
            onMoveUp={(button) => move(index, index - 1, button)}
            onMoveDown={(button) => move(index, index + 1, button)}
            onRemove={() => remove(index)}
          />
        ))}
      </ol>
      <p role="status" className="sr-only">
        {announcement}
      </p>
    </>
  );
}
