"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import {
  deleteLessonPlan,
  saveLessonPlan,
  saveNewLessonPlan,
} from "@/features/lesson-plans/services/lesson-plan.service";
import { lessonPlanSchema } from "@/features/lesson-plans/validations/lesson-plan.validation";
import {
  createAuthorizedFailedState,
  createInvalidState,
} from "@/lib/form-response";
import type { FormState } from "@/lib/form-state";
import { requireRecordId } from "@/lib/record-id";

const FAILED_MESSAGES = {
  400: "This lesson plan couldn’t be saved. Check the class and try again.",
  404: "This lesson plan no longer exists.",
};

export async function createLessonPlan(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const result = lessonPlanSchema.safeParse(Object.fromEntries(formData));

  if (!result.success) {
    return createInvalidState(result.error);
  }

  let id: string;

  try {
    id = await saveNewLessonPlan(result.data);
  } catch (error) {
    return createAuthorizedFailedState(error, FAILED_MESSAGES);
  }

  refresh();
  redirect(`/lesson-plans/${id}`);
}

export async function updateLessonPlan(
  lessonPlanId: string,
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const result = lessonPlanSchema.safeParse(Object.fromEntries(formData));

  if (!result.success) {
    return createInvalidState(result.error);
  }

  try {
    await saveLessonPlan(requireRecordId(lessonPlanId), result.data);
  } catch (error) {
    return createAuthorizedFailedState(error, FAILED_MESSAGES);
  }

  refresh();
  return {
    status: "success",
    message:
      result.data.status === "ready" ? "Lesson plan saved." : "Draft saved.",
  };
}

export async function removeLessonPlan(
  lessonPlanId: string,
): Promise<FormState> {
  try {
    await deleteLessonPlan(requireRecordId(lessonPlanId));
  } catch (error) {
    return createAuthorizedFailedState(error, FAILED_MESSAGES);
  }

  refresh();
  redirect("/lesson-plans");
}
