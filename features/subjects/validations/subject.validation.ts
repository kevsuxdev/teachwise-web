import { z } from "zod";
import {
  createOptionalTextSchema,
  createRequiredTextSchema,
} from "@/lib/text-schema";

const MAX_CODE_LENGTH = 20;

export const newSubjectSchema = z.object({
  subjectName: createRequiredTextSchema("Enter the subject name."),
  subjectCode: createOptionalTextSchema(MAX_CODE_LENGTH),
});
