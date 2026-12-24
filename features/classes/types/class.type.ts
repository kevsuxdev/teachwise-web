import type { AcademicPeriod } from "@/features/academic-periods/types/academic-period.type";
import type { Subject } from "@/features/subjects/types/subject.type";

export const NEW_RECORD = "new";

export type ClassSummary = Pick<Class, "id" | "name" | "section">;

export type Class = {
  id: string;
  name: string;
  section: string | null;
  scheduleNotes: string | null;
  description: string | null;
  archivedAt: string | null;
  subject: Subject;
  academicPeriod: AcademicPeriod;
  studentCount: number;
};
