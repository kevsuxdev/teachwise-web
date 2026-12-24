import type {
  CalendarEvent,
  CalendarEventType,
} from "@/features/calendar/types/calendar-event.type";

const EVENT_PATHS: Record<CalendarEventType, string> = {
  assessment: "/assessments",
  lesson: "/lesson-plans",
  deadline: "/deadlines",
};

export function getEventPath({
  type,
  id,
}: Pick<CalendarEvent, "type" | "id">): string {
  return `${EVENT_PATHS[type]}/${id}`;
}

export function isOverdue(
  { type, date, isDone }: CalendarEvent,
  today: string,
): boolean {
  return type === "deadline" && !isDone && date < today;
}
