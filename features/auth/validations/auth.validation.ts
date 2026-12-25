import { z } from "zod";
import {
  phoneNumberSchema,
  phonePrefixSchema,
} from "@/features/auth/validations/phone.validation";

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
  .max(MAX_PASSWORD_LENGTH, `Use ${MAX_PASSWORD_LENGTH} characters or fewer.`);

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

const confirmedPasswordFields = {
  password: newPasswordSchema,
  confirmPassword: z.string().min(1, "Enter the password again."),
};

const confirmedPasswordSchema = z.object(confirmedPasswordFields);

type ConfirmedPassword = z.infer<typeof confirmedPasswordSchema>;

const isPasswordConfirmed = ({
  password,
  confirmPassword,
}: ConfirmedPassword) => password === confirmPassword;

const PASSWORD_MISMATCH = {
  error: "The passwords don’t match.",
  path: ["confirmPassword"],
  when: ({ value }: { value: unknown }) =>
    confirmedPasswordSchema.safeParse(value).success,
};

export const registrationSchema = z
  .object({
    firstName: createNameSchema("first name"),
    lastName: createNameSchema("last name"),
    email: emailSchema,
    phonePrefix: phonePrefixSchema,
    phoneNumber: phoneNumberSchema,
    ...confirmedPasswordFields,
  })
  .refine(isPasswordConfirmed, PASSWORD_MISMATCH);

export const emailRequestSchema = z.object({ email: emailSchema });

export const verifyEmailSchema = z.object({ token: z.string().min(1) });

export const resetPasswordSchema = z
  .object({ token: z.string().min(1), ...confirmedPasswordFields })
  .refine(isPasswordConfirmed, PASSWORD_MISMATCH);

export type SignInInput = z.infer<typeof signInSchema>;
export type RegistrationInput = z.infer<typeof registrationSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
