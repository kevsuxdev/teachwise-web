const UNSAFE_IN_FILE_NAMES = /[\\/:*?"<>|\p{Cc}]+/gu;

export function createDownloadHeaders(
  fileName: string,
  contentType: string,
): HeadersInit {
  const safeName = fileName.replaceAll(UNSAFE_IN_FILE_NAMES, " ").trim();

  return {
    "Content-Type": contentType,
    "Content-Disposition": `attachment; filename*=UTF-8''${encodeURIComponent(safeName)}`,
    "Cache-Control": "private, no-store",
  };
}
