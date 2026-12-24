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

  return recordedCount === studentCount
    ? "All scores recorded"
    : `${recordedCount} of ${studentCount} recorded`;
}
