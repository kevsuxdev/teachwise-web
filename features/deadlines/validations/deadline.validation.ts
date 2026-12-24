import { z } from "zod";
import { createDateSchema } from "@/lib/calendar-date-schema";
import { createOptionalChoiceSchema } from "@/lib/optional-choice-schema";
import { createRequiredTextSchema } from "@/lib/text-schema";

export const deadlineSchema = z.object({
  title: createRequiredTextSchema("Enter what is due."),
  dueOn: createDateSchema("Enter the due date."),
  classId: createOptionalChoiceSchema(z.uuid("Choose a class from the list.")),
});

export type DeadlineInput = z.infer<typeof deadlineSchema>;
