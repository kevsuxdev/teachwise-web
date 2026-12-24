"use server";

import { refresh } from "next/cache";
import { saveDocumentHeader } from "@/features/document-header/services/document-header.service";
import { documentHeaderSchema } from "@/features/document-header/validations/document-header.validation";
import {
  createAuthorizedFailedState,
  createInvalidState,
} from "@/lib/form-response";
import type { FormState } from "@/lib/form-state";

export async function updateDocumentHeader(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const result = documentHeaderSchema.safeParse(Object.fromEntries(formData));

  if (!result.success) {
    return createInvalidState(result.error);
  }

  try {
    await saveDocumentHeader(result.data);
  } catch (error) {
    return createAuthorizedFailedState(error);
  }

  refresh();
  return {
    status: "success",
    message: result.data.name ? "Header saved." : "Header removed.",
  };
}
