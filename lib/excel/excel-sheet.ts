import { createPageXml, type ExcelPage } from "@/lib/excel/excel-page";
import { getStyleIndex, type CellStyleName } from "@/lib/excel/excel-styles";
import {
  DOCUMENT_RELATIONSHIPS,
  escapeXml,
  SCHEMAS,
  XML_START,
} from "@/lib/open-xml";

const MS_PER_DAY = 86_400_000;
const FIRST_EXCEL_DAY = Date.UTC(1899, 11, 30);
const PERCENT_DECIMALS = 6;
const LETTER_COUNT = 26;
const FIRST_LETTER = "A".charCodeAt(0);

export type ExcelValue = string | number | null;

export type ExcelColumn = {
  heading: string;
  width: number;
  format?: "text" | "number" | "percent" | "date";
};

export type ExcelSheet = {
  name: string;
  title: string;
  details: string[];
  columns: ExcelColumn[];
  rows: ExcelValue[][];
  totals?: ExcelValue[];
  frozenColumnCount?: number;
};

export function getRepeatedCells(sheet: ExcelSheet): string {
  const row = getHeadingRow(sheet);
  const { name, frozenColumnCount = 0 } = sheet;
  const rows = `'${name}'!$${row}:$${row}`;

  return frozenColumnCount > 0
    ? `'${name}'!$A:$${getColumnName(frozenColumnCount - 1)},${rows}`
    : rows;
}

export function createSheetXml(
  sheet: ExcelSheet,
  page: ExcelPage,
  hasImages: boolean,
): string {
  const { title, details, columns, rows, totals } = sheet;
  const headingRow = getHeadingRow(sheet);
  const lastCell = `${getColumnName(columns.length - 1)}${headingRow + rows.length + 1}`;
  const characterCount = columns.reduce((total, { width }) => total + width, 0);
  const content = [
    createRowXml(1, [createCellXml("A1", title, "title")]),
    ...details.map((detail, index) =>
      createRowXml(index + 2, [
        createCellXml(`A${index + 2}`, detail, "detail"),
      ]),
    ),
    createRowXml(
      headingRow,
      columns.map(({ heading, format = "text" }, index) =>
        createCellXml(
          `${getColumnName(index)}${headingRow}`,
          heading,
          format === "number" || format === "percent"
            ? "valueHeading"
            : "textHeading",
        ),
      ),
    ),
    ...rows.map((row, index) =>
      createValuesXml(headingRow + index + 1, row, columns),
    ),
    totals &&
      createValuesXml(headingRow + rows.length + 1, totals, columns, true),
  ];

  return `${XML_START}<worksheet xmlns="${SCHEMAS}/spreadsheetml/2006/main" xmlns:r="${DOCUMENT_RELATIONSHIPS}"><sheetPr><pageSetUpPr fitToPage="1"/></sheetPr>${createViewXml(sheet)}<sheetFormatPr defaultRowHeight="15"/><cols>${columns.map(({ width }, index) => `<col min="${index + 1}" max="${index + 1}" width="${width}" customWidth="1"/>`).join("")}</cols><sheetData>${content.filter(Boolean).join("")}</sheetData>${createPageXml(page, characterCount)}<ignoredErrors><ignoredError sqref="A1:${lastCell}" numberStoredAsText="1"/></ignoredErrors>${hasImages ? '<legacyDrawingHF r:id="rId1"/>' : ""}</worksheet>`;
}

function getHeadingRow({ details }: ExcelSheet): number {
  return details.length + 3;
}

function createViewXml(sheet: ExcelSheet): string {
  const { frozenColumnCount = 0 } = sheet;
  const headingRow = getHeadingRow(sheet);
  const firstCell = `${getColumnName(frozenColumnCount)}${headingRow + 1}`;
  const columns = frozenColumnCount > 0 ? ` xSplit="${frozenColumnCount}"` : "";
  const pane = frozenColumnCount > 0 ? "bottomRight" : "bottomLeft";

  return `<sheetViews><sheetView showGridLines="0" workbookViewId="0"><pane${columns} ySplit="${headingRow}" topLeftCell="${firstCell}" activePane="${pane}" state="frozen"/><selection pane="${pane}" activeCell="${firstCell}" sqref="${firstCell}"/></sheetView></sheetViews>`;
}

function createValuesXml(
  row: number,
  values: ExcelValue[],
  columns: ExcelColumn[],
  isTotal = false,
): string {
  return createRowXml(
    row,
    columns.map(({ format = "text" }, index) =>
      createCellXml(
        `${getColumnName(index)}${row}`,
        convertValue(values[index] ?? null, format),
        isTotal ? `${format}Total` : format,
      ),
    ),
  );
}

function convertValue(
  value: ExcelValue,
  format: NonNullable<ExcelColumn["format"]>,
): ExcelValue {
  if (format === "percent" && typeof value === "number") {
    return Number((value / 100).toFixed(PERCENT_DECIMALS));
  }

  if (format === "date" && typeof value === "string") {
    return Math.round((Date.parse(value) - FIRST_EXCEL_DAY) / MS_PER_DAY);
  }

  return value;
}

function createRowXml(row: number, cells: string[]): string {
  return `<row r="${row}">${cells.join("")}</row>`;
}

function createCellXml(
  cell: string,
  value: ExcelValue,
  style: CellStyleName,
): string {
  const start = `<c r="${cell}" s="${getStyleIndex(style)}"`;

  if (value === null || value === "") {
    return `${start}/>`;
  }

  return typeof value === "number"
    ? `${start}><v>${value}</v></c>`
    : `${start} t="inlineStr"><is><t xml:space="preserve">${escapeXml(value)}</t></is></c>`;
}

function getColumnName(index: number): string {
  const letter = String.fromCharCode(FIRST_LETTER + (index % LETTER_COUNT));

  return index < LETTER_COUNT
    ? letter
    : getColumnName(Math.floor(index / LETTER_COUNT) - 1) + letter;
}
