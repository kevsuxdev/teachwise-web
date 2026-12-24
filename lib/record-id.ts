import { notFound } from "next/navigation";
import { z } from "zod";

const recordIdSchema = z.uuid();

export function requireRecordId(value: string): string {
  const result = recordIdSchema.safeParse(value);

  if (!result.success) {
    notFound();
  }

  return result.data;
}

export function findRecordId(
  value: string | string[] | undefined,
): string | undefined {
  return recordIdSchema.safeParse(value).data;
}
