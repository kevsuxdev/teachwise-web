import "server-only";
import { z } from "zod";
import type { Deadline } from "@/features/deadlines/types/deadline.type";
import type { DeadlineInput } from "@/features/deadlines/validations/deadline.validation";
import {
  getAuthorized,
  postAuthorized,
  sendAuthorized,
} from "@/lib/authorized-request";
import { createPageSchema, type Page } from "@/lib/page";

const deadlineSchema: z.ZodType<Deadline> = z.object({
  id: z.string(),
  title: z.string(),
  dueOn: z.string(),
  completedAt: z.string().nullable(),
  class: z
    .object({
      id: z.string(),
      name: z.string(),
      section: z.string().nullable(),
    })
    .nullable(),
});

export async function getOpenDeadlines(
  pageSize: number,
): Promise<Page<Deadline>> {
  return getAuthorized("/deadlines", createPageSchema(deadlineSchema), {
    isDone: false,
    pageSize,
  });
}

export async function getDeadline(id: string): Promise<Deadline> {
  return getAuthorized(`/deadlines/${id}`, deadlineSchema);
}

export async function saveNewDeadline(deadline: DeadlineInput): Promise<void> {
  await postAuthorized("/deadlines", deadline, z.unknown());
}

export async function saveDeadline(
  id: string,
  deadline: DeadlineInput,
): Promise<void> {
  await sendAuthorized("put", `/deadlines/${id}`, deadline);
}

export async function saveDeadlineStatus(
  id: string,
  isDone: boolean,
): Promise<void> {
  await sendAuthorized("patch", `/deadlines/${id}`, { isDone });
}

export async function deleteDeadline(id: string): Promise<void> {
  await sendAuthorized("delete", `/deadlines/${id}`);
}
