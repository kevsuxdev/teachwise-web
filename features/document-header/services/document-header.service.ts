import "server-only";
import { cache } from "react";
import { z } from "zod";
import type {
  DocumentHeader,
  DocumentHeaderChanges,
  ImagePlacement,
} from "@/features/document-header/types/document-header.type";
import { getAuthorized, sendAuthorized } from "@/lib/authorized-request";

const DOCUMENT_HEADER_PATH = "/users/me/document-header";

const savedHeaderSchema: z.ZodType<DocumentHeader> = z.object({
  name: z.string(),
  details: z.string(),
  logo: z.string().nullable(),
  headerImage: createSavedImageSchema("header"),
  footerImage: createSavedImageSchema("footer"),
});

const imageContentSchema = z.object({ content: z.string() });

export const getDocumentHeader = cache((): Promise<DocumentHeader> =>
  getAuthorized(DOCUMENT_HEADER_PATH, savedHeaderSchema),
);

export async function getDocumentImageContent(
  placement: ImagePlacement,
): Promise<Buffer> {
  const { content } = await getAuthorized(
    `${DOCUMENT_HEADER_PATH}/images/${placement}`,
    imageContentSchema,
  );

  return readDataUrl(content);
}

export async function saveDocumentHeader(
  changes: DocumentHeaderChanges,
): Promise<void> {
  await sendAuthorized("put", DOCUMENT_HEADER_PATH, changes);
}

export function readDataUrl(dataUrl: string): Buffer {
  return Buffer.from(dataUrl.slice(dataUrl.indexOf(",") + 1), "base64");
}

function createSavedImageSchema(placement: ImagePlacement) {
  return z
    .object({ width: z.number(), height: z.number(), version: z.number() })
    .transform(({ version, ...size }) => ({
      ...size,
      src: `/account/document-images/${placement}?version=${version}`,
    }))
    .nullable();
}
