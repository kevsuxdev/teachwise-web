import type { NextRequest } from "next/server";
import { getClassLabel } from "@/features/classes/services/class-label.service";
import { getClass } from "@/features/classes/services/class.service";
import {
  createAssessmentRows,
  createStudentRows,
} from "@/features/reports/services/report-csv.service";
import { getClassReport } from "@/features/reports/services/report.service";
import { createCsvResponse } from "@/lib/csv-response";
import { requireRecordId } from "@/lib/record-id";
import { getToday } from "@/lib/today";

export async function GET(
  request: NextRequest,
  { params }: RouteContext<"/classes/[classId]/reports/export">,
): Promise<Response> {
  const classId = requireRecordId((await params).classId);
  const isOfAssessments =
    request.nextUrl.searchParams.get("of") === "assessments";
  const [exportedClass, report, today] = await Promise.all([
    getClass(classId),
    getClassReport(classId),
    getToday(),
  ]);

  return createCsvResponse(
    `${getClassLabel(exportedClass)} ${isOfAssessments ? "assessment" : "student"} results ${today}`,
    isOfAssessments ? createAssessmentRows(report) : createStudentRows(report),
  );
}
