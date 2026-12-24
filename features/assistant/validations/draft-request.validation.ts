import { z } from "zod";
import { createOptionalTextSchema } from "@/lib/text-schema";

const MAX_SHORT_LENGTH = 100;
const MAX_TOPIC_LENGTH = 150;
const MAX_TEXT_LENGTH = 5_000;
const MAX_QUESTIONS = 20;
const QUESTION_COUNT_MESSAGE = `Enter a number from 1 to ${MAX_QUESTIONS}.`;

const sharedFields = {
  level: createOptionalTextSchema(MAX_SHORT_LENGTH),
  language: createOptionalTextSchema(MAX_SHORT_LENGTH),
};

const topicFields = {
  topic: createOptionalTextSchema(MAX_TOPIC_LENGTH).min(1, "Enter a topic."),
  details: createOptionalTextSchema(MAX_TEXT_LENGTH),
  ...sharedFields,
};

export const draftRequestSchema = z.discriminatedUnion("task", [
  z.object({
    task: z.literal("lesson"),
    classId: z.uuid("Choose a class."),
    ...topicFields,
  }),
  z.object({
    task: z.literal("questions"),
    ...topicFields,
    questionType: z.enum([
      "multiple-choice",
      "true-false",
      "short-answer",
      "mixed",
    ]),
    questionCount: z.coerce
      .number(QUESTION_COUNT_MESSAGE)
      .int(QUESTION_COUNT_MESSAGE)
      .min(1, QUESTION_COUNT_MESSAGE)
      .max(MAX_QUESTIONS, QUESTION_COUNT_MESSAGE),
  }),
  z.object({ task: z.literal("activity"), ...topicFields }),
  z.object({ task: z.literal("rubric"), ...topicFields }),
  z.object({ task: z.literal("instructions"), ...topicFields }),
  z.object({
    task: z.literal("rewrite"),
    text: createOptionalTextSchema(MAX_TEXT_LENGTH).min(
      1,
      "Paste the text to rewrite.",
    ),
    goal: z.enum(["simpler", "clearer", "friendlier", "formal"]),
    ...sharedFields,
  }),
]);

export type DraftRequest = z.infer<typeof draftRequestSchema>;
