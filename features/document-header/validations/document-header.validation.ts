import { z } from "zod";
import type { DocumentHeaderChanges } from "@/features/document-header/types/document-header.type";
import { createOptionalTextSchema, MAX_NAME_LENGTH } from "@/lib/text-schema";

const MAX_DETAILS_LENGTH = 300;

export const MAX_LOGO_LENGTH = 80_000;
export const MAX_IMAGE_LENGTH = 400_000;

export const documentHeaderSchema: z.ZodType<DocumentHeaderChanges> = z
  .object({
    name: createOptionalTextSchema(MAX_NAME_LENGTH),
    details: createOptionalTextSchema(MAX_DETAILS_LENGTH),
    logo: createImageSchema(MAX_LOGO_LENGTH),
    headerImage: createImageSchema(MAX_IMAGE_LENGTH).optional(),
    footerImage: createImageSchema(MAX_IMAGE_LENGTH).optional(),
  })
  .refine(({ name, details, logo }) => name || (!details && !logo), {
    path: ["name"],
    message: "Enter a name, or clear the other fields to remove the header.",
  });

function createImageSchema(maxLength: number) {
  return z
    .string()
    .max(maxLength, "This image is too large. Choose another one.")
    .transform((image) => image || null);
}
