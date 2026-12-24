import { redirect } from "next/navigation";
import type { NextRequest } from "next/server";
import { getFileUrl } from "@/features/resources/services/resource.service";
import { requireRecordId } from "@/lib/record-id";

export async function GET(
  request: NextRequest,
  { params }: RouteContext<"/resources/[resourceId]/file">,
): Promise<Response> {
  const id = requireRecordId((await params).resourceId);
  const isPreview = request.nextUrl.searchParams.get("use") === "preview";

  redirect(await getFileUrl(id, isPreview ? "preview" : "download"));
}
