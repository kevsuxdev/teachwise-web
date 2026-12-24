import "server-only";
import { createCsv, type CsvRow } from "@/lib/csv";
import { createDownloadHeaders } from "@/lib/download-headers";

export function createCsvResponse(name: string, rows: CsvRow[]): Response {
  return new Response(createCsv(rows), {
    headers: createDownloadHeaders(`${name}.csv`, "text/csv; charset=utf-8"),
  });
}
