import { z } from "zod";

const PASSING_GRADE_MESSAGE = "Enter a grade from 1 to 100.";
const LIMIT_MESSAGE =
  "Enter a whole number from 1 to 100, or leave this empty.";
const GRADE_PATTERN = /^\d{1,3}(\.\d{1,2})?$/;

const limitSchema = z
  .string()
  .trim()
  .transform((value) => (value === "" ? null : Number(value)))
  .pipe(
    z
      .int(LIMIT_MESSAGE)
      .min(1, LIMIT_MESSAGE)
      .max(100, LIMIT_MESSAGE)
      .nullable(),
  );

export const reportRulesSchema = z.object({
  passingGrade: z
    .string()
    .trim()
    .regex(GRADE_PATTERN, PASSING_GRADE_MESSAGE)
    .transform(Number)
    .pipe(
      z.number().min(1, PASSING_GRADE_MESSAGE).max(100, PASSING_GRADE_MESSAGE),
    ),
  missingLimit: limitSchema,
  dropLimit: limitSchema,
});
