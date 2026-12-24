"use server";

import { refresh } from "next/cache";
import {
  deleteStudent,
  saveStudent,
} from "@/features/students/services/student.service";
import { newStudentSchema } from "@/features/students/validations/student.validation";
import {
  createAuthorizedFailedState,
  createInvalidState,
  getFormValues,
} from "@/lib/form-response";
import type { FormState } from "@/lib/form-state";
import { requireRecordId } from "@/lib/record-id";

export async function addStudent(
  classId: string,
  formData: FormData,
): Promise<FormState> {
  const values = getFormValues(formData, ["firstName", "lastName"]);
  const result = newStudentSchema.safeParse(values);

  if (!result.success) {
    return createInvalidState(result.error);
  }

  try {
    await saveStudent(requireRecordId(classId), result.data);
  } catch (error) {
    return createAuthorizedFailedState(error);
  }

  refresh();
  const { firstName, lastName } = result.data;
  return { status: "success", message: `${firstName} ${lastName} was added.` };
}

export async function removeStudent(
  classId: string,
  studentId: string,
): Promise<FormState> {
  try {
    await deleteStudent(requireRecordId(classId), requireRecordId(studentId));
  } catch (error) {
    return createAuthorizedFailedState(error, {
      409: "This student already has scores, so they can’t be removed.",
    });
  }

  refresh();
  return { status: "success" };
}
