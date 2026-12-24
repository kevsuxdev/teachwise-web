import "server-only";
import { createCsv, type CsvRow } from "@/lib/csv";

const UNSAFE_IN_FILE_NAMES = /[\\/:*?"<>|\p{Cc}]+/gu;

export function createCsvResponse(name: string, rows: CsvRow[]): Response {
  const fileName = `${name.replaceAll(UNSAFE_IN_FILE_NAMES, " ").trim()}.csv`;

  return new Response(createCsv(rows), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename*=UTF-8''${encodeURIComponent(fileName)}`,
      "Cache-Control": "private, no-store",
    },
  });
}
