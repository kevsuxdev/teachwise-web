import { z } from "zod";
import { createDateSchema } from "@/lib/calendar-date-schema";
import { createRequiredTextSchema } from "@/lib/text-schema";

export const newAcademicPeriodSchema = z
  .object({
    periodName: createRequiredTextSchema("Enter the academic period name."),
    periodStartsOn: createDateSchema("Enter the start date."),
    periodEndsOn: createDateSchema("Enter the end date."),
  })
  .refine(({ periodStartsOn, periodEndsOn }) => periodStartsOn < periodEndsOn, {
    path: ["periodEndsOn"],
    message: "The end date must be after the start date.",
  });
