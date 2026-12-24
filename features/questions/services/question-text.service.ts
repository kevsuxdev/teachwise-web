import {
  DIFFICULTY_LABELS,
  QUESTION_LABELS,
  type Question,
} from "@/features/questions/types/question.type";
import { formatCount } from "@/lib/format-count";

const FIRST_LETTER_CODE = "A".charCodeAt(0);
const TRUE_FALSE_LABELS: Record<string, string> = {
  true: "True",
  false: "False",
};

export function getChoiceLetter(index: number): string {
  return String.fromCharCode(FIRST_LETTER_CODE + index);
}

export function describeQuestion({
  type,
  difficulty,
  points,
}: Pick<Question, "type" | "difficulty" | "points">): string {
  return [
    QUESTION_LABELS[type],
    difficulty && DIFFICULTY_LABELS[difficulty],
    formatCount(points, "point"),
  ]
    .filter(Boolean)
    .join(", ");
}

export function describeAnswer({
  type,
  choices,
  answer,
}: Pick<Question, "type" | "choices" | "answer">): string | null {
  if (!answer) {
    return null;
  }

  if (type === "multiple-choice") {
    return `${getChoiceLetter(choices.indexOf(answer))}. ${answer}`;
  }

  return type === "true-false" ? TRUE_FALSE_LABELS[answer] : answer;
}
