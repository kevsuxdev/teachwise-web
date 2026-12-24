import { z } from "zod";
import { createDateSchema } from "@/lib/calendar-date-schema";
import { createRequiredTextSchema } from "@/lib/text-schema";

export const newDeadlineSchema = z.object({
  title: createRequiredTextSchema("Enter what is due."),
  dueOn: createDateSchema("Enter the due date."),
});

export type NewDeadline = z.infer<typeof newDeadlineSchema>;
