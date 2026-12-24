"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import {
  getGradingSetup,
  saveSetup,
} from "@/features/gradebook/services/gradebook.service";
import type { AssessmentCategory } from "@/features/gradebook/types/gradebook.type";
import { readGradingSetup } from "@/features/gradebook/validations/grading-setup.validation";
import { createAuthorizedFailedState } from "@/lib/form-response";
import type { FormState } from "@/lib/form-state";
import { requireRecordId } from "@/lib/record-id";

export async function saveGradingSetup(
  classId: string,
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const id = requireRecordId(classId);
  const { setup, fieldErrors, message } = readGradingSetup(formData);

  if (message) {
    return { status: "error", message, fieldErrors };
  }

  try {
    await saveSetup(id, setup);
  } catch (error) {
    return createAuthorizedFailedState(error, {
      400: "The categories changed in the meantime. Reload this page and try again.",
      409: "A category you removed still has assessments. Move them to another category first, then remove it.",
    });
  }

  refresh();
  redirect(`/classes/${id}/gradebook`);
}

export async function findAssessmentCategories(
  classId: string,
): Promise<AssessmentCategory[]> {
  return (await getGradingSetup(requireRecordId(classId))).categories;
}
