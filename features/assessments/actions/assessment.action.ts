"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import {
  deleteAssessment,
  saveAssessment,
  saveAssessmentChanges,
} from "@/features/assessments/services/assessment.service";
import {
  assessmentDetailsSchema,
  newAssessmentSchema,
} from "@/features/assessments/validations/assessment.validation";
import {
  createAuthorizedFailedState,
  createInvalidState,
} from "@/lib/form-response";
import type { FormState } from "@/lib/form-state";
import { requireRecordId } from "@/lib/record-id";

export async function createAssessment(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const state = await addAssessment(formData);

  if (state.status === "success") {
    redirect(`/classes/${requireRecordId(String(formData.get("classId")))}`);
  }

  return state;
}

export async function addAssessment(formData: FormData): Promise<FormState> {
  const result = newAssessmentSchema.safeParse(Object.fromEntries(formData));

  if (!result.success) {
    return createInvalidState(result.error);
  }

  try {
    await saveAssessment(result.data);
  } catch (error) {
    return createAuthorizedFailedState(error, {
      400: "This assessment couldn’t be saved. Check the class and try again.",
    });
  }

  refresh();
  return { status: "success" };
}

export async function updateAssessment(
  assessmentId: string,
  formData: FormData,
): Promise<FormState> {
  const result = assessmentDetailsSchema.safeParse(
    Object.fromEntries(formData),
  );

  if (!result.success) {
    return createInvalidState(result.error);
  }

  try {
    await saveAssessmentChanges(requireRecordId(assessmentId), result.data);
  } catch (error) {
    return createAuthorizedFailedState(error, {
      400: "The categories of this class changed. Reload this page and try again.",
      409: "A recorded score is higher than this maximum. Change that score first.",
    });
  }

  refresh();
  return { status: "success" };
}

export async function removeAssessment(
  assessmentId: string,
  classId: string,
): Promise<FormState> {
  try {
    await deleteAssessment(requireRecordId(assessmentId));
  } catch (error) {
    return createAuthorizedFailedState(error, {
      409: "This assessment already has scores, so it can’t be deleted.",
    });
  }

  refresh();
  redirect(`/classes/${requireRecordId(classId)}`);
}
