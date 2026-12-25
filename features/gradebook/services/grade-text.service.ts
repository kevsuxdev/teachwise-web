import type {
  AveragingMethod,
  MissingScoreRule,
  RecordedScore,
} from "@/features/gradebook/types/gradebook.type";

export const MISSING_SCORE_LABELS: Record<MissingScoreRule, string> = {
  zero: "Missing scores count as zero",
  excluded: "Missing scores are left out",
};

export const AVERAGING_LABELS: Record<AveragingMethod, string> = {
  points: "Total points",
  percentages: "Average of percentages",
};

const STATUS_LABELS = {
  ungraded: "Not scored",
  missing: "Missing",
  exempt: "Exempt",
};

export function getScoreText({ status, score }: RecordedScore): string {
  return status === "scored" ? String(score) : STATUS_LABELS[status];
}

export function getScoreValue(
  recorded: RecordedScore | undefined,
): string | number | null {
  if (!recorded || recorded.status === "ungraded") {
    return null;
  }

  return recorded.score ?? getScoreText(recorded);
}

export function describeWeights(
  categories: { name: string; weight: number }[],
): string {
  return categories.length > 0
    ? categories.map(({ name, weight }) => `${name} ${weight}%`).join(", ")
    : "No categories";
}
