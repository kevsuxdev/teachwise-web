import { z } from "zod";
import {
  FILE_EXTENSIONS,
  FOLDER_COLORS,
} from "@/features/resources/types/resource.type";
import type { FormState } from "@/lib/form-state";
import { createRequiredTextSchema } from "@/lib/text-schema";

const MAX_NAME_LENGTH = 200;
const MAX_FILE_BYTES = 20 * 1024 * 1024;
const MAX_TAG_LENGTH = 30;
const MAX_TAG_COUNT = 10;
const FOLDER_MESSAGE = "Choose a folder from the list.";

const detailsFields = {
  folderId: z
    .uuid(FOLDER_MESSAGE)
    .or(z.literal(""))
    .default("")
    .transform((id) => id || null),
  tags: z
    .string()
    .default("")
    .transform((text) =>
      text
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
    )
    .pipe(
      z
        .array(
          z
            .string()
            .max(
              MAX_TAG_LENGTH,
              `Use ${MAX_TAG_LENGTH} characters or fewer for each tag.`,
            ),
        )
        .max(MAX_TAG_COUNT, `Use up to ${MAX_TAG_COUNT} tags.`),
    ),
};

const newFileSchema = z.object({
  name: z
    .string()
    .min(1, "Choose a file.")
    .max(MAX_NAME_LENGTH, "This file name is too long. Rename the file first.")
    .refine(
      (name) =>
        FILE_EXTENSIONS.some((extension) =>
          name.toLowerCase().endsWith(extension),
        ),
      "This file type can’t be added. Use PDF, Word, PowerPoint, Excel, text or an image.",
    ),
  sizeBytes: z
    .int()
    .min(1, "This file is empty.")
    .max(MAX_FILE_BYTES, "This file is too large. Use a file up to 20 MB."),
  ...detailsFields,
});

export type NewFile = z.input<typeof newFileSchema>;
export type NewFileInput = z.output<typeof newFileSchema>;

export function parseNewFile(file: NewFile): {
  data?: NewFileInput;
  fieldErrors?: FormState["fieldErrors"];
} {
  const { data, error } = newFileSchema.safeParse(file);

  if (!error) {
    return { data };
  }

  const { name, sizeBytes, ...others } = z.flattenError(error).fieldErrors;
  return { fieldErrors: { ...others, file: name ?? sizeBytes } };
}

export const resourceDetailsSchema = z.object({
  fileName: z
    .string()
    .trim()
    .min(1, "Enter the file name.")
    .max(MAX_NAME_LENGTH, `Use ${MAX_NAME_LENGTH} characters or fewer.`),
  ...detailsFields,
});

export const folderSchema = z.object({
  folderName: createRequiredTextSchema("Enter the folder name."),
  folderColor: z.enum(FOLDER_COLORS).nullable().catch(null),
});

export const resourceIdsSchema = z.array(z.uuid());
