import { z } from "zod";
import type { DocumentHeader } from "@/features/document-header/types/document-header.type";
import { createOptionalTextSchema, MAX_NAME_LENGTH } from "@/lib/text-schema";

const MAX_DETAILS_LENGTH = 300;

export const MAX_LOGO_LENGTH = 80_000;

export const documentHeaderSchema: z.ZodType<DocumentHeader> = z
  .object({
    name: createOptionalTextSchema(MAX_NAME_LENGTH),
    details: createOptionalTextSchema(MAX_DETAILS_LENGTH),
    logo: z
      .string()
      .max(MAX_LOGO_LENGTH, "This logo is too large. Choose another image.")
      .transform((logo) => logo || null),
  })
  .refine(({ name, details, logo }) => name || (!details && !logo), {
    path: ["name"],
    message: "Enter a name, or clear the other fields to remove the header.",
  });
