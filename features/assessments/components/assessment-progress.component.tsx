import { CheckIcon } from "@/components/icons/check.icon";
import { ProgressBar } from "@/components/ui/progress-bar.component";
import type { Assessment } from "@/features/assessments/types/assessment.type";

type AssessmentProgressProps = Pick<
  Assessment,
  "studentCount" | "recordedCount"
>;

export function AssessmentProgress({
  studentCount,
  recordedCount,
}: AssessmentProgressProps) {
  if (studentCount === 0) {
    return "No students in this class yet";
  }

  if (recordedCount === studentCount) {
    return (
      <span className="inline-flex items-center gap-1.5">
        <CheckIcon className="size-4 shrink-0 text-success" />
        All scores recorded
      </span>
    );
  }

  return (
    <span className="flex flex-col items-end gap-1.5">
      {`${recordedCount} of ${studentCount} recorded`}
      <ProgressBar
        percent={(recordedCount / studentCount) * 100}
        className="w-24"
      />
    </span>
  );
}
