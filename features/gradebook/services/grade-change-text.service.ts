import {
  AVERAGING_LABELS,
  describeWeights,
  getScoreText,
} from "@/features/gradebook/services/grade-text.service";
import type {
  GradeChangeDetails,
  MissingScoreRule,
} from "@/features/gradebook/types/gradebook.type";

const MISSING_SCORE_TREATMENTS: Record<MissingScoreRule, string> = {
  zero: "Counted as zero",
  excluded: "Left out",
};

type GradeChangeText = {
  title: string;
  changes: { label: string; before: string; after: string }[];
};

export function describeGradeChange(
  details: GradeChangeDetails,
): GradeChangeText {
  switch (details.type) {
    case "score":
      return {
        title: `${details.student}, ${details.assessment}`,
        changes: [
          {
            label: "Score",
            before: getScoreText(details.before),
            after: getScoreText(details.after),
          },
        ],
      };
    case "assessment": {
      const { before, after } = details;

      return {
        title: after.title,
        changes: keepDifferent([
          {
            label: "Maximum score",
            before: String(before.maxScore),
            after: String(after.maxScore),
          },
          {
            label: "Category",
            before: before.category ?? "No category",
            after: after.category ?? "No category",
          },
        ]),
      };
    }
    case "grading": {
      const { before, after } = details;

      return {
        title: "Grading setup",
        changes: keepDifferent([
          {
            label: "Categories",
            before: describeWeights(before.categories),
            after: describeWeights(after.categories),
          },
          {
            label: "Combining scores",
            before: AVERAGING_LABELS[before.averagingMethod],
            after: AVERAGING_LABELS[after.averagingMethod],
          },
          {
            label: "Missing scores",
            before: MISSING_SCORE_TREATMENTS[before.missingScoreRule],
            after: MISSING_SCORE_TREATMENTS[after.missingScoreRule],
          },
        ]),
      };
    }
  }
}

function keepDifferent(
  changes: GradeChangeText["changes"],
): GradeChangeText["changes"] {
  return changes.filter(({ before, after }) => before !== after);
}
