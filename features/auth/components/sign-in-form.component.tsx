"use client";

import { useActionState } from "react";
import { FormMessage } from "@/components/ui/form-message.component";
import { PasswordField } from "@/components/ui/password-field.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { TextField } from "@/components/ui/text-field.component";
import { TextLink } from "@/components/ui/text-link.component";
import { signIn } from "@/features/auth/actions/auth.action";
import { INITIAL_FORM_STATE, type FormState } from "@/lib/form-state";

export function SignInForm() {
  const [state, action] = useActionState(
    async (previous: FormState, formData: FormData) => {
      const next = await signIn(previous, formData);

      if (next.status === "success") {
        window.location.replace("/dashboard");
      }

      return next;
    },
    INITIAL_FORM_STATE,
  );

  return (
    <form action={action} noValidate className="flex flex-col gap-5">
      {state.message && <FormMessage tone="error">{state.message}</FormMessage>}
      <TextField
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        defaultValue={state.values?.email}
        errors={state.fieldErrors?.email}
      />
      <PasswordField
        label="Password"
        name="password"
        autoComplete="current-password"
        errors={state.fieldErrors?.password}
      />
      <TextLink href="/forgot-password" className="-mt-2 self-end text-sm">
        Forgot your password?
      </TextLink>
      <SubmitButton pendingLabel="Signing in…">Sign in</SubmitButton>
    </form>
  );
}
