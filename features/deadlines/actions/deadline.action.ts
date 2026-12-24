"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { getMonth } from "@/features/calendar/services/calendar-month.service";
import {
  deleteDeadline,
  saveDeadline,
  saveDeadlineStatus,
  saveNewDeadline,
} from "@/features/deadlines/services/deadline.service";
import { deadlineSchema } from "@/features/deadlines/validations/deadline.validation";
import {
  createAuthorizedFailedState,
  createInvalidState,
} from "@/lib/form-response";
import type { FormState } from "@/lib/form-state";
import { requireRecordId } from "@/lib/record-id";

const FAILED_MESSAGES = {
  400: "This deadline couldn’t be saved. Check the class and try again.",
  404: "This deadline no longer exists.",
};

export async function createDeadline(
  isFromCalendar: boolean,
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const result = deadlineSchema.safeParse(Object.fromEntries(formData));

  if (!result.success) {
    return createInvalidState(result.error);
  }

  try {
    await saveNewDeadline(result.data);
  } catch (error) {
    return createAuthorizedFailedState(error, FAILED_MESSAGES);
  }

  refresh();
  redirect(
    isFromCalendar
      ? `/calendar?month=${getMonth(result.data.dueOn)}`
      : "/dashboard",
  );
}

export async function updateDeadline(
  id: string,
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const result = deadlineSchema.safeParse(Object.fromEntries(formData));

  if (!result.success) {
    return createInvalidState(result.error);
  }

  try {
    await saveDeadline(requireRecordId(id), result.data);
  } catch (error) {
    return createAuthorizedFailedState(error, FAILED_MESSAGES);
  }

  refresh();
  return { status: "success", message: "Deadline saved." };
}

export async function setDeadlineDone(
  id: string,
  isDone: boolean,
): Promise<FormState> {
  try {
    await saveDeadlineStatus(requireRecordId(id), isDone);
  } catch (error) {
    return createAuthorizedFailedState(error, FAILED_MESSAGES);
  }

  return { status: "success" };
}

export async function changeDeadlineStatus(
  id: string,
  isDone: boolean,
): Promise<FormState> {
  const state = await setDeadlineDone(id, isDone);
  refresh();

  return state;
}

export async function removeDeadline(
  id: string,
  month: string,
): Promise<FormState> {
  try {
    await deleteDeadline(requireRecordId(id));
  } catch (error) {
    return createAuthorizedFailedState(error, FAILED_MESSAGES);
  }

  refresh();
  redirect(`/calendar?month=${encodeURIComponent(month)}`);
}
