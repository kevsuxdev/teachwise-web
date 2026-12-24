const MAX_WIDTH = 128;
const MAX_HEIGHT = 72;
const START_LENGTH = 32;
const WIDTH_OFFSET = 16;
const HEIGHT_OFFSET = 20;

export type LogoSize = { width: number; height: number };

export function getLogoSize(logo: string): LogoSize {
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

export function fitLogo({ width, height }: LogoSize, density = 1): LogoSize {
  const scale = Math.min(
    (MAX_WIDTH * density) / width,
    (MAX_HEIGHT * density) / height,
  );

  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
  };
}
