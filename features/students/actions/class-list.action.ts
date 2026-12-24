"use server";

import { refresh } from "next/cache";
import {
  readClassList,
  type ClassListRow,
} from "@/features/students/services/class-list.service";
import {
  checkImport,
  saveImport,
} from "@/features/students/services/student.service";
import type { ImportRow } from "@/features/students/types/student.type";
import {
  importedStudentsSchema,
  MAX_IMPORTED_STUDENTS,
  studentSchema,
} from "@/features/students/validations/student.validation";
import { decodeCsv } from "@/lib/csv";
import { formatCount } from "@/lib/format-count";
import { createAuthorizedFailedState } from "@/lib/form-response";
import type { FormState } from "@/lib/form-state";
import { requireRecordId } from "@/lib/record-id";

const MAX_FILE_BYTES = 500_000;

export type ImportCheckState = FormState & { rows?: ImportRow[] };

export async function checkClassList(
  classId: string,
  _previous: ImportCheckState,
  formData: FormData,
): Promise<ImportCheckState> {
  const file = formData.get("file");

  if (!(file instanceof File) || file.size === 0) {
    return createFileError("Choose a CSV file.");
  }

  if (file.size > MAX_FILE_BYTES) {
    return createFileError("This file is too large. Use a file under 500 KB.");
  }

  const rows = readClassList(decodeCsv(await file.arrayBuffer()));

  if (!rows) {
    return createFileError(
      "The first row needs the column names First name and Last name.",
    );
  }

  if (rows.length === 0) {
    return createFileError("This file has no students under the column names.");
  }

  if (rows.length > MAX_IMPORTED_STUDENTS) {
    return createFileError(
      `This file has ${rows.length} students. Import up to ${MAX_IMPORTED_STUDENTS} at a time.`,
    );
  }

  try {
    return {
      status: "success",
      rows: await checkRows(requireRecordId(classId), rows),
    };
  } catch (error) {
    return createAuthorizedFailedState(error);
  }
}

export async function importClassList(
  classId: string,
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const students = importedStudentsSchema.safeParse(
    readJson(String(formData.get("students"))),
  );

  if (!students.success) {
    return { status: "error", message: "Choose the file again and retry." };
  }

  let addedCount: number;

  try {
    addedCount = await saveImport(requireRecordId(classId), students.data);
  } catch (error) {
    return createAuthorizedFailedState(error, {
      409: "The class list changed. Check the file again.",
    });
  }

  refresh();
  return {
    status: "success",
    message: `${formatCount(addedCount, "student was", "students were")} added.`,
  };
}

async function checkRows(
  classId: string,
  rows: ClassListRow[],
): Promise<ImportRow[]> {
  const students = rows.map((row) => studentSchema.safeParse(row).data);
  const validStudents = students.filter((student) => student !== undefined);
  const checks =
    validStudents.length > 0 ? await checkImport(classId, validStudents) : [];
  const checksInOrder = checks.values();

  return rows.map((row, index) => ({
    ...row,
    status: students[index]
      ? (checksInOrder.next().value?.status ?? "invalid")
      : "invalid",
  }));
}

function createFileError(message: string): ImportCheckState {
  return { status: "error", fieldErrors: { file: [message] } };
}

function readJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}
