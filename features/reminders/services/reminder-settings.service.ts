import "server-only";
import { z } from "zod";
import type {
  ReminderInput,
  ReminderSettings,
} from "@/features/reminders/types/reminder-settings.type";
import { eventTypesSchema } from "@/features/reminders/validations/reminder-settings.validation";
import { getAuthorized, sendAuthorized } from "@/lib/authorized-request";

const SETTINGS_PATH = "/users/me/reminder-settings";

const reminderSettingsSchema: z.ZodType<ReminderSettings> = z.object({
  isEnabled: z.boolean(),
  daysBefore: z.number(),
  eventTypes: eventTypesSchema,
  timeZone: z.string(),
  isAvailable: z.boolean(),
});

export async function getReminderSettings(): Promise<ReminderSettings> {
  return getAuthorized(SETTINGS_PATH, reminderSettingsSchema);
}

export async function saveReminderSettings(
  settings: ReminderInput,
): Promise<void> {
  await sendAuthorized("put", SETTINGS_PATH, settings);
}
