import { getScoreText } from "@/features/gradebook/services/grade-text.service";
import type { RecordedScore } from "@/features/gradebook/types/gradebook.type";

export function ScoreValue({
  status = "ungraded",
  score = null,
}: Partial<RecordedScore>) {
  if (status === "ungraded") {
    return (
      <span className="text-muted">
        <span aria-hidden>–</span>
        <span className="sr-only">Not scored</span>
      </span>
    );
  }

  return status === "scored" ? (
    score
  ) : (
    <span
      className={`text-xs ${status === "missing" ? "font-medium text-warning" : "text-muted"}`}
    >
      {getScoreText({ status, score })}
    </span>
  );
}
