import { z } from "zod";
import {
  createOptionalTextSchema,
  createRequiredTextSchema,
} from "@/lib/text-schema";

const MAX_CONTENT_LENGTH = 20_000;

export const materialSchema = z.object({
  title: createRequiredTextSchema("Enter a title."),
  content: createOptionalTextSchema(MAX_CONTENT_LENGTH).min(
    1,
    "Enter the content.",
  ),
});

export type MaterialInput = z.infer<typeof materialSchema>;
