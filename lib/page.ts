import { z } from "zod";

export const MAX_PAGE_SIZE = 100;

export type Page<Item> = { items: Item[]; total: number };

export function createPageSchema<Item>(
  itemSchema: z.ZodType<Item>,
): z.ZodType<Page<Item>> {
  return z.object({ items: z.array(itemSchema), total: z.number() });
}
