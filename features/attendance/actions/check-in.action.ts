"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { getAttendancePath } from "@/features/attendance/services/attendance-text.service";
import {
  saveCheckInClosed,
  saveCheckInOpened,
  type SessionTarget,
} from "@/features/attendance/services/attendance.service";
import { saveCheckIn } from "@/features/attendance/services/check-in.service";
import {
  checkInSchema,
  openCheckInSchema,
} from "@/features/attendance/validations/attendance.validation";
import {
  createAuthorizedFailedState,
  createFailedState,
  createInvalidState,
} from "@/lib/form-response";
import type { FormState } from "@/lib/form-state";
import { requireRecordId } from "@/lib/record-id";

const DELETED_MESSAGE = "The attendance for this date was deleted.";
const EXPIRED_MESSAGE =
  "This code no longer works. Scan the one on the screen again.";

export async function openCheckIn(
  target: SessionTarget,
  formData: FormData,
): Promise<FormState> {
  const classId = requireRecordId(target.classId);
  const sessionId = requireRecordId(target.sessionId);
  const result = openCheckInSchema.safeParse(Object.fromEntries(formData));

  if (!result.success) {
    return createInvalidState(result.error);
  }

  try {
    await saveCheckInOpened({ classId, sessionId }, result.data.minutes);
  } catch (error) {
    return createAuthorizedFailedState(error, { 404: DELETED_MESSAGE });
  }

  refresh();
  redirect(`${getAttendancePath(classId, sessionId)}/check-in`);
}

export async function closeCheckIn(target: SessionTarget): Promise<FormState> {
  const classId = requireRecordId(target.classId);
  const sessionId = requireRecordId(target.sessionId);

  try {
    await saveCheckInClosed({ classId, sessionId });
  } catch (error) {
    return createAuthorizedFailedState(error, { 404: DELETED_MESSAGE });
  }

  refresh();
  redirect(getAttendancePath(classId, sessionId));
}

export async function checkIn(
  code: string,
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const result = checkInSchema.safeParse(Object.fromEntries(formData));

  if (!result.success) {
    return createInvalidState(result.error);
  }

  try {
    const firstName = await saveCheckIn(code, result.data.studentNumber);
    return { status: "success", message: `You’re checked in, ${firstName}.` };
  } catch (error) {
    return createFailedState(error, {
      400: EXPIRED_MESSAGE,
      404: "This number isn’t in the class list. Check it, or ask your teacher.",
      410: EXPIRED_MESSAGE,
      429: "Too many students are checking in at once. Wait a minute, then try again.",
    });
  }
}
