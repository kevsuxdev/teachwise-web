import type { z } from "zod";
import { lessonBodySchema } from "@/features/lesson-plans/validations/lesson-plan.validation";
import { createRequiredTextSchema } from "@/lib/text-schema";

export const lessonTemplateSchema = lessonBodySchema.extend({
  name: createRequiredTextSchema("Enter a name for the template."),
});

export type LessonTemplateInput = z.infer<typeof lessonTemplateSchema>;
