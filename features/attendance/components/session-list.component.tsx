import { ListCard } from "@/components/shared/list-card.component";
import { ListRow } from "@/components/shared/list-row.component";
import { Pagination } from "@/components/shared/pagination.component";
import { Badge } from "@/components/ui/badge.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { RowLink } from "@/components/ui/row-link.component";
import {
  countUnmarked,
  describeCounts,
  formatHeldOn,
  getAttendancePath,
} from "@/features/attendance/services/attendance-text.service";
import type { AttendanceSession } from "@/features/attendance/types/attendance.type";
import type { Page } from "@/lib/page";

type SessionListProps = {
  classId: string;
  sessions: Page<AttendanceSession>;
  page: number;
  pageSize: number;
};

export function SessionList({
  classId,
  sessions: { items, total },
  page,
  pageSize,
}: SessionListProps) {
  return (
    <ListCard header={<CardHeader title="By date" />}>
      <ul className="divide-y divide-border">
        {items.map((session) => {
          const unmarkedCount = countUnmarked(session);

          return (
            <ListRow
              key={session.id}
              className="grid-cols-[minmax(0,1fr)_auto]"
            >
              <div className="min-w-0">
                <h3 className="text-base font-medium">
                  <RowLink href={getAttendancePath(classId, session.id)}>
                    {formatHeldOn(session.heldOn)}
                  </RowLink>
                </h3>
                <p className="text-muted tabular-nums">
                  {describeCounts(session)}
                </p>
              </div>
              <p className="text-right text-muted tabular-nums">
                {unmarkedCount > 0 ? (
                  <Badge tone="warning">{unmarkedCount} not marked</Badge>
                ) : (
                  "All marked"
                )}
              </p>
            </ListRow>
          );
        })}
      </ul>
      <Pagination
        path={getAttendancePath(classId)}
        page={page}
        pageSize={pageSize}
        total={total}
      />
    </ListCard>
  );
}
