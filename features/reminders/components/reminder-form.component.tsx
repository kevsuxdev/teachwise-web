"use client";

import { useActionState } from "react";
import { FreshOnVisit } from "@/components/shared/fresh-on-visit.component";
import { CheckboxField } from "@/components/ui/checkbox-field.component";
import { FieldGroup } from "@/components/ui/field-group.component";
import { FormActions } from "@/components/ui/form-actions.component";
import { FormMessage } from "@/components/ui/form-message.component";
import { SelectField } from "@/components/ui/select-field.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { updateReminderSettings } from "@/features/reminders/actions/reminder-settings.action";
import type { ReminderSettings } from "@/features/reminders/types/reminder-settings.type";
import { INITIAL_FORM_STATE } from "@/lib/form-state";
import { submitWithoutReset } from "@/lib/submit-without-reset";

const DAY_OPTIONS = [
  { value: 0, label: "On the day" },
  { value: 1, label: "1 day before" },
  { value: 2, label: "2 days before" },
  { value: 3, label: "3 days before" },
  { value: 7, label: "1 week before" },
];

const TYPE_OPTIONS = [
  { value: "assessment", label: "Assessments" },
  { value: "lesson", label: "Lessons" },
  { value: "deadline", label: "Deadlines" },
] as const;

type ReminderFormProps = { settings: ReminderSettings; email: string };

export function ReminderForm(props: ReminderFormProps) {
  return (
    <FreshOnVisit savedVersion={JSON.stringify(props.settings)}>
      <ReminderFields {...props} />
    </FreshOnVisit>
  );
}

function ReminderFields({ settings, email }: ReminderFormProps) {
  const [{ status, message, fieldErrors }, action] = useActionState(
    updateReminderSettings,
    INITIAL_FORM_STATE,
  );
  const typesError = fieldErrors?.eventTypes?.[0];

  return (
    <form
      action={action}
      onSubmit={submitWithoutReset(action)}
      noValidate
      className="flex flex-col gap-5"
    >
      {!settings.isAvailable && (
        <p className="text-sm text-pretty text-muted">
          Reminder emails aren’t switched on for this site yet. You can already
          save your choices, and the emails start once they are.
        </p>
      )}
      {message && (
        <FormMessage tone={status === "success" ? "success" : "error"}>
          {message}
        </FormMessage>
      )}
      <CheckboxField
        label={`Send reminders to ${email}`}
        name="isEnabled"
        defaultChecked={settings.isEnabled}
      />
      <FieldGroup>
        <SelectField
          label="When"
          name="daysBefore"
          defaultValue={settings.daysBefore}
          errors={fieldErrors?.daysBefore}
        >
          {DAY_OPTIONS.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </SelectField>
        <fieldset aria-describedby={typesError ? "types-error" : undefined}>
          <legend className="mb-1 text-sm font-medium">About</legend>
          <div className="flex flex-wrap gap-x-6">
            {TYPE_OPTIONS.map(({ value, label }) => (
              <CheckboxField
                key={value}
                label={label}
                name="eventTypes"
                value={value}
                defaultChecked={settings.eventTypes.includes(value)}
              />
            ))}
          </div>
          {typesError && (
            <p id="types-error" className="mt-1 text-sm text-danger">
              {typesError}
            </p>
          )}
        </fieldset>
      </FieldGroup>
      <FormActions>
        <SubmitButton pendingLabel="Saving…">Save reminders</SubmitButton>
      </FormActions>
    </form>
  );
}
