import { z } from "zod";
import { createScoreSchema } from "@/features/assessments/validations/assessment.validation";
import { createOptionalChoiceSchema } from "@/lib/optional-choice-schema";
import { createOptionalTextSchema } from "@/lib/text-schema";

export const MIN_CHOICES = 2;
export const MAX_CHOICES = 6;

const MAX_PROMPT_LENGTH = 5_000;
const MAX_ANSWER_LENGTH = 2_000;
const MAX_CHOICE_LENGTH = 500;
const MAX_TOPIC_LENGTH = 100;
const MAX_POINTS = 100;
const POINTS_MESSAGE = `Enter a number above 0, up to ${MAX_POINTS}.`;

const questionDetailsSchema = z.object({
  prompt: createOptionalTextSchema(MAX_PROMPT_LENGTH).min(
    1,
    "Write the question.",
  ),
  points: createScoreSchema(MAX_POINTS, POINTS_MESSAGE).refine(
    (points) => points > 0,
    POINTS_MESSAGE,
  ),
  subjectId: createOptionalChoiceSchema(
    z.uuid("Choose a subject from the list."),
  ),
  difficulty: createOptionalChoiceSchema(
    z.enum(["easy", "medium", "hard"], "Choose a difficulty from the list."),
  ),
  topic: createOptionalTextSchema(MAX_TOPIC_LENGTH),
  explanation: createOptionalTextSchema(MAX_ANSWER_LENGTH),
});

const questionSchema = z.discriminatedUnion("type", [
  questionDetailsSchema.extend({
    type: z.literal("multiple-choice"),
    choices: z
      .array(createOptionalTextSchema(MAX_CHOICE_LENGTH))
      .transform((choices) => choices.filter(Boolean))
      .refine(
        ({ length }) => length >= MIN_CHOICES && length <= MAX_CHOICES,
        `Write ${MIN_CHOICES} to ${MAX_CHOICES} choices.`,
      )
      .refine(
        (choices) => new Set(choices).size === choices.length,
        "Each choice must be different.",
      ),
    answer: z.string().min(1, "Mark the correct choice."),
  }),
  questionDetailsSchema.extend({
    type: z.literal("true-false"),
    answer: z.enum(["true", "false"], "Choose true or false."),
  }),
  questionDetailsSchema.extend({
    type: z.enum(["short-answer", "essay"]),
    answer: createOptionalTextSchema(MAX_ANSWER_LENGTH),
  }),
]);

export type QuestionInput = z.infer<typeof questionSchema>;

export function parseQuestionForm(formData: FormData) {
  const fields = Object.fromEntries(formData);

  if (fields.type !== "multiple-choice") {
    return questionSchema.safeParse(fields);
  }

  const choices = formData
    .getAll("choice")
    .map((choice) => String(choice).trim());
  const answer = choices[Number(fields.correctChoice)] ?? "";

  return questionSchema.safeParse({ ...fields, choices, answer });
}
