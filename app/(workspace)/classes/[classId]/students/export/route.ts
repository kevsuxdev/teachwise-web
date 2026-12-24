import type { NextRequest } from "next/server";
import { getClassLabel } from "@/features/classes/services/class-label.service";
import { getClass } from "@/features/classes/services/class.service";
import { getStudents } from "@/features/students/services/student.service";
import { createCsvResponse } from "@/lib/csv-response";
import { loadEveryPage } from "@/lib/page";
import { requireRecordId } from "@/lib/record-id";
import { getToday } from "@/lib/today";

export async function GET(
  _request: NextRequest,
  { params }: RouteContext<"/classes/[classId]/students/export">,
): Promise<Response> {
  const classId = requireRecordId((await params).classId);
  const [exportedClass, pages, today] = await Promise.all([
    getClass(classId),
    loadEveryPage((page) => getStudents(classId, { page })),
    getToday(),
  ]);
  const students = pages.flatMap(({ items }) => items);

  return createCsvResponse(
    `${getClassLabel(exportedClass)} students ${today}`,
    [
      ["Last name", "First name", "Student number"],
      ...students.map(({ lastName, firstName, studentNumber }) => [
        lastName,
        firstName,
        studentNumber,
      ]),
    ],
  );
}
