"use client";

import { useActionState } from "react";
import { FieldGroup } from "@/components/ui/field-group.component";
import { FormActions } from "@/components/ui/form-actions.component";
import { FormMessage } from "@/components/ui/form-message.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { TextField } from "@/components/ui/text-field.component";
import { updateProfile } from "@/features/account/actions/account.action";
import { PhoneFields } from "@/features/auth/components/phone-fields.component";
import type { User } from "@/features/account/types/user.type";
import { INITIAL_FORM_STATE } from "@/lib/form-state";

export function ProfileForm({ user }: { user: User }) {
  const [state, action] = useActionState(updateProfile, INITIAL_FORM_STATE);

  return (
    <form action={action} noValidate className="flex flex-col gap-5">
      {state.message && (
        <FormMessage tone={state.status === "success" ? "success" : "error"}>
          {state.message}
        </FormMessage>
      )}
      <FieldGroup>
        <TextField
          label="First name"
          name="firstName"
          autoComplete="given-name"
          defaultValue={state.values?.firstName ?? user.firstName}
          errors={state.fieldErrors?.firstName}
        />
        <TextField
          label="Last name"
          name="lastName"
          autoComplete="family-name"
          defaultValue={state.values?.lastName ?? user.lastName}
          errors={state.fieldErrors?.lastName}
        />
      </FieldGroup>
      <FieldGroup>
        <PhoneFields
          label="Phone number (optional)"
          phonePrefix={state.values?.phonePrefix ?? user.phonePrefix}
          phoneNumber={state.values?.phoneNumber ?? user.phoneNumber}
          errors={state.fieldErrors}
        />
        <TextField
          label="Job title (optional)"
          name="jobTitle"
          autoComplete="organization-title"
          defaultValue={state.values?.jobTitle ?? user.jobTitle ?? ""}
          errors={state.fieldErrors?.jobTitle}
        />
      </FieldGroup>
      <TextField
        label="School or institution (optional)"
        name="institution"
        autoComplete="organization"
        defaultValue={state.values?.institution ?? user.institution ?? ""}
        errors={state.fieldErrors?.institution}
      />
      <FormActions>
        <SubmitButton pendingLabel="Saving…">Save profile</SubmitButton>
      </FormActions>
    </form>
  );
}
