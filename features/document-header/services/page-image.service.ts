import "server-only";
import { getDocumentImageContent } from "@/features/document-header/services/document-header.service";
import {
  fitImage,
  MAX_IMAGE_HEIGHTS,
} from "@/features/document-header/services/image-size.service";
import type {
  DocumentImage,
  ImagePlacement,
} from "@/features/document-header/types/document-header.type";

export async function loadPageImage(
  image: DocumentImage,
  placement: ImagePlacement,
  pageWidth: number,
) {
  return {
    ...fitImage(image, {
      width: pageWidth,
      height: MAX_IMAGE_HEIGHTS[placement],
    }),
    fileName: `${placement}.jpg`,
    content: await getDocumentImageContent(placement),
  };
}
