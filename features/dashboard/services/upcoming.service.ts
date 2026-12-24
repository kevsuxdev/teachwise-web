import "server-only";
import { getAssessments } from "@/features/assessments/services/assessment.service";
import type { Assessment } from "@/features/assessments/types/assessment.type";
import { getOpenDeadlines } from "@/features/deadlines/services/deadline.service";
import type { Deadline } from "@/features/deadlines/types/deadline.type";

const MAX_UPCOMING = 6;

export type UpcomingItem =
  | { type: "assessment"; date: string; record: Assessment }
  | { type: "deadline"; date: string; record: Deadline };

export async function getUpcoming(
  today: string,
): Promise<{ items: UpcomingItem[]; total: number }> {
  const [assessments, deadlines] = await Promise.all([
    getAssessments({ heldFrom: today, pageSize: MAX_UPCOMING }),
    getOpenDeadlines(MAX_UPCOMING),
  ]);
  const items: UpcomingItem[] = [
    ...deadlines.items.map((record) => ({
      type: "deadline" as const,
      date: record.dueOn,
      record,
    })),
    ...assessments.items.map((record) => ({
      type: "assessment" as const,
      date: record.heldOn,
      record,
    })),
  ];

  return {
    items: items
      .toSorted((first, second) => first.date.localeCompare(second.date))
      .slice(0, MAX_UPCOMING),
    total: assessments.total + deadlines.total,
  };
}
