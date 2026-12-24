import "server-only";
import { z } from "zod";
import {
  ATTENDANCE_STATUSES,
  type AttendanceSession,
  type AttendanceSheet,
  type AttendanceSummary,
  type OpenCheckIn,
  type StudentHistory,
  type StudentRecord,
} from "@/features/attendance/types/attendance.type";
import type { RecordEntry } from "@/features/attendance/validations/attendance.validation";
import { studentRecordSchema } from "@/features/students/services/student.service";
import {
  getAuthorized,
  postAuthorized,
  sendAuthorized,
} from "@/lib/authorized-request";
import { createPageSchema, MAX_PAGE_SIZE, type Page } from "@/lib/page";

const statusSchema = z.enum(ATTENDANCE_STATUSES);

const countsSchema = z.object({
  presentCount: z.number(),
  lateCount: z.number(),
  absentCount: z.number(),
  excusedCount: z.number(),
});

const totalsSchema = countsSchema.extend({ rate: z.number().nullable() });

const sessionSchema: z.ZodType<AttendanceSession> = countsSchema.extend({
  id: z.string(),
  heldOn: z.string(),
  studentCount: z.number(),
});

const studentRecordsSchema: z.ZodType<StudentRecord> = z.object({
  student: studentRecordSchema,
  status: statusSchema.nullable(),
  note: z.string().nullable(),
  checkedInAt: z.string().nullable(),
});

const studentAttendanceSchema = totalsSchema.extend({
  student: studentRecordSchema,
});

const summarySchema: z.ZodType<AttendanceSummary> = totalsSchema.extend({
  dayCount: z.number(),
  students: z.array(studentAttendanceSchema),
});

const sheetRecordSchema = z.object({
  sessionId: z.string(),
  status: statusSchema,
  note: z.string().nullable(),
});

const sheetSchema: z.ZodType<AttendanceSheet> = z.object({
  sessions: z.array(z.object({ id: z.string(), heldOn: z.string() })),
  students: z.array(
    studentAttendanceSchema.extend({ records: z.array(sheetRecordSchema) }),
  ),
});

const historySchema: z.ZodType<StudentHistory> = z.object({
  totals: totalsSchema,
  items: z.array(sheetRecordSchema.extend({ heldOn: z.string() })),
  total: z.number(),
});

export type SessionTarget = { classId: string; sessionId: string };

export async function getSessions(
  classId: string,
  page: number,
  pageSize: number,
): Promise<Page<AttendanceSession>> {
  return getAuthorized(
    getSessionsPath(classId),
    createPageSchema(sessionSchema),
    { page, pageSize },
  );
}

export async function getSession(
  target: SessionTarget,
): Promise<AttendanceSession> {
  return getAuthorized(getSessionPath(target), sessionSchema);
}

export async function saveNewSession(
  classId: string,
  heldOn: string,
): Promise<string> {
  const { id } = await postAuthorized(
    getSessionsPath(classId),
    { heldOn },
    z.object({ id: z.string() }),
  );
  return id;
}

export async function saveSessionDate(
  target: SessionTarget,
  heldOn: string,
): Promise<void> {
  await sendAuthorized("put", getSessionPath(target), { heldOn });
}

export async function deleteSession(target: SessionTarget): Promise<void> {
  await sendAuthorized("delete", getSessionPath(target));
}

export async function getRecords(
  target: SessionTarget,
  page: number,
): Promise<Page<StudentRecord>> {
  return getAuthorized(
    `${getSessionPath(target)}/records`,
    createPageSchema(studentRecordsSchema),
    { page, pageSize: MAX_PAGE_SIZE },
  );
}

export async function saveRecords(
  target: SessionTarget,
  records: RecordEntry[],
): Promise<void> {
  await sendAuthorized("put", `${getSessionPath(target)}/records`, {
    records,
  });
}

export async function findOpenCheckIn(
  target: SessionTarget,
): Promise<OpenCheckIn | null> {
  const { checkIn } = await getAuthorized(
    `${getSessionPath(target)}/check-in`,
    z.object({
      checkIn: z.object({ code: z.string(), endsAt: z.string() }).nullable(),
    }),
  );
  return checkIn;
}

export async function saveCheckInOpened(
  target: SessionTarget,
  minutes: number,
): Promise<void> {
  await sendAuthorized("put", `${getSessionPath(target)}/check-in`, {
    minutes,
  });
}

export async function saveCheckInClosed(target: SessionTarget): Promise<void> {
  await sendAuthorized("delete", `${getSessionPath(target)}/check-in`);
}

export async function getAttendanceSummary(
  classId: string,
): Promise<AttendanceSummary> {
  return getAuthorized(`/classes/${classId}/attendance-summary`, summarySchema);
}

export async function getAttendanceSheet(
  classId: string,
): Promise<AttendanceSheet> {
  return getAuthorized(`/classes/${classId}/attendance-sheet`, sheetSchema);
}

export async function getStudentHistory(
  classId: string,
  studentId: string,
  pageSize: number,
): Promise<StudentHistory> {
  return getAuthorized(
    `/classes/${classId}/students/${studentId}/attendance`,
    historySchema,
    { pageSize },
  );
}

function getSessionsPath(classId: string): string {
  return `/classes/${classId}/attendance-sessions`;
}

function getSessionPath({ classId, sessionId }: SessionTarget): string {
  return `${getSessionsPath(classId)}/${sessionId}`;
}
