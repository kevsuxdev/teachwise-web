import type { NextRequest } from "next/server";
import { getClassLabel } from "@/features/classes/services/class-label.service";
import { getClass } from "@/features/classes/services/class.service";
import { createExcelDownload } from "@/features/document-header/services/excel-download.service";
import { getGradebook } from "@/features/gradebook/services/gradebook.service";
import { createClassResultsSheets } from "@/features/reports/services/class-results-excel.service";
import { getClassReport } from "@/features/reports/services/report.service";
import { loadEveryPage } from "@/lib/page";
import { requireRecordId } from "@/lib/record-id";
import { getToday } from "@/lib/today";

export async function GET(
  _request: NextRequest,
  { params }: RouteContext<"/classes/[classId]/export">,
): Promise<Response> {
  const classId = requireRecordId((await params).classId);
  const [exportedClass, pages, report, today] = await Promise.all([
    getClass(classId),
    loadEveryPage((page) => getGradebook(classId, page)),
    getClassReport(classId),
    getToday(),
  ]);

  return createExcelDownload({
    name: `${getClassLabel(exportedClass)} scores and results ${today}`,
    isLandscape: true,
    sheets: createClassResultsSheets({
      exportedClass,
      gradebook: { ...pages[0], items: pages.flatMap(({ items }) => items) },
      report,
    }),
  });
}
