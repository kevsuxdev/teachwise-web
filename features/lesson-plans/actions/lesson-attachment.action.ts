"use server";

import { refresh } from "next/cache";
import {
  confirmAttachment,
  deleteAttachment,
  startAttachmentUpload,
} from "@/features/lesson-plans/services/lesson-attachment.service";
import type { AttachmentUpload } from "@/features/lesson-plans/types/lesson-attachment.type";
import {
  newAttachmentSchema,
  type NewAttachmentInput,
} from "@/features/lesson-plans/validations/lesson-attachment.validation";
import { createAuthorizedFailedState } from "@/lib/form-response";
import type { FormState } from "@/lib/form-state";
import { requireRecordId } from "@/lib/record-id";

const STORAGE_MESSAGES = {
  503: "File storage is not responding right now. Try again in a moment.",
};

export async function startAttachment(
  lessonPlanId: string,
  attachment: NewAttachmentInput,
): Promise<FormState & { upload?: AttachmentUpload }> {
  const result = newAttachmentSchema.safeParse(attachment);

  if (!result.success) {
    return {
      status: "error",
      fieldErrors: { file: [result.error.issues[0].message] },
    };
  }

  try {
    return {
      status: "success",
      upload: await startAttachmentUpload(
        requireRecordId(lessonPlanId),
        result.data,
      ),
    };
  } catch (error) {
    return createAuthorizedFailedState(error, {
      ...STORAGE_MESSAGES,
      400: "This file can’t be attached. Check its name and type.",
      403: "Your file storage is full. Delete files you no longer need, then try again.",
      404: "This lesson plan no longer exists.",
      409: "This lesson has as many files as it can hold. Delete one first.",
    });
  }
}

export async function finishAttachment(
  lessonPlanId: string,
  attachmentId: string,
): Promise<FormState> {
  try {
    await confirmAttachment(
      requireRecordId(lessonPlanId),
      requireRecordId(attachmentId),
    );
  } catch (error) {
    return createAuthorizedFailedState(error, {
      ...STORAGE_MESSAGES,
      404: "This lesson plan or file was deleted during the upload.",
      409: "The file didn’t arrive completely. Try again.",
    });
  }

  refresh();
  return { status: "success" };
}

export async function removeAttachment(
  lessonPlanId: string,
  attachmentId: string,
): Promise<FormState> {
  try {
    await deleteAttachment(
      requireRecordId(lessonPlanId),
      requireRecordId(attachmentId),
    );
  } catch (error) {
    return createAuthorizedFailedState(error, {
      ...STORAGE_MESSAGES,
      404: "This file was already deleted.",
    });
  }

  refresh();
  return { status: "success" };
}
