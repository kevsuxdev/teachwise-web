import { escapeXml } from "@/lib/open-xml";

const PIXELS_PER_INCH = 96;
const POINTS_PER_PIXEL = 0.75;
const SMALLEST_PAPER = { short: 8.27, long: 11 };
const CHARACTERS_PER_PAGE = { portrait: 140, landscape: 220 };
const SIDE_MARGIN = 0.5;
const EDGE = 0.3;
const GAP = 0.2;
const EMPTY_MARGIN = 0.6;
const LINE_HEIGHT = 20;
const MAX_TEXT_LENGTH = 200;
const SHAPES_PER_SHEET = 1024;
const PICTURE_FORMULAS = [
  "if lineDrawn pixelLineWidth 0",
  "sum @0 1 0",
  "sum 0 0 @1",
  "prod @2 1 2",
  "prod @3 21600 pixelWidth",
  "prod @3 21600 pixelHeight",
  "sum @0 0 1",
  "prod @6 1 2",
  "prod @7 21600 pixelWidth",
  "sum @8 21600 0",
  "prod @7 21600 pixelHeight",
  "sum @10 21600 0",
];
const PICTURE_TYPE = `<v:shapetype id="_x0000_t75" coordsize="21600,21600" o:spt="75" o:preferrelative="t" path="m@4@5l@4@11@9@11@9@5xe" filled="f" stroked="f"><v:stroke joinstyle="miter"/><v:formulas>${PICTURE_FORMULAS.map((formula) => `<v:f eqn="${formula}"/>`).join("")}</v:formulas><v:path o:extrusionok="f" gradientshapeok="t" o:connecttype="rect"/><o:lock v:ext="edit" aspectratio="t"/></v:shapetype>`;

export type ExcelImage = {
  fileName: string;
  content: Buffer;
  width: number;
  height: number;
};

export type ExcelPagePart = {
  title?: string;
  details?: string;
  image: ExcelImage | null;
};

export type ExcelPage = {
  isLandscape: boolean;
  header: ExcelPagePart | null;
  footer: ExcelPagePart | null;
};

export function getPrintableWidth(isLandscape: boolean): number {
  const paperWidth = isLandscape ? SMALLEST_PAPER.long : SMALLEST_PAPER.short;

  return Math.floor((paperWidth - 2 * SIDE_MARGIN) * PIXELS_PER_INCH);
}

export function getPageImages({ header, footer }: ExcelPage): ExcelImage[] {
  return [header?.image, footer?.image].filter((image) => image != null);
}

export function createPageXml(
  { isLandscape, header, footer }: ExcelPage,
  characterCount: number,
): string {
  const orientation = isLandscape ? "landscape" : "portrait";
  const pagesWide = Math.ceil(
    characterCount / CHARACTERS_PER_PAGE[orientation],
  );
  const parts = [
    header && `<oddHeader>${createPartText(header)}</oddHeader>`,
    footer && `<oddFooter>${createPartText(footer)}</oddFooter>`,
  ].filter(Boolean);

  return `<pageMargins left="${SIDE_MARGIN}" right="${SIDE_MARGIN}" top="${getMargin(header)}" bottom="${getMargin(footer)}" header="${EDGE}" footer="${EDGE}"/><pageSetup paperSize="9" orientation="${orientation}" fitToWidth="${pagesWide}" fitToHeight="0"/>${parts.length > 0 ? `<headerFooter scaleWithDoc="0">${parts.join("")}</headerFooter>` : ""}`;
}

export function createPageImagesXml(
  { header, footer }: ExcelPage,
  sheetNumber: number,
): string {
  const shapes = [
    header?.image && {
      image: header.image,
      position: header.title ? "LH" : "CH",
    },
    footer?.image && { image: footer.image, position: "CF" },
  ].filter((shape) => shape != null);

  return `<xml xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel"><o:shapelayout v:ext="edit"><o:idmap v:ext="edit" data="${sheetNumber}"/></o:shapelayout>${PICTURE_TYPE}${shapes
    .map(
      ({ image, position }, index) =>
        `<v:shape id="${position}" o:spid="_x0000_s${sheetNumber * SHAPES_PER_SHEET + index + 1}" type="#_x0000_t75" style="position:absolute;margin-left:0;margin-top:0;width:${image.width * POINTS_PER_PIXEL}pt;height:${image.height * POINTS_PER_PIXEL}pt;z-index:${index + 1}"><v:imagedata o:relid="rId${index + 1}" o:title="${image.fileName}"/><o:lock v:ext="edit" rotation="t"/></v:shape>`,
    )
    .join("")}</xml>`;
}

function createPartText({ title, details, image }: ExcelPagePart): string {
  if (!title) {
    return "&amp;C&amp;G";
  }

  const name = escapePageText(title, MAX_TEXT_LENGTH);
  const lines = escapePageText(details ?? "", MAX_TEXT_LENGTH - name.length);
  const text = `&"-,Bold"&14 ${name}${lines && `\n&"-,Regular"&10 ${lines}`}`;

  return escapeXml(`${image ? "&L&G" : ""}&C${text}`);
}

function escapePageText(text: string, maxLength: number): string {
  const escaped = text.replaceAll("\r", "").replaceAll("&", "&&");

  return escaped.length > maxLength
    ? escapePageText(text.slice(0, -1), maxLength)
    : escaped;
}

function getMargin(part: ExcelPagePart | null): number {
  if (!part) {
    return EMPTY_MARGIN;
  }

  const lines = [part.title, ...(part.details?.split("\n") ?? [])];
  const textHeight = part.title
    ? lines.filter(Boolean).length * LINE_HEIGHT
    : 0;
  const height = Math.max(textHeight, part.image?.height ?? 0);

  return Number((EDGE + height / PIXELS_PER_INCH + GAP).toFixed(2));
}
