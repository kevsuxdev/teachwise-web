import {
  STATUS_LABELS,
  type AttendanceSheet,
  type SheetRecord,
} from "@/features/attendance/types/attendance.type";
import type { CsvRow } from "@/lib/csv";

export function createAttendanceRows({
  sessions,
  students,
}: AttendanceSheet): CsvRow[] {
  return [
    [
      "Last name",
      "First name",
      "Middle name",
      "Student number",
      "Present",
      "Late",
      "Absent",
      "Excused",
      "Attendance (%)",
      ...sessions.map(({ heldOn }) => heldOn),
    ],
    ...students.map(({ student, records, ...totals }) => [
      student.lastName,
      student.firstName,
      student.middleName,
      student.studentNumber,
      totals.presentCount,
      totals.lateCount,
      totals.absentCount,
      totals.excusedCount,
      totals.rate,
      ...sessions.map(({ id }) =>
        describeRecord(records.find(({ sessionId }) => sessionId === id)),
      ),
    ]),
  ];
}

function describeRecord(record: SheetRecord | undefined): string | null {
  if (!record) {
    return null;
  }

  const label = STATUS_LABELS[record.status];
  return record.note ? `${label} (${record.note})` : label;
}
