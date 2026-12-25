import { PreferencesForm } from "@/features/preferences/components/preferences-form.component";
import { getPreferences } from "@/features/preferences/services/preferences.service";

export async function PreferencesSettings() {
  return <PreferencesForm preferences={await getPreferences()} />;
}
