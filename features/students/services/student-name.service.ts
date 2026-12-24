import type { Student } from "@/features/students/types/student.type";

export function getListedName({
  firstName,
  lastName,
}: Pick<Student, "firstName" | "lastName">): string {
  return `${lastName}, ${firstName}`;
}
