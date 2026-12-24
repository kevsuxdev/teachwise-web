import "server-only";
import { getLessonPlan } from "@/features/lesson-plans/services/lesson-plan.service";
import { getLessonTemplate } from "@/features/lesson-plans/services/lesson-template.service";
import type { LessonPlanStart } from "@/features/lesson-plans/types/lesson-plan.type";
import type { SearchParams } from "@/lib/list-filters";
import { findRecordId } from "@/lib/record-id";

type LessonStart = {
  start?: LessonPlanStart;
  classId?: string;
  notice?: string;
};

export async function findLessonStart(
  params: SearchParams,
): Promise<LessonStart> {
  const classId = findRecordId(params.classId);
  const sourceId = findRecordId(params.from);
  const templateId = findRecordId(params.template);

  if (sourceId) {
    const source = await getLessonPlan(sourceId);

    return {
      start: source,
      classId: source.class.id,
      notice: `This copies ${source.title}, without its attached files. The original stays as it is.`,
    };
  }

  if (templateId) {
    const template = await getLessonTemplate(templateId);

    return {
      start: template,
      classId,
      notice: `Started from your template ${template.name}.`,
    };
  }

  return { classId };
}
