import type { NextRequest } from "next/server";
import { createWordDownload } from "@/features/document-header/services/word-download.service";
import { getMaterial } from "@/features/materials/services/material.service";
import { requireRecordId } from "@/lib/record-id";
import { createMarkdownParagraphs } from "@/lib/word/word-markdown";

export async function GET(
  _request: NextRequest,
  { params }: RouteContext<"/assistant/materials/[materialId]/export">,
): Promise<Response> {
  const id = requireRecordId((await params).materialId);
  const { title, content } = await getMaterial(id);

  return createWordDownload({
    title,
    paragraphs: createMarkdownParagraphs(content, { headingLevel: 1 }),
  });
}
