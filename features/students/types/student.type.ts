export type Student = {
  id: string;
  firstName: string;
  middleName: string | null;
  lastName: string;
  studentNumber: string | null;
};

export type EnrolledStudent = Student & { archivedAt: string | null };

export type ImportStatus =
  | "new"
  | "known"
  | "returning"
  | "enrolled"
  | "repeated"
  | "number-taken"
  | "invalid";

export type ImportRow = {
  line: number;
  firstName: string;
  middleName: string;
  lastName: string;
  studentNumber: string;
  status: ImportStatus;
};

export const READY_STATUSES: ImportStatus[] = ["new", "known", "returning"];
