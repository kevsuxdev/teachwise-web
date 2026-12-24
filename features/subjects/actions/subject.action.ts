"use server";

import { refresh } from "next/cache";
import {
  createSubject,
  deleteSubject,
  updateSubject,
} from "@/features/subjects/services/subject.service";
import { newSubjectSchema } from "@/features/subjects/validations/subject.validation";
import { isApiError } from "@/lib/api";
import {
  createAuthorizedFailedState,
  createInvalidState,
} from "@/lib/form-response";
import type { FormState } from "@/lib/form-state";
import { requireRecordId } from "@/lib/record-id";

export async function saveSubject(
  subjectId: string | undefined,
  formData: FormData,
): Promise<FormState> {
  const result = newSubjectSchema.safeParse(Object.fromEntries(formData));

  if (!result.success) {
    return createInvalidState(result.error);
  }

  const { subjectName: name, subjectCode: code } = result.data;

  try {
    if (subjectId) {
      await updateSubject(requireRecordId(subjectId), { name, code });
    } else {
      await createSubject({ name, code });
    }
  } catch (error) {
    return isApiError(error, 409)
      ? {
          status: "error",
          fieldErrors: { subjectName: ["You already have this subject."] },
        }
      : createAuthorizedFailedState(error);
  }

  refresh();
  return { status: "success" };
}

export async function removeSubject(subjectId: string): Promise<FormState> {
  try {
    await deleteSubject(requireRecordId(subjectId));
  } catch (error) {
    return createAuthorizedFailedState(error, {
      409: "A class uses this subject, so it can’t be deleted.",
    });
  }

  refresh();
  return { status: "success" };
}
