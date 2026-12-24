import "server-only";
import { getDocumentHeader } from "@/features/document-header/services/document-header.service";
import { getLogoSize } from "@/features/document-header/services/logo-size.service";
import type { DocumentHeader } from "@/features/document-header/types/document-header.type";
import { createDownloadHeaders } from "@/lib/download-headers";
import {
  createWordDocument,
  WORD_CONTENT_TYPE,
} from "@/lib/word/word-document";
import type { WordHeader } from "@/lib/word/word-header";
import type { WordParagraph } from "@/lib/word/word-text";

type WordDownload = {
  title: string;
  details?: string;
  paragraphs: WordParagraph[];
};

export async function createWordDownload({
  title,
  details,
  paragraphs,
}: WordDownload): Promise<Response> {
  const header = createWordHeader(await getDocumentHeader());
  const intro: WordParagraph[] = [
    { style: "Title", runs: [{ text: title }] },
    ...(details
      ? [{ style: "Subtitle" as const, runs: [{ text: details }] }]
      : []),
  ];
  const file = createWordDocument({
    title,
    header,
    paragraphs: [...intro, ...paragraphs],
  });

  return new Response(new Uint8Array(file), {
    headers: createDownloadHeaders(`${title}.docx`, WORD_CONTENT_TYPE),
  });
}

function createWordHeader({
  name,
  details,
  logo,
}: DocumentHeader): WordHeader | null {
  if (!name) {
    return null;
  }

  return {
    name,
    details,
    logo: logo
      ? {
          ...getLogoSize(logo),
          content: Buffer.from(logo.slice(logo.indexOf(",") + 1), "base64"),
        }
      : null,
  };
}
