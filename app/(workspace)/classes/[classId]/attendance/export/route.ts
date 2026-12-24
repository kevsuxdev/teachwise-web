import type { NextRequest } from "next/server";
import { createAttendanceRows } from "@/features/attendance/services/attendance-csv.service";
import { getAttendanceSheet } from "@/features/attendance/services/attendance.service";
import { getClassLabel } from "@/features/classes/services/class-label.service";
import { getClass } from "@/features/classes/services/class.service";
import { createCsvResponse } from "@/lib/csv-response";
import { requireRecordId } from "@/lib/record-id";
import { getToday } from "@/lib/today";

export async function GET(
  _request: NextRequest,
  { params }: RouteContext<"/classes/[classId]/attendance/export">,
): Promise<Response> {
  const classId = requireRecordId((await params).classId);
  const [exportedClass, sheet, today] = await Promise.all([
    getClass(classId),
    getAttendanceSheet(classId),
    getToday(),
  ]);

  return createCsvResponse(
    `${getClassLabel(exportedClass)} attendance ${today}`,
    createAttendanceRows(sheet),
  );
}
