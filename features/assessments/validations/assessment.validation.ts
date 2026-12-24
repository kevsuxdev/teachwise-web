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

export const newAssessmentSchema = z.object({
  title: createRequiredTextSchema("Enter the assessment title."),
  classId: z.uuid("Choose a class."),
  heldOn: createDateSchema("Enter the date."),
  maxScore: createScoreSchema(HIGHEST_MAX_SCORE, MAX_SCORE_MESSAGE).refine(
    (score) => score > 0,
    MAX_SCORE_MESSAGE,
  ),
});

export type NewAssessment = z.infer<typeof newAssessmentSchema>;
