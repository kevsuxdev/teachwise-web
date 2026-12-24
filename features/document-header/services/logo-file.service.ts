import { fitLogo } from "@/features/document-header/services/logo-size.service";
import { MAX_LOGO_LENGTH } from "@/features/document-header/validations/document-header.validation";

const DENSITIES = [3, 2, 1.5, 1];

export async function createLogo(file: File): Promise<string | null> {
  const image = await createImageBitmap(file).catch(() => null);

  if (!image) {
    return null;
  }

  const logo = DENSITIES.map((density) => drawLogo(image, density)).find(
    (drawn) => drawn.length <= MAX_LOGO_LENGTH,
  );

  image.close();
  return logo ?? null;
}

function drawLogo(image: ImageBitmap, density: number): string {
  const canvas = document.createElement("canvas");
  const { width, height } = fitLogo(image, density);
  canvas.width = width;
  canvas.height = height;

  const context = canvas.getContext("2d");

  if (context) {
    context.imageSmoothingQuality = "high";
    context.drawImage(image, 0, 0, width, height);
  }

  return canvas.toDataURL("image/png");
}
