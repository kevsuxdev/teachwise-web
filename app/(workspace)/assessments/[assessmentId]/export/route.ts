import type { NextRequest } from "next/server";
import { createAssessmentSheet } from "@/features/assessments/services/assessment-excel.service";
import {
  getAssessment,
  getScores,
} from "@/features/assessments/services/assessment.service";
import { getClassLabel } from "@/features/classes/services/class-label.service";
import { createExcelDownload } from "@/features/document-header/services/excel-download.service";
import { getClassReport } from "@/features/reports/services/report.service";
import { loadEveryPage } from "@/lib/page";
import { requireRecordId } from "@/lib/record-id";
import { getToday } from "@/lib/today";

export async function GET(
  _request: NextRequest,
  { params }: RouteContext<"/assessments/[assessmentId]/export">,
): Promise<Response> {
  const id = requireRecordId((await params).assessmentId);
  const [assessment, pages, today] = await Promise.all([
    getAssessment(id),
    loadEveryPage((page) => getScores(id, page)),
    getToday(),
  ]);
  const report = await getClassReport(assessment.class.id);

  return createExcelDownload({
    name: `${assessment.title} scores, ${getClassLabel(assessment.class)} ${today}`,
    sheets: [
      createAssessmentSheet({
        assessment,
        scores: pages.flatMap(({ items }) => items),
        report,
      }),
    ],
  });
}
