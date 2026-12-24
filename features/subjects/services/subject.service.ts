import "server-only";
import { z } from "zod";
import type {
  Subject,
  SubjectWithUsage,
} from "@/features/subjects/types/subject.type";
import {
  getAuthorized,
  postAuthorized,
  sendAuthorized,
} from "@/lib/authorized-request";
import { createPageSchema, MAX_PAGE_SIZE, type Page } from "@/lib/page";

const subjectFields = z.object({
  id: z.string(),
  name: z.string(),
  code: z.string().nullable(),
});

export const subjectSchema: z.ZodType<Subject> = subjectFields;

const subjectWithUsageSchema: z.ZodType<SubjectWithUsage> =
  subjectFields.extend({ classCount: z.number() });

export type SubjectInput = { name: string; code: string };

export async function getSubjects(): Promise<Page<SubjectWithUsage>> {
  return getAuthorized("/subjects", createPageSchema(subjectWithUsageSchema), {
    pageSize: MAX_PAGE_SIZE,
  });
}

export async function createSubject(subject: SubjectInput): Promise<Subject> {
  return postAuthorized("/subjects", subject, subjectSchema);
}

export async function updateSubject(
  id: string,
  subject: SubjectInput,
): Promise<void> {
  await sendAuthorized("put", `/subjects/${id}`, subject);
}

export async function deleteSubject(id: string): Promise<void> {
  await sendAuthorized("delete", `/subjects/${id}`);
}
