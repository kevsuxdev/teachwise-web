import "server-only";
import { z } from "zod";
import { academicPeriodSchema } from "@/features/academic-periods/services/academic-period.service";
import type { Class } from "@/features/classes/types/class.type";
import type { NewClass } from "@/features/classes/validations/class.validation";
import { subjectSchema } from "@/features/subjects/services/subject.service";
import { getAuthorized, postAuthorized } from "@/lib/authorized-request";
import { createPageSchema, MAX_PAGE_SIZE, type Page } from "@/lib/page";

const classSchema: z.ZodType<Class> = z.object({
  id: z.string(),
  name: z.string(),
  section: z.string().nullable(),
  scheduleNotes: z.string().nullable(),
  subject: subjectSchema,
  academicPeriod: academicPeriodSchema,
});

export async function getClasses(): Promise<Page<Class>> {
  return getAuthorized("/classes", createPageSchema(classSchema), {
    pageSize: MAX_PAGE_SIZE,
  });
}

export async function saveClass(newClass: NewClass): Promise<void> {
  await postAuthorized("/classes", newClass, z.unknown());
}
