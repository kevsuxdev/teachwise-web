import { z } from "zod";
import { createDateSchema } from "@/lib/calendar-date-schema";
import { createRequiredTextSchema } from "@/lib/text-schema";

const HIGHEST_MAX_SCORE = 1_000;
const SCORE_PATTERN = /^\d{1,4}(\.\d{1,2})?$/;

export function createScoreSchema(maxScore: number, message: string) {
  return z
    .string()
    .trim()
    .regex(SCORE_PATTERN, message)
    .transform(Number)
    .refine((score) => score <= maxScore, message);
}

const MAX_SCORE_MESSAGE = `Enter a number above 0, up to ${HIGHEST_MAX_SCORE}.`;

export const assessmentDetailsSchema = z.object({
  title: createRequiredTextSchema("Enter the assessment title."),
  heldOn: createDateSchema("Enter the date."),
  maxScore: createScoreSchema(HIGHEST_MAX_SCORE, MAX_SCORE_MESSAGE).refine(
    (score) => score > 0,
    MAX_SCORE_MESSAGE,
  ),
  categoryId: z
    .uuid("Choose a category from the list.")
    .or(z.literal(""))
    .default("")
    .transform((id) => id || null),
});

export type AssessmentInput = z.infer<typeof assessmentDetailsSchema>;

export const newAssessmentSchema = assessmentDetailsSchema.extend({
  classId: z.uuid("Choose a class."),
});

export type NewAssessment = z.infer<typeof newAssessmentSchema>;
