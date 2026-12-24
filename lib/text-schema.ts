import { z } from "zod";

export const MAX_NAME_LENGTH = 100;

export function createOptionalTextSchema(maxLength: number) {
  return z
    .string()
    .trim()
    .max(maxLength, `Use ${maxLength} characters or fewer.`);
}

export function createRequiredTextSchema(message: string) {
  return createOptionalTextSchema(MAX_NAME_LENGTH).min(1, message);
}
