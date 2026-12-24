import { z } from "zod";

export const MAX_PAGE_SIZE = 100;

export function parsePageNumber(value: string | string[] | undefined): number {
  return z.coerce.number().int().min(1).catch(1).parse(value);
}

export type Page<Item> = { items: Item[]; total: number };

export async function loadEveryPage<Result extends Page<unknown>>(
  load: (page: number) => Promise<Result>,
): Promise<Result[]> {
  const first = await load(1);
  const otherCount = Math.max(Math.ceil(first.total / MAX_PAGE_SIZE) - 1, 0);
  const others = Array.from({ length: otherCount }, (_, index) =>
    load(index + 2),
  );

  return [first, ...(await Promise.all(others))];
}

export function createPageSchema<Item>(
  itemSchema: z.ZodType<Item>,
): z.ZodType<Page<Item>> {
  return z.object({ items: z.array(itemSchema), total: z.number() });
}
