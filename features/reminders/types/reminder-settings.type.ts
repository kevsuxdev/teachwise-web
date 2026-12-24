import type { CalendarEventType } from "@/features/calendar/types/calendar-event.type";

export type ReminderInput = {
  isEnabled: boolean;
  daysBefore: number;
  eventTypes: CalendarEventType[];
  timeZone: string;
};

export type ReminderSettings = ReminderInput & { isAvailable: boolean };
