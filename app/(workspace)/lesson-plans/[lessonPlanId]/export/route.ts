import type { NextRequest } from "next/server";
import { createWordDownload } from "@/features/document-header/services/word-download.service";
import { createLessonPlanWord } from "@/features/lesson-plans/services/lesson-plan-word.service";
import { getLessonPlan } from "@/features/lesson-plans/services/lesson-plan.service";
import { requireRecordId } from "@/lib/record-id";

export async function GET(
  _request: NextRequest,
  { params }: RouteContext<"/lesson-plans/[lessonPlanId]/export">,
): Promise<Response> {
  const id = requireRecordId((await params).lessonPlanId);

  return createWordDownload(createLessonPlanWord(await getLessonPlan(id)));
}
