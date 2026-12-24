"use server";

import { refresh } from "next/cache";
import { getLessonPlan } from "@/features/lesson-plans/services/lesson-plan.service";
import {
  deleteLessonTemplate,
  saveLessonTemplate,
} from "@/features/lesson-plans/services/lesson-template.service";
import { lessonTemplateSchema } from "@/features/lesson-plans/validations/lesson-template.validation";
import {
  createAuthorizedFailedState,
  createInvalidState,
} from "@/lib/form-response";
import type { FormState } from "@/lib/form-state";
import { requireRecordId } from "@/lib/record-id";

export async function createLessonTemplate(
  lessonPlanId: string,
  formData: FormData,
): Promise<FormState> {
  const { objectives, content, activities } = await getLessonPlan(
    requireRecordId(lessonPlanId),
  );
  const result = lessonTemplateSchema.safeParse({
    name: formData.get("name"),
    objectives: objectives ?? "",
    content: content ?? "",
    activities: activities ?? "",
  });

  if (!result.success) {
    return createInvalidState(result.error);
  }

  try {
    await saveLessonTemplate(result.data);
  } catch (error) {
    return createAuthorizedFailedState(error);
  }

  refresh();
  return { status: "success" };
}

export async function removeLessonTemplate(
  templateId: string,
): Promise<FormState> {
  try {
    await deleteLessonTemplate(requireRecordId(templateId));
  } catch (error) {
    return createAuthorizedFailedState(error, {
      404: "This template was already deleted.",
    });
  }

  refresh();
  return { status: "success" };
}
