"use server";

import {
  confirmEmailVerification,
  confirmPasswordReset,
  createRegistration,
  createSession,
  deleteCurrentSession,
  requestEmailVerification,
  requestPasswordReset,
} from "@/features/auth/services/auth.service";
import {
  emailRequestSchema,
  registrationSchema,
  resetPasswordSchema,
  signInSchema,
  verifyEmailSchema,
} from "@/features/auth/validations/auth.validation";
import { isApiError } from "@/lib/api";
import {
  createFailedState,
  createInvalidState,
  getFormValues,
} from "@/lib/form-response";
import type { FormState } from "@/lib/form-state";
import { clearSession, saveSession } from "@/lib/session";

const INVALID_LINK_MESSAGE =
  "This link has expired or was already used. Request a new one.";

export async function signIn(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const values = getFormValues(formData, ["email"]);
  const result = signInSchema.safeParse(Object.fromEntries(formData));

  if (!result.success) {
    return createInvalidState(result.error, values);
  }

  try {
    await saveSession(await createSession(result.data));
  } catch (error) {
    return createFailedState(
      error,
      {
        401: "Email or password is incorrect.",
        403: "Verify your email address before signing in. Check your inbox for the link.",
      },
      values,
    );
  }

  return { status: "success" };
}

export async function signOut(): Promise<FormState> {
  try {
    await deleteCurrentSession();
  } catch (error) {
    if (!isApiError(error)) {
      throw error;
    }
  }

  await clearSession();
  return { status: "success" };
}

export async function register(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const values = getFormValues(formData, [
    "firstName",
    "lastName",
    "email",
    "phonePrefix",
    "phoneNumber",
  ]);
  const result = registrationSchema.safeParse(Object.fromEntries(formData));

  if (!result.success) {
    return createInvalidState(result.error, values);
  }

  try {
    await createRegistration(result.data);
  } catch (error) {
    return createFailedState(
      error,
      { 409: "An account with this email already exists. Sign in instead." },
      values,
    );
  }

  return { status: "success", values: { email: result.data.email } };
}

export async function sendVerificationEmail(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const values = getFormValues(formData, ["email"]);
  const result = emailRequestSchema.safeParse(Object.fromEntries(formData));

  if (!result.success) {
    return createInvalidState(result.error, values);
  }

  try {
    await requestEmailVerification(result.data.email);
  } catch (error) {
    return createFailedState(error, {}, values);
  }

  return { status: "success", values };
}

export async function verifyEmail(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const result = verifyEmailSchema.safeParse(Object.fromEntries(formData));

  if (!result.success) {
    return { status: "error", message: INVALID_LINK_MESSAGE };
  }

  try {
    await confirmEmailVerification(result.data.token);
  } catch (error) {
    return createFailedState(error, { 400: INVALID_LINK_MESSAGE });
  }

  return { status: "success" };
}

export async function sendPasswordReset(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const values = getFormValues(formData, ["email"]);
  const result = emailRequestSchema.safeParse(Object.fromEntries(formData));

  if (!result.success) {
    return createInvalidState(result.error, values);
  }

  try {
    await requestPasswordReset(result.data.email);
  } catch (error) {
    return createFailedState(error, {}, values);
  }

  return { status: "success", values };
}

export async function resetPassword(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const result = resetPasswordSchema.safeParse(Object.fromEntries(formData));

  if (!result.success) {
    return createInvalidState(result.error);
  }

  try {
    await confirmPasswordReset(result.data);
  } catch (error) {
    return createFailedState(error, { 400: INVALID_LINK_MESSAGE });
  }

  return { status: "success" };
}
