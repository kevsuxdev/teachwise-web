import {
  fitImage,
  type ImageSize,
} from "@/features/document-header/services/image-size.service";

const MAX_WIDTH = 128;
const MAX_HEIGHT = 72;
const START_LENGTH = 32;
const WIDTH_OFFSET = 16;
const HEIGHT_OFFSET = 20;

export function getLogoSize(logo: string): ImageSize {
  const start = logo.slice(logo.indexOf(",") + 1).slice(0, START_LENGTH);
  const bytes = Uint8Array.from(atob(start), (character) =>
    character.charCodeAt(0),
  );
  const view = new DataView(bytes.buffer);

  return fitLogo({
    width: view.getUint32(WIDTH_OFFSET),
    height: view.getUint32(HEIGHT_OFFSET),
  });
}

export function fitLogo(size: ImageSize, density = 1): ImageSize {
  return fitImage(size, {
    width: MAX_WIDTH * density,
    height: MAX_HEIGHT * density,
  });
}
