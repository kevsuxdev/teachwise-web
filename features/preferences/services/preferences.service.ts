import "server-only";
import type { Preferences } from "@/features/preferences/types/preferences.type";
import { preferencesSchema } from "@/features/preferences/validations/preferences.validation";
import { getAuthorized, sendAuthorized } from "@/lib/authorized-request";

const PREFERENCES_PATH = "/users/me/preferences";

export async function getPreferences(): Promise<Preferences> {
  return getAuthorized(PREFERENCES_PATH, preferencesSchema);
}

export async function savePreferences(preferences: Preferences): Promise<void> {
  await sendAuthorized("put", PREFERENCES_PATH, preferences);
}
