import "server-only";
import { cache } from "react";
import { z } from "zod";
import { academicPeriodSchema } from "@/features/academic-periods/services/academic-period.service";
import type { Class, ClassSummary } from "@/features/classes/types/class.type";
import type { ClassInput } from "@/features/classes/validations/class.validation";
import { subjectSchema } from "@/features/subjects/services/subject.service";
import {
  getAuthorized,
  postAuthorized,
  sendAuthorized,
} from "@/lib/authorized-request";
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
  description: z.string().nullable(),
  archivedAt: z.string().nullable(),
  subject: subjectSchema,
  academicPeriod: academicPeriodSchema,
  studentCount: z.number(),
});

export type ClassFilters = {
  search?: string;
  subjectId?: string;
  academicPeriodId?: string;
  isArchived?: boolean;
  page?: number;
};

export async function findClasses(filters: ClassFilters): Promise<Page<Class>> {
  return getAuthorized("/classes", createPageSchema(classSchema), {
    pageSize: MAX_PAGE_SIZE,
    ...filters,
  });
}

export const getClasses = cache(() => findClasses({ isArchived: false }));

export const getClass = cache((id: string): Promise<Class> =>
  getAuthorized(`/classes/${id}`, classSchema),
);

export async function saveNewClass(
  newClass: ClassInput,
  gradingSourceId?: string,
): Promise<string> {
  const { id } = await postAuthorized(
    "/classes",
    { ...newClass, gradingSourceId },
    z.object({ id: z.string() }),
  );
  return id;
}

export async function saveClass(
  id: string,
  changes: ClassInput,
): Promise<void> {
  await sendAuthorized("put", `/classes/${id}`, changes);
}

export async function saveClassArchived(
  id: string,
  isArchived: boolean,
): Promise<void> {
  await sendAuthorized("patch", `/classes/${id}`, { isArchived });
}
