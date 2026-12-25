import { z } from "zod";
import {
  createNameSchema,
  currentPasswordSchema,
  newPasswordSchema,
} from "@/features/auth/validations/auth.validation";
import {
  optionalPhoneNumberSchema,
  phonePrefixSchema,
} from "@/features/auth/validations/phone.validation";

const MAX_DETAIL_LENGTH = 150;

const detailSchema = z
  .string()
  .trim()
  .max(MAX_DETAIL_LENGTH, `Use ${MAX_DETAIL_LENGTH} characters or fewer.`);

export const profileSchema = z
  .object({
    firstName: createNameSchema("first name"),
    lastName: createNameSchema("last name"),
    phonePrefix: phonePrefixSchema,
    phoneNumber: optionalPhoneNumberSchema,
    jobTitle: detailSchema,
    institution: detailSchema,
  })
  .transform((profile) =>
    profile.phoneNumber ? profile : { ...profile, phonePrefix: "" },
  );

export const changePasswordSchema = z.object({
  currentPassword: currentPasswordSchema,
  newPassword: newPasswordSchema,
});

export const deleteAccountSchema = changePasswordSchema.pick({
  currentPassword: true,
});

export type ProfileInput = z.infer<typeof profileSchema>;
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;
export type DeleteAccountInput = z.infer<typeof deleteAccountSchema>;
