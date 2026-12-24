import Link from "next/link";
import type { LessonPlanSummary } from "@/features/lesson-plans/types/lesson-plan.type";

type LessonPlanRowProps = Pick<LessonPlanSummary, "id" | "title"> & {
  details: string;
};

export function LessonPlanRow({ id, title, details }: LessonPlanRowProps) {
  return (
    <li className="relative px-5 py-3.5 transition-colors hover:bg-surface/60 sm:px-6">
      <Link
        href={`/lesson-plans/${id}`}
        className="font-medium break-words after:absolute after:inset-0"
      >
        {title}
      </Link>
      <p className="text-sm break-words text-muted">{details}</p>
    </li>
  );
}
