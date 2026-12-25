import type { ImagePlacement } from "@/features/document-header/types/document-header.type";

export type ImageSize = { width: number; height: number };

export const PAGE_IMAGE_WIDTH = 688;

export const MAX_IMAGE_HEIGHTS: Record<ImagePlacement, number> = {
  header: 224,
  footer: 128,
};

export function fitImage({ width, height }: ImageSize, box: ImageSize) {
  const scale = Math.min(box.width / width, box.height / height);

  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
  };
}
