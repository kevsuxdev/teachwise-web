import type {
  MissingScoreRule,
  RecordedScore,
} from "@/features/gradebook/types/gradebook.type";

export function describeScore(
  recorded: RecordedScore | undefined,
  maxScore: number,
  missingScoreRule: MissingScoreRule,
): string {
  switch (recorded?.status) {
    case "scored":
      return `${recorded.score} out of ${maxScore}`;
    case "missing":
      return missingScoreRule === "zero"
        ? `Missing, counts as 0 out of ${maxScore}`
        : "Missing, left out";
    case "exempt":
      return "Exempt, left out";
    default:
      return "Not scored yet, left out";
  }
}
