import "server-only";
import { z } from "zod";
import type {
  AttachmentUpload,
  LessonAttachmentList,
} from "@/features/lesson-plans/types/lesson-attachment.type";
import type { NewAttachmentInput } from "@/features/lesson-plans/validations/lesson-attachment.validation";
import {
  getAuthorized,
  postAuthorized,
  sendAuthorized,
} from "@/lib/authorized-request";

const attachmentListSchema: z.ZodType<LessonAttachmentList> = z.object({
  items: z.array(
    z.object({ id: z.string(), name: z.string(), sizeBytes: z.number() }),
  ),
  maxItems: z.number(),
  canUpload: z.boolean(),
});

const attachmentUploadSchema: z.ZodType<AttachmentUpload> = z.object({
  id: z.string(),
  url: z.url(),
  headers: z.record(z.string(), z.string()),
});

export async function getLessonAttachments(
  lessonPlanId: string,
): Promise<LessonAttachmentList> {
  return getAuthorized(getPath(lessonPlanId), attachmentListSchema);
}

export async function startAttachmentUpload(
  lessonPlanId: string,
  attachment: NewAttachmentInput,
): Promise<AttachmentUpload> {
  return postAuthorized(
    getPath(lessonPlanId),
    attachment,
    attachmentUploadSchema,
  );
}

export async function confirmAttachment(
  lessonPlanId: string,
  attachmentId: string,
): Promise<void> {
  await postAuthorized(
    `${getPath(lessonPlanId, attachmentId)}/confirmation`,
    {},
    z.unknown(),
  );
}

export async function getAttachmentUrl(
  lessonPlanId: string,
  attachmentId: string,
): Promise<string> {
  const { url } = await getAuthorized(
    `${getPath(lessonPlanId, attachmentId)}/download-url`,
    z.object({ url: z.url() }),
  );
  return url;
}

export async function deleteAttachment(
  lessonPlanId: string,
  attachmentId: string,
): Promise<void> {
  await sendAuthorized("delete", getPath(lessonPlanId, attachmentId));
}

function getPath(lessonPlanId: string, attachmentId?: string): string {
  const path = `/lesson-plans/${lessonPlanId}/attachments`;
  return attachmentId ? `${path}/${attachmentId}` : path;
}
