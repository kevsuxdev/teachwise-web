"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import {
  createFolder,
  deleteFolder,
  deleteResource,
  renameFolder,
  saveResource,
} from "@/features/resources/services/resource.service";
import {
  folderSchema,
  resourceDetailsSchema,
} from "@/features/resources/validations/resource.validation";
import { isApiError } from "@/lib/api";
import {
  createAuthorizedFailedState,
  createInvalidState,
} from "@/lib/form-response";
import type { FormState } from "@/lib/form-state";
import { requireRecordId } from "@/lib/record-id";

export async function updateResource(
  resourceId: string,
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const id = requireRecordId(resourceId);
  const result = resourceDetailsSchema.safeParse(Object.fromEntries(formData));

  if (!result.success) {
    return createInvalidState(result.error);
  }

  const { fileName, folderId, tags } = result.data;

  try {
    await saveResource(id, { name: fileName, folderId, tags });
  } catch (error) {
    return isApiError(error, 400)
      ? {
          status: "error",
          fieldErrors: {
            fileName: [
              "Keep the ending of the name, such as .pdf, and leave out slashes.",
            ],
          },
        }
      : createAuthorizedFailedState(error, {
          404: "This file no longer exists.",
        });
  }

  refresh();
  return { status: "success", message: "File details saved." };
}

export async function removeResource(resourceId: string): Promise<FormState> {
  try {
    await deleteResource(requireRecordId(resourceId));
  } catch (error) {
    return createAuthorizedFailedState(error, {
      404: "This file was already deleted.",
      503: "File storage is not responding right now. Try again in a moment.",
    });
  }

  refresh();
  redirect("/resources");
}

export async function saveFolder(
  folderId: string | undefined,
  formData: FormData,
): Promise<FormState> {
  const result = folderSchema.safeParse(Object.fromEntries(formData));

  if (!result.success) {
    return createInvalidState(result.error);
  }

  const { folderName } = result.data;

  try {
    if (folderId) {
      await renameFolder(requireRecordId(folderId), folderName);
    } else {
      await createFolder(folderName);
    }
  } catch (error) {
    return isApiError(error, 409)
      ? {
          status: "error",
          fieldErrors: { folderName: ["You already have this folder."] },
        }
      : createAuthorizedFailedState(error, {
          404: "This folder no longer exists.",
        });
  }

  refresh();
  return { status: "success" };
}

export async function removeFolder(folderId: string): Promise<FormState> {
  try {
    await deleteFolder(requireRecordId(folderId));
  } catch (error) {
    return createAuthorizedFailedState(error, {
      404: "This folder was already deleted.",
    });
  }

  refresh();
  return { status: "success" };
}
