"use client";

import { useActionState } from "react";
import { FreshOnVisit } from "@/components/shared/fresh-on-visit.component";
import { FieldGroup } from "@/components/ui/field-group.component";
import { FormActions } from "@/components/ui/form-actions.component";
import { FormMessage } from "@/components/ui/form-message.component";
import { SelectField } from "@/components/ui/select-field.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { TextField } from "@/components/ui/text-field.component";
import { updatePreferences } from "@/features/preferences/actions/preferences.action";
import type { Preferences } from "@/features/preferences/types/preferences.type";
import { INITIAL_FORM_STATE } from "@/lib/form-state";
import { submitWithoutReset } from "@/lib/submit-without-reset";

type PreferencesFormProps = { preferences: Preferences };

export function PreferencesForm({ preferences }: PreferencesFormProps) {
  return (
    <FreshOnVisit savedVersion={JSON.stringify(preferences)}>
      <PreferencesFields preferences={preferences} />
    </FreshOnVisit>
  );
}

function PreferencesFields({ preferences }: PreferencesFormProps) {
  const [{ status, message, fieldErrors }, action] = useActionState(
    updatePreferences,
    INITIAL_FORM_STATE,
  );

  return (
    <form
      action={action}
      onSubmit={submitWithoutReset(action)}
      noValidate
      className="flex flex-col gap-5"
    >
      {message && (
        <FormMessage tone={status === "success" ? "success" : "error"}>
          {message}
        </FormMessage>
      )}
      <FieldGroup columns="@sm:grid-cols-2 @3xl:grid-cols-3">
        <SelectField
          label="Week starts on"
          name="weekStartsOn"
          defaultValue={preferences.weekStartsOn}
        >
          <option value="monday">Monday</option>
          <option value="sunday">Sunday</option>
        </SelectField>
        <TextField
          label="Usual grade or level (optional)"
          name="level"
          autoComplete="off"
          placeholder="Grade 8"
          defaultValue={preferences.level}
          errors={fieldErrors?.level}
        />
        <TextField
          label="Language for AI drafts (optional)"
          name="language"
          autoComplete="off"
          placeholder="English"
          defaultValue={preferences.language}
          errors={fieldErrors?.language}
        />
      </FieldGroup>
      <FormActions>
        <SubmitButton pendingLabel="Saving…">Save preferences</SubmitButton>
      </FormActions>
    </form>
  );
}
