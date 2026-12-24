import type {
  AttendanceCounts,
  AttendanceSession,
} from "@/features/attendance/types/attendance.type";
import { formatDate, formatWeekDay } from "@/lib/format-date";

export function describeCounts({
  presentCount,
  lateCount,
  absentCount,
  excusedCount,
}: AttendanceCounts): string {
  const parts = [
    { count: presentCount, label: "present" },
    { count: lateCount, label: "late" },
    { count: absentCount, label: "absent" },
    { count: excusedCount, label: "excused" },
  ].filter(({ count }) => count > 0);

  return parts.length > 0
    ? parts.map(({ count, label }) => `${count} ${label}`).join(", ")
    : "Nobody marked yet";
}

export function countUnmarked(session: AttendanceSession): number {
  const { presentCount, lateCount, absentCount, excusedCount } = session;

  return (
    session.studentCount - presentCount - lateCount - absentCount - excusedCount
  );
}

export function formatHeldOn(heldOn: string): string {
  return `${formatWeekDay(heldOn, "short")}, ${formatDate(heldOn)}`;
}

export function getAttendancePath(classId: string, sessionId?: string): string {
  const path = `/classes/${classId}/attendance`;

  return sessionId ? `${path}/${sessionId}` : path;
}
