import "server-only";
import { z } from "zod";
import type {
  RegistrationInput,
  ResetPasswordInput,
  SignInInput,
} from "@/features/auth/validations/auth.validation";
import { api } from "@/lib/api";
import { getAuthorizationHeaders, type Session } from "@/lib/session";

// The API waits for the email server before it responds.
const EMAIL_REQUEST = { timeout: 20_000 };

const sessionSchema = z.object({
  token: z.string().min(1),
  expiresAt: z.coerce.date(),
});

export async function createRegistration({
  firstName,
  lastName,
  email,
  phonePrefix,
  phoneNumber,
  password,
}: RegistrationInput): Promise<void> {
  await api.post(
    "/auth/registrations",
    { firstName, lastName, email, phonePrefix, phoneNumber, password },
    EMAIL_REQUEST,
  );
}

export async function createSession(
  credentials: SignInInput,
): Promise<Session> {
  const { data } = await api.post<unknown>("/auth/sessions", credentials);
  return sessionSchema.parse(data);
}

export async function deleteCurrentSession(): Promise<void> {
  await api.delete("/auth/sessions/current", {
    headers: await getAuthorizationHeaders(),
  });
}

export async function requestEmailVerification(email: string): Promise<void> {
  await api.post("/auth/email-verifications", { email }, EMAIL_REQUEST);
}

export async function confirmEmailVerification(token: string): Promise<void> {
  await api.post("/auth/email-verifications/confirmation", { token });
}

export async function requestPasswordReset(email: string): Promise<void> {
  await api.post("/auth/password-resets", { email }, EMAIL_REQUEST);
}

export async function confirmPasswordReset({
  token,
  password,
}: ResetPasswordInput): Promise<void> {
  await api.post("/auth/password-resets/confirmation", { token, password });
}
