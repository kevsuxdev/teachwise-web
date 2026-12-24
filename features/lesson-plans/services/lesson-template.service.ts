import "server-only";
import { z } from "zod";
import { lessonBodyFields } from "@/features/lesson-plans/services/lesson-plan.service";
import type {
  LessonTemplate,
  LessonTemplateSummary,
} from "@/features/lesson-plans/types/lesson-template.type";
import type { LessonTemplateInput } from "@/features/lesson-plans/validations/lesson-template.validation";
import {
  getAuthorized,
  postAuthorized,
  sendAuthorized,
} from "@/lib/authorized-request";
import { createPageSchema, MAX_PAGE_SIZE, type Page } from "@/lib/page";

const templateSummarySchema = z.object({ id: z.string(), name: z.string() });

const templateSchema: z.ZodType<LessonTemplate> =
  templateSummarySchema.extend(lessonBodyFields);

export async function getLessonTemplates(): Promise<
  Page<LessonTemplateSummary>
> {
  return getAuthorized(
    "/lesson-templates",
    createPageSchema(templateSummarySchema),
    { pageSize: MAX_PAGE_SIZE },
  );
}

export async function getLessonTemplate(id: string): Promise<LessonTemplate> {
  return getAuthorized(`/lesson-templates/${id}`, templateSchema);
}

export async function saveLessonTemplate(
  template: LessonTemplateInput,
): Promise<void> {
  await postAuthorized("/lesson-templates", template, z.unknown());
}

export async function deleteLessonTemplate(id: string): Promise<void> {
  await sendAuthorized("delete", `/lesson-templates/${id}`);
}
