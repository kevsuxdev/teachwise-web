import { z } from "zod";
import {
  ATTENDANCE_STATUSES,
  CHECK_IN_MINUTES,
  MAX_NOTE_LENGTH,
} from "@/features/attendance/types/attendance.type";
import { createDateSchema } from "@/lib/calendar-date-schema";
import { createOptionalTextSchema } from "@/lib/text-schema";

const MAX_NUMBER_LENGTH = 50;

export function createHeldOnSchema(today: string) {
  return z.object({
    heldOn: createDateSchema("Choose a date.").refine(
      (date) => date <= today,
      "Choose today or an earlier date.",
    ),
  });
}

export const recordEntriesSchema = z.array(
  z.object({
    studentId: z.uuid(),
    status: z.enum(ATTENDANCE_STATUSES),
    note: createOptionalTextSchema(MAX_NOTE_LENGTH),
  }),
);

export type RecordEntry = z.infer<typeof recordEntriesSchema>[number];

export const openCheckInSchema = z.object({
  minutes: z.coerce
    .number()
    .refine(
      (minutes) => CHECK_IN_MINUTES.includes(minutes),
      "Choose a time from the list.",
    ),
});

export const checkInSchema = z.object({
  studentNumber: createOptionalTextSchema(MAX_NUMBER_LENGTH).min(
    1,
    "Enter your student number.",
  ),
});
