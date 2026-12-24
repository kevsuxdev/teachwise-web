import type { Student } from "@/features/students/types/student.type";

export function getListedName({
  firstName,
  middleName,
  lastName,
}: Pick<Student, "firstName" | "middleName" | "lastName">): string {
  return [`${lastName}, ${firstName}`, middleName].filter(Boolean).join(" ");
}
