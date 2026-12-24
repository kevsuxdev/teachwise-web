import { z } from "zod";

const EARLIEST_DATE = "2000-01-01";
const LATEST_DATE = "2100-12-31";

export function createDateSchema(message: string) {
  return z.iso
    .date(message)
    .refine(
      (date) => date >= EARLIEST_DATE && date <= LATEST_DATE,
      "Use a year between 2000 and 2100.",
    );
}
