import "server-only";
import { cache } from "react";
import { z } from "zod";
import type { DocumentHeader } from "@/features/document-header/types/document-header.type";
import { getAuthorized, sendAuthorized } from "@/lib/authorized-request";

const DOCUMENT_HEADER_PATH = "/users/me/document-header";

const savedHeaderSchema: z.ZodType<DocumentHeader> = z.object({
  name: z.string(),
  details: z.string(),
  logo: z.string().nullable(),
});

export const getDocumentHeader = cache((): Promise<DocumentHeader> =>
  getAuthorized(DOCUMENT_HEADER_PATH, savedHeaderSchema),
);

export async function saveDocumentHeader(
  header: DocumentHeader,
): Promise<void> {
  await sendAuthorized("put", DOCUMENT_HEADER_PATH, header);
}
