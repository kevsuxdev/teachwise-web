import { z } from "zod";
import type { Preferences } from "@/features/preferences/types/preferences.type";
import { createOptionalTextSchema } from "@/lib/text-schema";

const MAX_TEXT_LENGTH = 100;

export const preferencesSchema: z.ZodType<Preferences> = z.object({
  weekStartsOn: z.enum(["monday", "sunday"]),
  level: createOptionalTextSchema(MAX_TEXT_LENGTH),
  language: createOptionalTextSchema(MAX_TEXT_LENGTH),
});
