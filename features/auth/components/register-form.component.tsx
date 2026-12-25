"use client";

import { useActionState } from "react";
import { MailIcon } from "@/components/icons/mail.icon";
import { FieldGroup } from "@/components/ui/field-group.component";
import { FormMessage } from "@/components/ui/form-message.component";
import { PasswordField } from "@/components/ui/password-field.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { TextField } from "@/components/ui/text-field.component";
import { TextLink } from "@/components/ui/text-link.component";
import { register } from "@/features/auth/actions/auth.action";
import { AuthPage } from "@/features/auth/components/auth-page.component";
import { AuthResult } from "@/features/auth/components/auth-result.component";
import { PhoneField } from "@/features/auth/components/phone-field.component";
import { PASSWORD_HINT } from "@/features/auth/validations/auth.validation";
import { INITIAL_FORM_STATE } from "@/lib/form-state";

export function RegisterForm() {
  const [state, action] = useActionState(register, INITIAL_FORM_STATE);

  if (state.status === "success") {
    return (
      <AuthResult
        icon={<MailIcon />}
        title="Check your email"
        description={
          <>
            Open the link we sent to{" "}
            <strong className="font-medium text-foreground">
              {state.values?.email}
            </strong>{" "}
            to finish signing up. It expires in 24 hours.
          </>
        }
        footer={
          <>
            <p>
              No email after a few minutes? Check your spam folder or{" "}
              <TextLink href="/verify-email">request a new link</TextLink>.
            </p>
            <p>
              Already verified? <TextLink href="/login">Sign in</TextLink>
            </p>
          </>
        }
      />
    );
  }

  return (
    <AuthPage
      title="Create your account"
      description="Your first 15 days are free, and you don’t need a card. After that, you choose a monthly or annual plan."
      footer={
        <p>
          Already have an account? <TextLink href="/login">Sign in</TextLink>
        </p>
      }
    >
      <form action={action} noValidate className="flex flex-col gap-5">
        {state.message && (
          <FormMessage tone="error">{state.message}</FormMessage>
        )}
        <FieldGroup>
          <TextField
            label="First name"
            name="firstName"
            autoComplete="given-name"
            defaultValue={state.values?.firstName}
            errors={state.fieldErrors?.firstName}
          />
          <TextField
            label="Last name"
            name="lastName"
            autoComplete="family-name"
            defaultValue={state.values?.lastName}
            errors={state.fieldErrors?.lastName}
          />
        </FieldGroup>
        <TextField
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          defaultValue={state.values?.email}
          errors={state.fieldErrors?.email}
        />
        <PhoneField
          label="Phone number"
          defaultValue={state.values?.phoneNumber}
          errors={state.fieldErrors?.phoneNumber}
        />
        <FieldGroup>
          <PasswordField
            label="Password"
            name="password"
            autoComplete="new-password"
            hint={PASSWORD_HINT}
            errors={state.fieldErrors?.password}
          />
          <PasswordField
            label="Confirm password"
            name="confirmPassword"
            autoComplete="new-password"
            errors={state.fieldErrors?.confirmPassword}
          />
        </FieldGroup>
        <SubmitButton pendingLabel="Creating account…">
          Create account
        </SubmitButton>
        <p className="text-sm text-muted">
          By creating an account, you agree to our{" "}
          <TextLink href="/terms">terms</TextLink>. The{" "}
          <TextLink href="/privacy">privacy notice</TextLink> explains what we
          keep.
        </p>
      </form>
    </AuthPage>
  );
}
