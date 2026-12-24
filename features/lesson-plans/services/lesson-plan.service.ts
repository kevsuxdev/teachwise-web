import "server-only";
import { z } from "zod";
import { classSummarySchema } from "@/features/classes/services/class.service";
import type {
  LessonPlan,
  LessonPlanStatus,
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
  status: z.enum(["draft", "ready"]),
  topic: z.string().nullable(),
  taughtOn: z.string().nullable(),
  updatedAt: z.string(),
  class: classSummarySchema,
});

export const lessonBodyFields = {
  objectives: z.string().nullable(),
  content: z.string().nullable(),
  activities: z.string().nullable(),
};

const lessonPlanSchema: z.ZodType<LessonPlan> = lessonPlanSummarySchema.extend({
  ...lessonBodyFields,
  isAiAssisted: z.boolean(),
});

type LessonPlanFilters = {
  search?: string;
  classId?: string;
  subjectId?: string;
  status?: LessonPlanStatus;
  sort?: "-updatedAt" | "-taughtOn";
  page?: number;
  pageSize?: number;
};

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

export async function deleteLessonPlan(id: string): Promise<void> {
  await sendAuthorized("delete", `/lesson-plans/${id}`);
}
