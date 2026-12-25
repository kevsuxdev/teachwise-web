import "server-only";
import {
  getDocumentHeader,
  getDocumentImageContent,
  readDataUrl,
} from "@/features/document-header/services/document-header.service";
import {
  fitImage,
  MAX_IMAGE_HEIGHTS,
} from "@/features/document-header/services/image-size.service";
import { getLogoSize } from "@/features/document-header/services/logo-size.service";
import type {
  DocumentHeader,
  DocumentImage,
  ImagePlacement,
} from "@/features/document-header/types/document-header.type";
import { createDownloadHeaders } from "@/lib/download-headers";
import {
  createWordDocument,
  WORD_CONTENT_TYPE,
} from "@/lib/word/word-document";
import {
  createImageFooter,
  createImageHeader,
  createTypedHeader,
  type WordPagePart,
} from "@/lib/word/word-header";
import { TWIPS_PER_PIXEL, type WordImage } from "@/lib/word/word-image";
import { TEXT_WIDTH } from "@/lib/word/word-styles";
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
  const documentHeader = await getDocumentHeader();
  const [header, footer] = await Promise.all([
    createWordHeader(documentHeader),
    createWordFooter(documentHeader),
  ]);
  const intro: WordParagraph[] = [
    { style: "Title", runs: [{ text: title }] },
    ...(details
      ? [{ style: "Subtitle" as const, runs: [{ text: details }] }]
      : []),
  ];
  const file = createWordDocument({
    title,
    header,
    footer,
    paragraphs: [...intro, ...paragraphs],
  });

  return new Response(new Uint8Array(file), {
    headers: createDownloadHeaders(`${title}.docx`, WORD_CONTENT_TYPE),
  });
}

async function createWordHeader({
  name,
  details,
  logo,
  headerImage,
}: DocumentHeader): Promise<WordPagePart | null> {
  if (headerImage) {
    return createImageHeader(await createWordImage(headerImage, "header"));
  }

  if (!name) {
    return null;
  }

  return createTypedHeader({
    name,
    details,
    logo: logo
      ? {
          ...getLogoSize(logo),
          fileName: "logo.png",
          description: `Logo of ${name}`,
          content: readDataUrl(logo),
        }
      : null,
  });
}

async function createWordFooter({
  footerImage,
}: DocumentHeader): Promise<WordPagePart | null> {
  return (
    footerImage &&
    createImageFooter(await createWordImage(footerImage, "footer"))
  );
}

async function createWordImage(
  image: DocumentImage,
  placement: ImagePlacement,
): Promise<WordImage> {
  return {
    ...fitImage(image, {
      width: TEXT_WIDTH / TWIPS_PER_PIXEL,
      height: MAX_IMAGE_HEIGHTS[placement],
    }),
    fileName: `${placement}.jpg`,
    description: `Document ${placement}`,
    content: await getDocumentImageContent(placement),
  };
}
