import "server-only";
import { z } from "zod";
import type { Student } from "@/features/students/types/student.type";
import type { NewStudent } from "@/features/students/validations/student.validation";
import {
  getAuthorized,
  postAuthorized,
  sendAuthorized,
} from "@/lib/authorized-request";
import { createPageSchema, MAX_PAGE_SIZE, type Page } from "@/lib/page";

export const studentSchema: z.ZodType<Student> = z.object({
  id: z.string(),
  firstName: z.string(),
  lastName: z.string(),
});

export async function getStudents(
  classId: string,
  page: number,
): Promise<Page<Student>> {
  return getAuthorized(
    `/classes/${classId}/students`,
    createPageSchema(studentSchema),
    { page, pageSize: MAX_PAGE_SIZE },
  );
}

export async function saveStudent(
  classId: string,
  student: NewStudent,
): Promise<void> {
  await postAuthorized(`/classes/${classId}/students`, student, studentSchema);
}

export async function deleteStudent(
  classId: string,
  studentId: string,
): Promise<void> {
  await sendAuthorized("delete", `/classes/${classId}/students/${studentId}`);
}
