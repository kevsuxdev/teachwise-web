import { z } from "zod";
import { createDateSchema } from "@/lib/calendar-date-schema";
import {
  createOptionalTextSchema,
  createRequiredTextSchema,
} from "@/lib/text-schema";

const MAX_TOPIC_LENGTH = 150;
const MAX_BODY_LENGTH = 10_000;

export const lessonBodySchema = z.object({
  objectives: createOptionalTextSchema(MAX_BODY_LENGTH),
  content: createOptionalTextSchema(MAX_BODY_LENGTH),
  activities: createOptionalTextSchema(MAX_BODY_LENGTH),
});

export const lessonPlanSchema = lessonBodySchema.extend({
  title: createRequiredTextSchema("Enter the lesson title."),
  status: z.enum(["draft", "ready"]),
  classId: z.uuid("Choose a class."),
  topic: createOptionalTextSchema(MAX_TOPIC_LENGTH),
  taughtOn: z
    .literal("")
    .transform(() => null)
    .or(createDateSchema("Enter a complete date.")),
  isAiAssisted: z.stringbool().default(false),
});

export type LessonPlanInput = z.infer<typeof lessonPlanSchema>;
