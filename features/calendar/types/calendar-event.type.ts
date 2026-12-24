import type { ClassSummary } from "@/features/classes/types/class.type";

export const EVENT_LABELS = {
  assessment: "Assessment",
  lesson: "Lesson",
  deadline: "Deadline",
} as const;

export type CalendarEventType = keyof typeof EVENT_LABELS;

export type CalendarEvent = {
  type: CalendarEventType;
  id: string;
  title: string;
  date: string;
  isDone: boolean;
  class: ClassSummary | null;
};
