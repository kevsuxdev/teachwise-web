import type {
  ReportRules,
  ReportSignal,
  StudentReport,
} from "@/features/reports/types/report.type";
import { formatCount } from "@/lib/format-count";

const ruleListFormat = new Intl.ListFormat("en", { type: "disjunction" });

export function describeSignal(
  signal: ReportSignal,
  { grade, missingCount }: Pick<StudentReport, "grade" | "missingCount">,
  { passingGrade }: ReportRules,
): string {
  switch (signal.type) {
    case "low-grade":
      return `Grade of ${grade}% is below passing (${passingGrade}%)`;
    case "missing-scores":
      return formatCount(missingCount, "missing score");
    case "falling-results":
      return `Last 3 scores average ${signal.after}%, down from ${signal.before}%`;
  }
}

export function describeRules({
  passingGrade,
  missingLimit,
  dropLimit,
}: ReportRules): string {
  return ruleListFormat.format([
    `a grade below ${passingGrade}%`,
    ...(missingLimit === null
      ? []
      : [`${missingLimit} or more missing scores`]),
    ...(dropLimit === null
      ? []
      : [
          `last 3 scores that average ${dropLimit} or more points lower than before`,
        ]),
  ]);
}
