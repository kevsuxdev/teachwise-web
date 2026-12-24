import "server-only";
import { z } from "zod";
import type { CalendarEvent } from "@/features/calendar/types/calendar-event.type";
import { getAuthorized } from "@/lib/authorized-request";

const calendarEventsSchema: z.ZodType<{ items: CalendarEvent[] }> = z.object({
  items: z.array(
    z.object({
      type: z.enum(["assessment", "lesson", "deadline"]),
      id: z.string(),
      title: z.string(),
      date: z.string(),
      isDone: z.boolean(),
      class: z
        .object({
          id: z.string(),
          name: z.string(),
          section: z.string().nullable(),
        })
        .nullable(),
    }),
  ),
});

type CalendarFilters = {
  from: string;
  to: string;
  classId?: string;
  subjectId?: string;
};

export async function getCalendarEvents(
  filters: CalendarFilters,
): Promise<CalendarEvent[]> {
  const { items } = await getAuthorized(
    "/calendar-events",
    calendarEventsSchema,
    filters,
  );

  return items;
}
