import { CheckIcon } from "@/components/icons/check.icon";
import { ListRow } from "@/components/shared/list-row.component";
import { Button } from "@/components/ui/button.component";
import { MoveButtons } from "@/components/ui/move-buttons.component";
import { RowLink } from "@/components/ui/row-link.component";
import {
  describeAnswer,
  describeQuestion,
  getChoiceLetter,
} from "@/features/questions/services/question-text.service";
import type { Question } from "@/features/questions/types/question.type";
import { getPlainText } from "@/lib/markdown";

type QuizQuestionRowProps = {
  quizId: string;
  question: Question;
  position: number;
  isLast: boolean;
  onMoveUp: (button: HTMLButtonElement) => void;
  onMoveDown: (button: HTMLButtonElement) => void;
  onRemove: () => void;
};

export function QuizQuestionRow({
  quizId,
  question,
  position,
  isLast,
  onMoveUp,
  onMoveDown,
  onRemove,
}: QuizQuestionRowProps) {
  const { id, prompt, choices, answer } = question;
  const title = `question ${position}`;
  const shownAnswer = choices.length === 0 && describeAnswer(question);

  return (
    <ListRow className="grid-cols-[1.5rem_minmax(0,1fr)] @2xl:grid-cols-[1.5rem_minmax(0,1fr)_auto]">
      <span aria-hidden className="self-start pt-0.5 text-muted tabular-nums">
        {position}.
      </span>
      <div className="min-w-0">
        <h3 className="text-base font-medium break-words whitespace-pre-line">
          <RowLink href={`/quizzes/questions/${id}?quizId=${quizId}`}>
            {getPlainText(prompt)}
          </RowLink>
        </h3>
        {choices.length > 0 && (
          <ul className="my-1.5 flex flex-col gap-1">
            {choices.map((choice, index) => (
              <li
                key={choice}
                className={`flex gap-2 ${choice === answer ? "font-medium" : "text-muted"}`}
              >
                <span aria-hidden className="w-4 shrink-0">
                  {getChoiceLetter(index)}.
                </span>
                <span className="min-w-0 break-words">{choice}</span>
                {choice === answer && (
                  <>
                    <CheckIcon className="size-5 shrink-0 text-success" />
                    <span className="sr-only">Correct answer</span>
                  </>
                )}
              </li>
            ))}
          </ul>
        )}
        {shownAnswer && (
          <p className="my-1 line-clamp-3 break-words whitespace-pre-line">
            <span className="text-muted">Answer: </span>
            {question.type === "essay"
              ? getPlainText(shownAnswer)
              : shownAnswer}
          </p>
        )}
        <p className="text-muted">{describeQuestion(question)}</p>
      </div>
      <div className="relative col-start-2 -ml-3 flex @2xl:col-start-3 @2xl:-mr-3 @2xl:ml-0">
        <MoveButtons
          title={title}
          isFirst={position === 1}
          isLast={isLast}
          onMoveUp={onMoveUp}
          onMoveDown={onMoveDown}
        />
        <Button
          variant="quiet-danger"
          aria-label={`Remove ${title}`}
          onClick={onRemove}
        >
          Remove
        </Button>
      </div>
    </ListRow>
  );
}
