import type { Student } from "@/features/students/types/student.type";
import type { Page } from "@/lib/page";

export const STATUS_LABELS = {
  present: "Present",
  late: "Late",
  absent: "Absent",
  excused: "Excused",
};

export type AttendanceStatus = keyof typeof STATUS_LABELS;

export const ATTENDANCE_STATUSES = Object.keys(
  STATUS_LABELS,
) as AttendanceStatus[];

export const MAX_NOTE_LENGTH = 200;

export const CHECK_IN_MINUTES = [5, 10, 15, 30, 60];

export type AttendanceCounts = {
  presentCount: number;
  lateCount: number;
  absentCount: number;
  excusedCount: number;
};

export type AttendanceSession = AttendanceCounts & {
  id: string;
  heldOn: string;
  studentCount: number;
};

export type StudentRecord = {
  student: Student;
  status: AttendanceStatus | null;
  note: string | null;
  checkedInAt: string | null;
};

export type StudentAttendance = AttendanceCounts & {
  student: Student;
  rate: number | null;
};

export type AttendanceSummary = AttendanceCounts & {
  rate: number | null;
  dayCount: number;
  students: StudentAttendance[];
};

export type SheetRecord = {
  sessionId: string;
  status: AttendanceStatus;
  note: string | null;
};

export type AttendanceSheet = {
  sessions: { id: string; heldOn: string }[];
  students: (StudentAttendance & { records: SheetRecord[] })[];
};

export type StudentHistory = Page<SheetRecord & { heldOn: string }> & {
  totals: AttendanceCounts & { rate: number | null };
};

export type OpenCheckIn = { code: string; endsAt: string };

export type CheckInDetails = {
  class: { name: string; section: string | null };
  heldOn: string;
};
