import { notFound } from "next/navigation";
import type { NextRequest } from "next/server";
import { z } from "zod";
import { getDocumentImageContent } from "@/features/document-header/services/document-header.service";

const placementSchema = z.enum(["header", "footer"]);

export async function GET(
  _request: NextRequest,
  { params }: RouteContext<"/account/document-images/[placement]">,
): Promise<Response> {
  const placement = placementSchema.safeParse((await params).placement);

  if (!placement.success) {
    notFound();
  }

  const content = await getDocumentImageContent(placement.data);

  return new Response(new Uint8Array(content), {
    headers: {
      "Content-Type": "image/jpeg",
      "Cache-Control": "private, max-age=31536000, immutable",
    },
  });
}
