import { ListCard } from "@/components/shared/list-card.component";
import { ListRow } from "@/components/shared/list-row.component";
import { Badge } from "@/components/ui/badge.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { RowLink } from "@/components/ui/row-link.component";
import { AttendanceRate } from "@/features/attendance/components/attendance-rate.component";
import {
  describeCounts,
  formatHeldOn,
  getAttendancePath,
} from "@/features/attendance/services/attendance-text.service";
import { getStudentHistory } from "@/features/attendance/services/attendance.service";
import { STATUS_LABELS } from "@/features/attendance/types/attendance.type";

const SHOWN_DAYS = 10;
const STATUS_TONES = {
  late: "warning",
  absent: "danger",
  excused: "neutral",
} as const;

type StudentHistoryCardProps = { classId: string; studentId: string };

export async function StudentHistoryCard({
  classId,
  studentId,
}: StudentHistoryCardProps) {
  const { totals, items, total } = await getStudentHistory(
    classId,
    studentId,
    SHOWN_DAYS,
  );

  return (
    <ListCard
      header={
        <CardHeader title="Attendance">
          <p className="text-lg font-semibold tabular-nums">
            <AttendanceRate rate={totals.rate} />
          </p>
        </CardHeader>
      }
    >
      {total === 0 ? (
        <p className="px-5 py-6 text-sm text-muted sm:px-6">
          No attendance has been recorded for this student yet.
        </p>
      ) : (
        <>
          <p className="border-b border-border px-5 py-3.5 text-sm text-pretty text-muted tabular-nums sm:px-6">
            {describeCounts(totals)}. Late counts as present, and excused days
            are left out of the rate.
          </p>
          <ul className="divide-y divide-border">
            {items.map(({ sessionId, heldOn, status, note }) => (
              <ListRow
                key={sessionId}
                className="grid-cols-[minmax(0,1fr)_auto]"
              >
                <div className="min-w-0">
                  <h3 className="font-medium">
                    <RowLink href={getAttendancePath(classId, sessionId)}>
                      {formatHeldOn(heldOn)}
                    </RowLink>
                  </h3>
                  {note && <p className="break-words text-muted">{note}</p>}
                </div>
                <p className="text-muted">
                  {status === "present" ? (
                    STATUS_LABELS[status]
                  ) : (
                    <Badge tone={STATUS_TONES[status]}>
                      {STATUS_LABELS[status]}
                    </Badge>
                  )}
                </p>
              </ListRow>
            ))}
          </ul>
          {total > items.length && (
            <p className="border-t border-border px-5 py-4 text-sm text-muted sm:px-6">
              Showing the latest {items.length} of {total} days.
            </p>
          )}
        </>
      )}
    </ListCard>
  );
}
