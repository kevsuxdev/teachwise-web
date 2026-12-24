import { Badge } from "@/components/ui/badge.component";
import type { LessonPlanStatus } from "@/features/lesson-plans/types/lesson-plan.type";

export function LessonStatus({ status }: { status: LessonPlanStatus }) {
  return status === "ready" ? (
    <Badge>Ready</Badge>
  ) : (
    <Badge tone="neutral">Draft</Badge>
  );
}
