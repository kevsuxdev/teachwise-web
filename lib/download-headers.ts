const UNSAFE_IN_FILE_NAMES = /[\s\\/:*?"<>|\p{Cc}]+/gu;
const SPACE_BEFORE_EXTENSION = /\s+(?=\.\w+$)/;

export function createDownloadHeaders(
  fileName: string,
  contentType: string,
): HeadersInit {
  const safeName = fileName
    .replaceAll(UNSAFE_IN_FILE_NAMES, " ")
    .replace(SPACE_BEFORE_EXTENSION, "")
    .trim();

  return {
    "Content-Type": contentType,
    "Content-Disposition": `attachment; filename*=UTF-8''${encodeURIComponent(safeName)}`,
    "Cache-Control": "private, no-store",
  };
}
