import type { QuizSummary } from "@/features/quizzes/types/quiz.type";
import { formatCount } from "@/lib/format-count";

export function describeQuiz({
  subject,
  questionCount,
  totalPoints,
  timeLimitMinutes,
}: QuizSummary): string {
  return [
    subject?.name,
    formatCount(questionCount, "question"),
    formatCount(totalPoints, "point"),
    timeLimitMinutes && formatCount(timeLimitMinutes, "minute"),
  ]
    .filter(Boolean)
    .join(", ");
}
