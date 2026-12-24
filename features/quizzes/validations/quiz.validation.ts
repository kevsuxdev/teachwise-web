import { z } from "zod";
import { createOptionalChoiceSchema } from "@/lib/optional-choice-schema";
import {
  createOptionalTextSchema,
  createRequiredTextSchema,
} from "@/lib/text-schema";

export const MAX_QUIZ_QUESTIONS = 100;

const MAX_INSTRUCTIONS_LENGTH = 5_000;
const MAX_TIME_LIMIT_MINUTES = 600;
const TIME_LIMIT_MESSAGE = `Enter whole minutes, up to ${MAX_TIME_LIMIT_MINUTES}.`;
const PICK_COUNT_MESSAGE = `Enter a number from 1 to ${MAX_QUIZ_QUESTIONS}.`;

export const quizSchema = z.object({
  title: createRequiredTextSchema("Enter the quiz title."),
  subjectId: createOptionalChoiceSchema(
    z.uuid("Choose a subject from the list."),
  ),
  timeLimitMinutes: z
    .string()
    .trim()
    .transform((minutes) => (minutes === "" ? null : Number(minutes)))
    .pipe(
      z
        .int(TIME_LIMIT_MESSAGE)
        .min(1, TIME_LIMIT_MESSAGE)
        .max(MAX_TIME_LIMIT_MINUTES, TIME_LIMIT_MESSAGE)
        .nullable(),
    ),
  instructions: createOptionalTextSchema(MAX_INSTRUCTIONS_LENGTH),
});

export type QuizInput = z.infer<typeof quizSchema>;

export const pickCountSchema = z.object({
  count: z.coerce
    .number(PICK_COUNT_MESSAGE)
    .int(PICK_COUNT_MESSAGE)
    .min(1, PICK_COUNT_MESSAGE)
    .max(MAX_QUIZ_QUESTIONS, PICK_COUNT_MESSAGE),
});

export const questionIdsSchema = z.array(z.uuid()).max(MAX_QUIZ_QUESTIONS);
