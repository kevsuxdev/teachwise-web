import { z } from "zod";
import { createRequiredTextSchema } from "@/lib/text-schema";

export const newStudentSchema = z.object({
  firstName: createRequiredTextSchema("Enter the first name."),
  lastName: createRequiredTextSchema("Enter the last name."),
});

export type NewStudent = z.infer<typeof newStudentSchema>;
