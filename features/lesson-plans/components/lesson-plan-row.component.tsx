import type { ReactNode } from "react";
import { ListRow } from "@/components/shared/list-row.component";
import { RowLink } from "@/components/ui/row-link.component";
import { LessonStatus } from "@/features/lesson-plans/components/lesson-status.component";
import type { LessonPlanSummary } from "@/features/lesson-plans/types/lesson-plan.type";

type LessonPlanRowProps = Pick<LessonPlanSummary, "id" | "title" | "status"> & {
  details: ReactNode;
};

export function LessonPlanRow({
  id,
  title,
  status,
  details,
}: LessonPlanRowProps) {
  return (
    <ListRow className="grid-cols-[minmax(0,1fr)_auto]">
      <div className="min-w-0">
        <h3 className="text-base font-medium break-words">
          <RowLink href={`/lesson-plans/${id}`}>{title}</RowLink>
        </h3>
        <div className="mt-0.5 break-words text-muted">{details}</div>
      </div>
      <p>
        <span className="sr-only">Status: </span>
        <LessonStatus status={status} />
      </p>
    </ListRow>
  );
}
