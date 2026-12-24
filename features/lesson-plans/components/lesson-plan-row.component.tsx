import Link from "next/link";
import { LessonStatus } from "@/features/lesson-plans/components/lesson-status.component";
import type { LessonPlanSummary } from "@/features/lesson-plans/types/lesson-plan.type";

type LessonPlanRowProps = Pick<LessonPlanSummary, "id" | "title" | "status"> & {
  details: string;
};

export function LessonPlanRow({
  id,
  title,
  status,
  details,
}: LessonPlanRowProps) {
  return (
    <li className="relative flex items-center justify-between gap-4 px-5 py-3.5 transition-colors hover:bg-surface/60 sm:px-6">
      <div className="min-w-0">
        <Link
          href={`/lesson-plans/${id}`}
          className="font-medium break-words after:absolute after:inset-0"
        >
          {title}
        </Link>
        <p className="text-sm break-words text-muted">{details}</p>
      </div>
      {status === "draft" && <LessonStatus status={status} />}
    </li>
  );
}
