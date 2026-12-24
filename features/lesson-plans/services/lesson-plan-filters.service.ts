import type { LessonPlanStatus } from "@/features/lesson-plans/types/lesson-plan.type";
import { readTextFilter, type SearchParams } from "@/lib/list-filters";
import { findRecordId } from "@/lib/record-id";

export type LessonPlanListFilters = {
  search?: string;
  classId?: string;
  subjectId?: string;
  status?: LessonPlanStatus;
};

export function readLessonPlanFilters(
  params: SearchParams,
): LessonPlanListFilters {
  const { status } = params;

  return {
    search: readTextFilter(params.search),
    classId: findRecordId(params.classId),
    subjectId: findRecordId(params.subjectId),
    status: status === "draft" || status === "ready" ? status : undefined,
  };
}
