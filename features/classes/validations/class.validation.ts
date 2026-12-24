import { z } from "zod";
import {
  createOptionalTextSchema,
  createRequiredTextSchema,
} from "@/lib/text-schema";

const MAX_DETAIL_LENGTH = 150;

export const classDetailsSchema = z.object({
  name: createRequiredTextSchema("Enter the class name."),
  section: createOptionalTextSchema(MAX_DETAIL_LENGTH),
  scheduleNotes: createOptionalTextSchema(MAX_DETAIL_LENGTH),
});

export const chosenSubjectSchema = z.object({
  subjectId: z.uuid("Choose a subject."),
});

export const chosenAcademicPeriodSchema = z.object({
  academicPeriodId: z.uuid("Choose an academic period."),
});

export type NewClass = z.infer<typeof classDetailsSchema> &
  z.infer<typeof chosenSubjectSchema> &
  z.infer<typeof chosenAcademicPeriodSchema>;
