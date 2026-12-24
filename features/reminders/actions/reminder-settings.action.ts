"use server";

import { refresh } from "next/cache";
import { saveReminderSettings } from "@/features/reminders/services/reminder-settings.service";
import { reminderFormSchema } from "@/features/reminders/validations/reminder-settings.validation";
import {
  createAuthorizedFailedState,
  createInvalidState,
} from "@/lib/form-response";
import type { FormState } from "@/lib/form-state";
import { getTimeZone } from "@/lib/today";

export async function updateReminderSettings(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const result = reminderFormSchema.safeParse({
    ...Object.fromEntries(formData),
    eventTypes: formData.getAll("eventTypes"),
  });

  if (!result.success) {
    return createInvalidState(result.error);
  }

  try {
    await saveReminderSettings({
      ...result.data,
      timeZone: await getTimeZone(),
    });
  } catch (error) {
    return createAuthorizedFailedState(error);
  }

  refresh();
  return {
    status: "success",
    message: result.data.isEnabled
      ? "Reminders are on."
      : "Saved. Reminders are off.",
  };
}
