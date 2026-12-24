import { z } from "zod";
import { createRequiredTextSchema } from "@/lib/text-schema";

const EARLIEST_DATE = "2000-01-01";
const LATEST_DATE = "2100-12-31";

function createDateSchema(message: string) {
  return z.iso
    .date(message)
    .refine(
      (date) => date >= EARLIEST_DATE && date <= LATEST_DATE,
      "Use a year between 2000 and 2100.",
    );
}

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
