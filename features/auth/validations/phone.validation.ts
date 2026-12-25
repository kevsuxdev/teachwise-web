import { z } from "zod";
import { getPhoneDigits } from "@/features/auth/services/phone-number.service";

const createPhoneNumberSchema = (pattern: RegExp) =>
  z
    .string()
    .transform(getPhoneDigits)
    .pipe(
      z
        .string()
        .regex(pattern, "Enter an 11-digit mobile number, like 0923-456-3882."),
    );

export const phoneNumberSchema = createPhoneNumberSchema(/^09\d{9}$/);

export const optionalPhoneNumberSchema =
  createPhoneNumberSchema(/^(09\d{9})?$/);
