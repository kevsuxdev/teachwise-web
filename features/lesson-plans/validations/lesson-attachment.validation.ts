import { z } from "zod";
import { ATTACHMENT_EXTENSIONS } from "@/features/lesson-plans/types/lesson-attachment.type";

const MAX_NAME_LENGTH = 200;
const MAX_FILE_BYTES = 20 * 1024 * 1024;

export const newAttachmentSchema = z.object({
  name: z
    .string()
    .min(1, "Choose a file.")
    .max(MAX_NAME_LENGTH, "This file name is too long. Rename the file first.")
    .refine(
      (name) =>
        ATTACHMENT_EXTENSIONS.some((extension) =>
          name.toLowerCase().endsWith(extension),
        ),
      "This file type can’t be attached. Use PDF, Word, PowerPoint, Excel, text or an image.",
    ),
  sizeBytes: z
    .int()
    .min(1, "This file is empty.")
    .max(MAX_FILE_BYTES, "This file is too large. Use a file up to 20 MB."),
});

export type NewAttachmentInput = z.infer<typeof newAttachmentSchema>;
