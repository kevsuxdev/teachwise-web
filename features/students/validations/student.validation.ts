import { z } from "zod";
import {
  createOptionalTextSchema,
  createRequiredTextSchema,
} from "@/lib/text-schema";

const MAX_STUDENT_NUMBER_LENGTH = 50;
export const MAX_IMPORTED_STUDENTS = 500;

export const studentSchema = z.object({
  firstName: createRequiredTextSchema("Enter the first name."),
  lastName: createRequiredTextSchema("Enter the last name."),
  studentNumber: createOptionalTextSchema(MAX_STUDENT_NUMBER_LENGTH),
});

export const importedStudentsSchema = z
  .array(studentSchema)
  .min(1)
  .max(MAX_IMPORTED_STUDENTS);

export type StudentInput = z.infer<typeof studentSchema>;
