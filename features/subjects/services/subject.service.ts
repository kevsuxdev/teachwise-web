import "server-only";
import { z } from "zod";
import type { Subject } from "@/features/subjects/types/subject.type";
import { getAuthorized, postAuthorized } from "@/lib/authorized-request";
import { createPageSchema, MAX_PAGE_SIZE, type Page } from "@/lib/page";

export const subjectSchema: z.ZodType<Subject> = z.object({
  id: z.string(),
  name: z.string(),
  code: z.string().nullable(),
});

export async function getSubjects(): Promise<Page<Subject>> {
  return getAuthorized("/subjects", createPageSchema(subjectSchema), {
    pageSize: MAX_PAGE_SIZE,
  });
}

export async function createSubject(subject: {
  name: string;
  code: string;
}): Promise<Subject> {
  return postAuthorized("/subjects", subject, subjectSchema);
}
