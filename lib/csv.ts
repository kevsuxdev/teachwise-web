const DELIMITERS = [",", ";", "\t"];
const FORMULA_START = /^[=+\-@\t\r]/;
const PLAIN_NUMBER = /^-?\d+(\.\d+)?$/;
const NEEDS_QUOTES = /[",\r\n]/;
const BYTE_ORDER_MARK = "\uFEFF";

export function decodeCsv(bytes: ArrayBuffer): string {
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    return new TextDecoder("windows-1252").decode(bytes);
  }
}

export function parseCsv(text: string): string[][] {
  const delimiter = findDelimiter(text);
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let isQuoted = false;

  for (let index = 0; index < text.length; index++) {
    const character = text[index];

    if (isQuoted) {
      if (character !== '"') {
        cell += character;
      } else if (text[index + 1] === '"') {
        cell += '"';
        index++;
      } else {
        isQuoted = false;
      }
    } else if (character === '"' && cell.trim() === "") {
      cell = "";
      isQuoted = true;
    } else if (character === delimiter) {
      row.push(cell.trim());
      cell = "";
    } else if (character === "\n" || character === "\r") {
      if (character === "\r" && text[index + 1] === "\n") {
        index++;
      }

      rows.push([...row, cell.trim()]);
      row = [];
      cell = "";
    } else {
      cell += character;
    }
  }

  if (cell || row.length > 0) {
    rows.push([...row, cell.trim()]);
  }

  return rows;
}

export type CsvRow = (string | number | null)[];

export function createCsv(rows: CsvRow[]): string {
  const lines = rows.map((row) => row.map(formatCell).join(","));

  return `${BYTE_ORDER_MARK}${lines.join("\r\n")}\r\n`;
}

function formatCell(value: string | number | null): string {
  const text = String(value ?? "");
  const isFormula = FORMULA_START.test(text) && !PLAIN_NUMBER.test(text);
  const safeText = isFormula ? `'${text}` : text;

  return NEEDS_QUOTES.test(safeText)
    ? `"${safeText.replaceAll('"', '""')}"`
    : safeText;
}

function findDelimiter(text: string): string {
  const firstLine = text.split(/\r|\n/, 1)[0];
  const counts = DELIMITERS.map(
    (delimiter) => firstLine.split(delimiter).length,
  );

  return DELIMITERS[counts.indexOf(Math.max(...counts))];
}
