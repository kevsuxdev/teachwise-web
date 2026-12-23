import { z } from "zod";

const MIN_PASSWORD_LENGTH = 10;
const MAX_PASSWORD_LENGTH = 128;
const MAX_NAME_LENGTH = 100;

export const PASSWORD_HINT = `Use at least ${MIN_PASSWORD_LENGTH} characters.`;

export const emailSchema = z
  .string()
  .trim()
  .pipe(z.email("Enter a valid email address, like name@school.edu.ph."));

export const currentPasswordSchema = z.string().min(1, "Enter your password.");

export const newPasswordSchema = z
  .string()
  .min(MIN_PASSWORD_LENGTH, PASSWORD_HINT)
  .max(
    MAX_PASSWORD_LENGTH,
    `Use ${MAX_PASSWORD_LENGTH} characters or fewer.`,
  );

export const createNameSchema = (label: string) =>
  z
    .string()
    .trim()
    .min(1, `Enter your ${label}.`)
    .max(MAX_NAME_LENGTH, `Use ${MAX_NAME_LENGTH} characters or fewer.`);

export const signInSchema = z.object({
  email: emailSchema,
  password: currentPasswordSchema,
});

export const registrationSchema = z.object({
  firstName: createNameSchema("first name"),
  lastName: createNameSchema("last name"),
  email: emailSchema,
  password: newPasswordSchema,
});

export const emailRequestSchema = z.object({ email: emailSchema });

export const verifyEmailSchema = z.object({ token: z.string().min(1) });

export const resetPasswordSchema = z.object({
  token: z.string().min(1),
  password: newPasswordSchema,
});

export type SignInInput = z.infer<typeof signInSchema>;
export type RegistrationInput = z.infer<typeof registrationSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
