import "server-only";
import { z } from "zod";
import type { Deadline } from "@/features/deadlines/types/deadline.type";
import type { NewDeadline } from "@/features/deadlines/validations/deadline.validation";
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
});

export async function getOpenDeadlines(
  pageSize: number,
): Promise<Page<Deadline>> {
  return getAuthorized("/deadlines", createPageSchema(deadlineSchema), {
    isDone: false,
    pageSize,
  });
}

export async function saveDeadline(deadline: NewDeadline): Promise<void> {
  await postAuthorized("/deadlines", deadline, z.unknown());
}

export async function saveDeadlineStatus(
  id: string,
  isDone: boolean,
): Promise<void> {
  await sendAuthorized("patch", `/deadlines/${id}`, { isDone });
}
