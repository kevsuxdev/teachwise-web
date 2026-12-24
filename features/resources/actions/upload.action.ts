"use server";

import {
  confirmUpload,
  createUpload,
  deleteResource,
} from "@/features/resources/services/resource.service";
import type { ResourceUpload } from "@/features/resources/types/resource.type";
import {
  parseNewFile,
  type NewFile,
} from "@/features/resources/validations/resource.validation";
import { createAuthorizedFailedState } from "@/lib/form-response";
import type { FormState } from "@/lib/form-state";
import { requireRecordId } from "@/lib/record-id";

const STORAGE_MESSAGES = {
  503: "File storage is not responding right now. Try again in a moment.",
};

export async function startUpload(
  file: NewFile,
): Promise<FormState & { upload?: ResourceUpload }> {
  const { data, fieldErrors } = parseNewFile(file);

  if (!data) {
    return { status: "error", fieldErrors };
  }

  try {
    return { status: "success", upload: await createUpload(data) };
  } catch (error) {
    return createAuthorizedFailedState(error, {
      ...STORAGE_MESSAGES,
      400: "This file can’t be added. Check its name, type and folder.",
      403: "Your file storage is full. Delete files you no longer need, then try again.",
    });
  }
}

export async function finishUpload(resourceId: string): Promise<FormState> {
  try {
    await confirmUpload(requireRecordId(resourceId));
  } catch (error) {
    return createAuthorizedFailedState(error, {
      ...STORAGE_MESSAGES,
      404: "This file was deleted during the upload.",
      409: "The file didn’t arrive completely. Try again.",
    });
  }

  return { status: "success" };
}

export async function discardUpload(resourceId: string): Promise<FormState> {
  try {
    await deleteResource(requireRecordId(resourceId));
  } catch (error) {
    return createAuthorizedFailedState(error, STORAGE_MESSAGES);
  }

  return { status: "success" };
}
