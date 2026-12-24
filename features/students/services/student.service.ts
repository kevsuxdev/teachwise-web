import "server-only";
import { z } from "zod";
import type {
  EnrolledStudent,
  Student,
} from "@/features/students/types/student.type";
import type { StudentInput } from "@/features/students/validations/student.validation";
import {
  getAuthorized,
  postAuthorized,
  sendAuthorized,
} from "@/lib/authorized-request";
import { createPageSchema, MAX_PAGE_SIZE, type Page } from "@/lib/page";

const studentFields = z.object({
  id: z.string(),
  firstName: z.string(),
  middleName: z.string().nullable(),
  lastName: z.string(),
  studentNumber: z.string().nullable(),
});

export const studentRecordSchema: z.ZodType<Student> = studentFields;

const enrolledStudentSchema: z.ZodType<EnrolledStudent> = studentFields.extend({
  archivedAt: z.string().nullable(),
});

const importCheckSchema = z.object({
  items: z.array(
    z.object({
      status: z.enum([
        "new",
        "known",
        "returning",
        "enrolled",
        "repeated",
        "number-taken",
      ]),
    }),
  ),
});

type StudentFilters = {
  search?: string;
  isArchived?: boolean;
  page?: number;
};

export async function getStudents(
  classId: string,
  filters: StudentFilters,
): Promise<Page<Student>> {
  return getAuthorized(
    `/classes/${classId}/students`,
    createPageSchema(studentRecordSchema),
    { pageSize: MAX_PAGE_SIZE, ...filters },
  );
}

export async function getStudent(
  classId: string,
  studentId: string,
): Promise<EnrolledStudent> {
  return getAuthorized(
    `/classes/${classId}/students/${studentId}`,
    enrolledStudentSchema,
  );
}

export async function saveNewStudent(
  classId: string,
  student: StudentInput,
): Promise<void> {
  await postAuthorized(`/classes/${classId}/students`, student, z.unknown());
}

export async function saveStudent(
  classId: string,
  studentId: string,
  student: StudentInput,
): Promise<void> {
  await sendAuthorized(
    "put",
    `/classes/${classId}/students/${studentId}`,
    student,
  );
}

export async function deleteStudent(
  classId: string,
  studentId: string,
): Promise<void> {
  await sendAuthorized("delete", `/classes/${classId}/students/${studentId}`);
}

export async function saveStudentRestored(
  classId: string,
  studentId: string,
): Promise<void> {
  await sendAuthorized("patch", `/classes/${classId}/students/${studentId}`, {
    isArchived: false,
  });
}

export async function checkImport(
  classId: string,
  students: StudentInput[],
): Promise<z.infer<typeof importCheckSchema>["items"]> {
  const { items } = await postAuthorized(
    `/classes/${classId}/students/import-check`,
    { students },
    importCheckSchema,
  );
  return items;
}

export async function saveImport(
  classId: string,
  students: StudentInput[],
): Promise<number> {
  const { addedCount } = await postAuthorized(
    `/classes/${classId}/students/import`,
    { students },
    z.object({ addedCount: z.number() }),
  );
  return addedCount;
}
