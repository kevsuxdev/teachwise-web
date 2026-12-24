"use server";

import { refresh } from "next/cache";
import {
  deleteStudent,
  saveNewStudent,
  saveStudent,
  saveStudentRestored,
} from "@/features/students/services/student.service";
import { studentSchema } from "@/features/students/validations/student.validation";
import { isApiError } from "@/lib/api";
import {
  createAuthorizedFailedState,
  createInvalidState,
} from "@/lib/form-response";
import type { FormState } from "@/lib/form-state";
import { requireRecordId } from "@/lib/record-id";

export async function addStudent(
  classId: string,
  formData: FormData,
): Promise<FormState> {
  const result = studentSchema.safeParse(Object.fromEntries(formData));

  if (!result.success) {
    return createInvalidState(result.error);
  }

  try {
    await saveNewStudent(requireRecordId(classId), result.data);
  } catch (error) {
    return createStudentFailedState(error);
  }

  refresh();
  const { firstName, lastName } = result.data;
  return { status: "success", message: `${firstName} ${lastName} was added.` };
}

export async function updateStudent(
  classId: string,
  studentId: string,
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const result = studentSchema.safeParse(Object.fromEntries(formData));

  if (!result.success) {
    return createInvalidState(result.error);
  }

  try {
    await saveStudent(
      requireRecordId(classId),
      requireRecordId(studentId),
      result.data,
    );
  } catch (error) {
    return createStudentFailedState(error);
  }

  refresh();
  return { status: "success", message: "Student details saved." };
}

export async function removeStudent(
  classId: string,
  studentId: string,
): Promise<FormState> {
  try {
    await deleteStudent(requireRecordId(classId), requireRecordId(studentId));
  } catch (error) {
    return createAuthorizedFailedState(error);
  }

  refresh();
  return { status: "success" };
}

export async function restoreStudent(
  classId: string,
  studentId: string,
): Promise<FormState> {
  try {
    await saveStudentRestored(
      requireRecordId(classId),
      requireRecordId(studentId),
    );
  } catch (error) {
    return createAuthorizedFailedState(error);
  }

  refresh();
  return { status: "success" };
}

function createStudentFailedState(error: unknown): FormState {
  return isApiError(error, 409)
    ? {
        status: "error",
        fieldErrors: {
          studentNumber: ["Another student already uses this number."],
        },
      }
    : createAuthorizedFailedState(error);
}
