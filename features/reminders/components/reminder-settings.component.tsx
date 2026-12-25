import { getCurrentUser } from "@/features/account/services/account.service";
import { ReminderForm } from "@/features/reminders/components/reminder-form.component";
import { getReminderSettings } from "@/features/reminders/services/reminder-settings.service";

export async function ReminderSettings() {
  const [settings, { email }] = await Promise.all([
    getReminderSettings(),
    getCurrentUser(),
  ]);

  return <ReminderForm settings={settings} email={email} />;
}
