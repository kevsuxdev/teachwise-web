import "server-only";
import { cache } from "react";
import { z } from "zod";
import { academicPeriodSchema } from "@/features/academic-periods/services/academic-period.service";
import type { Class, ClassSummary } from "@/features/classes/types/class.type";
import type { NewClass } from "@/features/classes/validations/class.validation";
import { subjectSchema } from "@/features/subjects/services/subject.service";
import { getAuthorized, postAuthorized } from "@/lib/authorized-request";
import { createPageSchema, MAX_PAGE_SIZE, type Page } from "@/lib/page";

export const classSummarySchema: z.ZodType<ClassSummary> = z.object({
  id: z.string(),
  name: z.string(),
  section: z.string().nullable(),
});

const classSchema: z.ZodType<Class> = z.object({
  id: z.string(),
  name: z.string(),
  section: z.string().nullable(),
  scheduleNotes: z.string().nullable(),
  subject: subjectSchema,
  academicPeriod: academicPeriodSchema,
});

export const getClasses = cache((): Promise<Page<Class>> =>
  getAuthorized("/classes", createPageSchema(classSchema), {
    pageSize: MAX_PAGE_SIZE,
  }),
);

export async function getClass(id: string): Promise<Class> {
  return getAuthorized(`/classes/${id}`, classSchema);
}

export async function saveClass(newClass: NewClass): Promise<void> {
  await postAuthorized("/classes", newClass, z.unknown());
}
