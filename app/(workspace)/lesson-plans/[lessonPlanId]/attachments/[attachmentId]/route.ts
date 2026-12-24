import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { getAttachmentUrl } from "@/features/lesson-plans/services/lesson-attachment.service";
import { requireRecordId } from "@/lib/record-id";

export async function GET(
  _request: NextRequest,
  {
    params,
  }: RouteContext<"/lesson-plans/[lessonPlanId]/attachments/[attachmentId]">,
): Promise<Response> {
  const { lessonPlanId, attachmentId } = await params;

  redirect(
    await getAttachmentUrl(
      requireRecordId(lessonPlanId),
      requireRecordId(attachmentId),
    ),
  );
}
