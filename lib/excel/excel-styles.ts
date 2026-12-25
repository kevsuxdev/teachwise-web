import { SCHEMAS, XML_START } from "@/lib/open-xml";

const PERCENT_FORMAT = 10;
const DATE_FORMAT = 164;

const FONTS = [
  '<font><sz val="11"/><name val="Calibri"/><family val="2"/></font>',
  '<font><b/><sz val="11"/><name val="Calibri"/><family val="2"/></font>',
  '<font><b/><sz val="16"/><name val="Calibri"/><family val="2"/></font>',
  '<font><sz val="11"/><color rgb="FF595959"/><name val="Calibri"/><family val="2"/></font>',
];
const FILLS = [
  '<fill><patternFill patternType="none"/></fill>',
  '<fill><patternFill patternType="gray125"/></fill>',
  '<fill><patternFill patternType="solid"><fgColor rgb="FFE8EFFB"/></patternFill></fill>',
];
const LINE = '<color rgb="FFA6A6A6"/>';
const BORDERS = [
  "<border><left/><right/><top/><bottom/><diagonal/></border>",
  `<border><left/><right/><top/><bottom style="thin">${LINE}</bottom><diagonal/></border>`,
  `<border><left/><right/><top style="thin">${LINE}</top><bottom/><diagonal/></border>`,
];

type CellStyle = {
  font?: number;
  fill?: number;
  border?: number;
  format?: number;
  isRight?: boolean;
  isIndented?: boolean;
  isWrapped?: boolean;
};

const CELL: CellStyle = { isIndented: true };
const HEADING: CellStyle = {
  ...CELL,
  font: 1,
  fill: 2,
  border: 1,
  isWrapped: true,
};
const TOTAL: CellStyle = { ...CELL, font: 1, border: 2 };

const CELL_STYLES = {
  normal: {},
  title: { font: 2 },
  detail: { font: 3 },
  textHeading: HEADING,
  valueHeading: { ...HEADING, isRight: true },
  text: CELL,
  date: { ...CELL, format: DATE_FORMAT },
  number: { ...CELL, isRight: true },
  percent: { ...CELL, format: PERCENT_FORMAT, isRight: true },
  textTotal: TOTAL,
  dateTotal: TOTAL,
  numberTotal: { ...TOTAL, isRight: true },
  percentTotal: { ...TOTAL, format: PERCENT_FORMAT, isRight: true },
} satisfies Record<string, CellStyle>;

export type CellStyleName = keyof typeof CELL_STYLES;

const STYLE_NAMES = Object.keys(CELL_STYLES);

export function getStyleIndex(name: CellStyleName): number {
  return STYLE_NAMES.indexOf(name);
}

export function createStylesXml(): string {
  const formats = Object.values<CellStyle>(CELL_STYLES).map(createFormatXml);

  return `${XML_START}<styleSheet xmlns="${SCHEMAS}/spreadsheetml/2006/main"><numFmts count="1"><numFmt numFmtId="${DATE_FORMAT}" formatCode="mmm\\ d\\,\\ yyyy"/></numFmts>${createListXml("fonts", FONTS)}${createListXml("fills", FILLS)}${createListXml("borders", BORDERS)}<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>${createListXml("cellXfs", formats)}<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;
}

function createFormatXml({
  font = 0,
  fill = 0,
  border = 0,
  format = 0,
  isRight,
  isIndented,
  isWrapped,
}: CellStyle): string {
  return `<xf numFmtId="${format}" fontId="${font}" fillId="${fill}" borderId="${border}" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="${isRight ? "right" : "left"}"${isIndented ? ' indent="1"' : ""}${isWrapped ? ' wrapText="1"' : ""}/></xf>`;
}

function createListXml(name: string, items: string[]): string {
  return `<${name} count="${items.length}">${items.join("")}</${name}>`;
}
