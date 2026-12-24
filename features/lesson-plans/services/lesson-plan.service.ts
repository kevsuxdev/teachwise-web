import "server-only";
import { z } from "zod";
import { classSummarySchema } from "@/features/classes/services/class.service";
import type {
  LessonPlan,
  LessonPlanSummary,
} from "@/features/lesson-plans/types/lesson-plan.type";
import type { LessonPlanInput } from "@/features/lesson-plans/validations/lesson-plan.validation";
import {
  getAuthorized,
  postAuthorized,
  sendAuthorized,
} from "@/lib/authorized-request";
import { createPageSchema, MAX_PAGE_SIZE, type Page } from "@/lib/page";

const lessonPlanSummarySchema = z.object({
  id: z.string(),
  title: z.string(),
  topic: z.string().nullable(),
  taughtOn: z.string().nullable(),
  updatedAt: z.string(),
  class: classSummarySchema,
});

const lessonPlanSchema: z.ZodType<LessonPlan> = lessonPlanSummarySchema.extend({
  objectives: z.string().nullable(),
  content: z.string().nullable(),
  activities: z.string().nullable(),
});

type LessonPlanFilters = { classId?: string; pageSize?: number };

export async function getLessonPlans(
  filters: LessonPlanFilters,
): Promise<Page<LessonPlanSummary>> {
  return getAuthorized(
    "/lesson-plans",
    createPageSchema(lessonPlanSummarySchema),
    { pageSize: MAX_PAGE_SIZE, ...filters },
  );
}

export async function getLessonPlan(id: string): Promise<LessonPlan> {
  return getAuthorized(`/lesson-plans/${id}`, lessonPlanSchema);
}

export async function saveNewLessonPlan(
  lessonPlan: LessonPlanInput,
): Promise<string> {
  const { id } = await postAuthorized(
    "/lesson-plans",
    lessonPlan,
    z.object({ id: z.string() }),
  );
  return id;
}

export async function saveLessonPlan(
  id: string,
  lessonPlan: LessonPlanInput,
): Promise<void> {
  await sendAuthorized("put", `/lesson-plans/${id}`, lessonPlan);
}
