import type { NextRequest } from "next/server";
import { getClassLabel } from "@/features/classes/services/class-label.service";
import { getClass } from "@/features/classes/services/class.service";
import { createGradebookRows } from "@/features/gradebook/services/gradebook-csv.service";
import { getGradebook } from "@/features/gradebook/services/gradebook.service";
import { createCsvResponse } from "@/lib/csv-response";
import { loadEveryPage } from "@/lib/page";
import { requireRecordId } from "@/lib/record-id";
import { getToday } from "@/lib/today";

export async function GET(
  _request: NextRequest,
  { params }: RouteContext<"/classes/[classId]/gradebook/export">,
): Promise<Response> {
  const classId = requireRecordId((await params).classId);
  const [exportedClass, pages, today] = await Promise.all([
    getClass(classId),
    loadEveryPage((page) => getGradebook(classId, page)),
    getToday(),
  ]);

  return createCsvResponse(
    `${getClassLabel(exportedClass)} grades ${today}`,
    createGradebookRows({
      ...pages[0],
      items: pages.flatMap(({ items }) => items),
    }),
  );
}
