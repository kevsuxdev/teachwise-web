"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { getAttendancePath } from "@/features/attendance/services/attendance-text.service";
import {
  deleteSession,
  saveNewSession,
  saveRecords,
  saveSessionDate,
  type SessionTarget,
} from "@/features/attendance/services/attendance.service";
import {
  createHeldOnSchema,
  recordEntriesSchema,
} from "@/features/attendance/validations/attendance.validation";
import {
  createAuthorizedFailedState,
  createInvalidState,
} from "@/lib/form-response";
import type { FormState } from "@/lib/form-state";
import { requireRecordId } from "@/lib/record-id";
import { getToday } from "@/lib/today";

const DELETED_MESSAGE = "The attendance for this date was deleted.";

export async function takeAttendance(classId: string): Promise<FormState> {
  return openSession(classId, await getToday());
}

export async function takeAttendanceOn(
  classId: string,
  formData: FormData,
): Promise<FormState> {
  const result = createHeldOnSchema(await getToday()).safeParse(
    Object.fromEntries(formData),
  );

  return result.success
    ? openSession(classId, result.data.heldOn)
    : createInvalidState(result.error);
}

export async function changeDate(
  target: SessionTarget,
  formData: FormData,
): Promise<FormState> {
  const result = createHeldOnSchema(await getToday()).safeParse(
    Object.fromEntries(formData),
  );

  if (!result.success) {
    return createInvalidState(result.error);
  }

  try {
    await saveSessionDate(requireTarget(target), result.data.heldOn);
  } catch (error) {
    return createAuthorizedFailedState(error, {
      404: DELETED_MESSAGE,
      409: "This class already has attendance for that date.",
    });
  }

  refresh();
  return { status: "success" };
}

export async function removeAttendance(
  target: SessionTarget,
): Promise<FormState> {
  const checkedTarget = requireTarget(target);

  try {
    await deleteSession(checkedTarget);
  } catch (error) {
    return createAuthorizedFailedState(error, { 404: DELETED_MESSAGE });
  }

  refresh();
  redirect(getAttendancePath(checkedTarget.classId));
}

export async function saveAttendance(
  target: SessionTarget,
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const result = recordEntriesSchema.safeParse(
    formData.getAll("studentId").map((studentId) => ({
      studentId,
      status: formData.get(`status-${studentId}`),
      note: formData.get(`note-${studentId}`) ?? "",
    })),
  );

  if (!result.success) {
    return {
      status: "error",
      message: "Nothing was saved. Reload this page and try again.",
    };
  }

  if (result.data.length === 0) {
    return { status: "success", message: "Everything is already saved." };
  }

  try {
    await saveRecords(requireTarget(target), result.data);
  } catch (error) {
    return createAuthorizedFailedState(error, {
      400: "The class list changed. Reload this page and try again.",
      404: DELETED_MESSAGE,
    });
  }

  refresh();
  return { status: "success", message: "Attendance saved." };
}

async function openSession(
  classId: string,
  heldOn: string,
): Promise<FormState> {
  const id = requireRecordId(classId);
  let sessionId: string;

  try {
    sessionId = await saveNewSession(id, heldOn);
  } catch (error) {
    return createAuthorizedFailedState(error);
  }

  refresh();
  redirect(getAttendancePath(id, sessionId));
}

function requireTarget({ classId, sessionId }: SessionTarget): SessionTarget {
  return {
    classId: requireRecordId(classId),
    sessionId: requireRecordId(sessionId),
  };
}
