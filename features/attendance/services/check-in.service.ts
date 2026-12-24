import "server-only";
import { z } from "zod";
import type { CheckInDetails } from "@/features/attendance/types/attendance.type";
import { api, isApiError } from "@/lib/api";

const BAD_REQUEST = 400;
const GONE = 410;

const detailsSchema: z.ZodType<CheckInDetails> = z.object({
  class: z.object({ name: z.string(), section: z.string().nullable() }),
  heldOn: z.string(),
});

export async function findCheckIn(
  code: string,
): Promise<CheckInDetails | null> {
  try {
    const { data } = await api.get<unknown>(
      `/check-ins/${encodeURIComponent(code)}`,
    );
    return detailsSchema.parse(data);
  } catch (error) {
    if (isApiError(error, BAD_REQUEST) || isApiError(error, GONE)) {
      return null;
    }

    throw error;
  }
}

export async function saveCheckIn(
  code: string,
  studentNumber: string,
): Promise<string> {
  const { data } = await api.post<unknown>("/check-ins", {
    code,
    studentNumber,
  });
  return z.object({ firstName: z.string() }).parse(data).firstName;
}
