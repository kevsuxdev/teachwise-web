import { z } from "zod";

export const DEFAULT_PHONE_PREFIX = "+63";

const PREFIX_PATTERN = /^\+[1-9]\d{0,2}$/;

export const phonePrefixSchema = z
  .string()
  .transform((prefix) => prefix.replace(/\s/g, "").replace(/^(?=\d)/, "+"))
  .pipe(z.string().regex(PREFIX_PATTERN, "Use a code like +63."));

const createPhoneNumberSchema = (pattern: RegExp) =>
  z
    .string()
    .transform((number) => number.replace(/[\s().-]/g, "").replace(/^0/, ""))
    .pipe(
      z
        .string()
        .regex(
          pattern,
          "Enter the number without the prefix, like 917 123 4567.",
        ),
    );

export const phoneNumberSchema = createPhoneNumberSchema(/^\d{4,14}$/);

export const optionalPhoneNumberSchema =
  createPhoneNumberSchema(/^(\d{4,14})?$/);
