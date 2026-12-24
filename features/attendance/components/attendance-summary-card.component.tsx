import type { ReactNode } from "react";
import { Card } from "@/components/ui/card.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { AttendanceRate } from "@/features/attendance/components/attendance-rate.component";
import type { AttendanceSummary } from "@/features/attendance/types/attendance.type";
import { StatTile } from "@/features/reports/components/stat-tile.component";
import { formatCount } from "@/lib/format-count";

type AttendanceSummaryCardProps = {
  summary: AttendanceSummary;
  children: ReactNode;
};

export function AttendanceSummaryCard({
  summary,
  children,
}: AttendanceSummaryCardProps) {
  const { rate, dayCount, absentCount, lateCount, excusedCount, students } =
    summary;

  return (
    <Card className="overflow-hidden">
      <CardHeader title="Attendance">
        <div className="flex flex-wrap gap-2 py-1 sm:gap-3">{children}</div>
      </CardHeader>
      <dl className="grid grid-cols-2 gap-px bg-border lg:grid-cols-4">
        <StatTile label="Attendance rate" note="Late counts as present">
          <AttendanceRate rate={rate} />
        </StatTile>
        <StatTile
          label="Days recorded"
          note={formatCount(students.length, "student")}
        >
          {dayCount}
        </StatTile>
        <StatTile label="Absences" note={`${excusedCount} more excused`}>
          {absentCount}
        </StatTile>
        <StatTile label="Late arrivals" note="All students together">
          {lateCount}
        </StatTile>
      </dl>
    </Card>
  );
}
