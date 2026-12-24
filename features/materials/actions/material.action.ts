"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import {
  deleteMaterial,
  saveMaterial,
} from "@/features/materials/services/material.service";
import { materialSchema } from "@/features/materials/validations/material.validation";
import {
  createAuthorizedFailedState,
  createInvalidState,
} from "@/lib/form-response";
import type { FormState } from "@/lib/form-state";
import { requireRecordId } from "@/lib/record-id";

const FAILED_MESSAGES = { 404: "This material no longer exists." };

export async function updateMaterial(
  materialId: string,
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const result = materialSchema.safeParse(Object.fromEntries(formData));

  if (!result.success) {
    return createInvalidState(result.error);
  }

  try {
    await saveMaterial(requireRecordId(materialId), result.data);
  } catch (error) {
    return createAuthorizedFailedState(error, FAILED_MESSAGES);
  }

  refresh();
  return { status: "success", message: "Changes saved." };
}

export async function removeMaterial(materialId: string): Promise<FormState> {
  try {
    await deleteMaterial(requireRecordId(materialId));
  } catch (error) {
    return createAuthorizedFailedState(error, FAILED_MESSAGES);
  }

  refresh();
  redirect("/assistant/materials");
}
