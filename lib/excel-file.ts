const EXCEL_START = "PK\x03\x04";
const OLD_EXCEL_START = "\xD0\xCF\x11\xE0";

export async function isExcelFile(file: File): Promise<boolean> {
  const bytes = await file.slice(0, EXCEL_START.length).arrayBuffer();
  const start = String.fromCharCode(...new Uint8Array(bytes));

  return start === EXCEL_START || start === OLD_EXCEL_START;
}

export async function convertExcelToCsv(file: File): Promise<File> {
  if (!(await isExcelFile(file))) {
    return file;
  }

  try {
    const { readSheet } =
      await import("read-excel-file/universal-single-thread");
    const rows = await readSheet(file);
    const lines = rows.map((row) => `${row.map(formatCell).join(",")}\n`);

    return new File([...lines, "\n"], file.name, { type: "text/csv" });
  } catch {
    return file;
  }
}

function formatCell(value: unknown): string {
  const text =
    value instanceof Date
      ? value.toISOString().slice(0, 10)
      : String(value ?? "");

  return `"${text.replaceAll('"', '""')}"`;
}
