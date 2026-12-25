import {
  fitImage,
  MAX_IMAGE_HEIGHTS,
  PAGE_IMAGE_WIDTH,
  type ImageSize,
} from "@/features/document-header/services/image-size.service";
import { fitLogo } from "@/features/document-header/services/logo-size.service";
import type {
  DocumentImage,
  ImagePlacement,
} from "@/features/document-header/types/document-header.type";
import {
  MAX_IMAGE_LENGTH,
  MAX_LOGO_LENGTH,
} from "@/features/document-header/validations/document-header.validation";

const DENSITIES = [3, 2.5, 2, 1.5, 1];
const JPEG_QUALITY = 0.92;
const PAPER_COLOR = "#ffffff";

export async function createLogo(file: File): Promise<string | null> {
  const logo = await drawImage(file, {
    maxLength: MAX_LOGO_LENGTH,
    fit: fitLogo,
    draw: drawPng,
  });

  return logo?.src ?? null;
}

export function createDocumentImage(
  file: File,
  placement: ImagePlacement,
): Promise<DocumentImage | null> {
  return drawImage(file, {
    maxLength: MAX_IMAGE_LENGTH,
    fit: (size, density) =>
      fitImage(size, {
        width: Math.min(size.width, PAGE_IMAGE_WIDTH * density),
        height: Math.min(size.height, MAX_IMAGE_HEIGHTS[placement] * density),
      }),
    draw: drawJpeg,
  });
}

type Drawing = {
  maxLength: number;
  fit: (size: ImageSize, density: number) => ImageSize;
  draw: (image: ImageBitmap, size: ImageSize) => string;
};

async function drawImage(
  file: File,
  { maxLength, fit, draw }: Drawing,
): Promise<DocumentImage | null> {
  const image = await createImageBitmap(file).catch(() => null);

  if (!image) {
    return null;
  }

  for (const density of DENSITIES) {
    const size = fit(image, density);
    const src = draw(image, size);

    if (src.length <= maxLength) {
      image.close();
      return { src, ...size };
    }
  }

  image.close();
  return null;
}

function drawPng(image: ImageBitmap, size: ImageSize): string {
  return createCanvas(image, size).toDataURL("image/png");
}

function drawJpeg(image: ImageBitmap, size: ImageSize): string {
  return createCanvas(image, size, PAPER_COLOR).toDataURL(
    "image/jpeg",
    JPEG_QUALITY,
  );
}

function createCanvas(
  image: ImageBitmap,
  { width, height }: ImageSize,
  background?: string,
): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const context = canvas.getContext("2d");

  if (context) {
    if (background) {
      context.fillStyle = background;
      context.fillRect(0, 0, width, height);
    }

    context.imageSmoothingQuality = "high";
    context.drawImage(image, 0, 0, width, height);
  }

  return canvas;
}
