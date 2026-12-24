import { z } from "zod";

export const eventTypesSchema = z
  .array(z.enum(["assessment", "lesson", "deadline"]))
  .min(1, "Choose at least one.");

export const reminderFormSchema = z.object({
  isEnabled: z
    .literal("on")
    .optional()
    .transform((value) => value === "on"),
  daysBefore: z.coerce.number().int().min(0).max(7),
  eventTypes: eventTypesSchema,
});
