"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import {
  saveDeadline,
  saveDeadlineStatus,
} from "@/features/deadlines/services/deadline.service";
import { newDeadlineSchema } from "@/features/deadlines/validations/deadline.validation";
import {
  createAuthorizedFailedState,
  createInvalidState,
} from "@/lib/form-response";
import type { FormState } from "@/lib/form-state";
import { requireRecordId } from "@/lib/record-id";

export async function createDeadline(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const result = newDeadlineSchema.safeParse(Object.fromEntries(formData));

  if (!result.success) {
    return createInvalidState(result.error);
  }

  try {
    await saveDeadline(result.data);
  } catch (error) {
    return createAuthorizedFailedState(error);
  }

  refresh();
  redirect("/dashboard");
}

export async function setDeadlineDone(
  id: string,
  isDone: boolean,
): Promise<FormState> {
  try {
    await saveDeadlineStatus(requireRecordId(id), isDone);
  } catch (error) {
    return createAuthorizedFailedState(error);
  }

  return { status: "success" };
}
