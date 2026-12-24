import { z } from "zod";

export function createOptionalChoiceSchema<Choice extends string>(
  schema: z.ZodType<Choice>,
) {
  return schema
    .or(z.literal(""))
    .default("")
    .transform((choice) => (choice === "" ? null : (choice as Choice)));
}
