import type { WeekDay } from "@/lib/week";

export type Preferences = {
  weekStartsOn: WeekDay;
  level: string;
  language: string;
};
