"use server";

import { refresh } from "next/cache";
import { savePreferences } from "@/features/preferences/services/preferences.service";
import { preferencesSchema } from "@/features/preferences/validations/preferences.validation";
import {
  createAuthorizedFailedState,
  createInvalidState,
} from "@/lib/form-response";
import type { FormState } from "@/lib/form-state";

export async function updatePreferences(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const result = preferencesSchema.safeParse(Object.fromEntries(formData));

  if (!result.success) {
    return createInvalidState(result.error);
  }

  try {
    await savePreferences(result.data);
  } catch (error) {
    return createAuthorizedFailedState(error);
  }

  refresh();
  return { status: "success", message: "Preferences saved." };
}
