import {
  createParagraphXml,
  escapeXml,
  type WordParagraph,
} from "@/lib/word/word-text";
import { TEXT_WIDTH } from "@/lib/word/word-styles";

const TWIPS_PER_PIXEL = 15;
const EMUS_PER_PIXEL = 9_525;
const LOGO_GAP = 240;

export type WordHeader = {
  name: string;
  details: string;
  logo: { content: Buffer; width: number; height: number } | null;
};

export function createHeaderXml({ name, details, logo }: WordHeader): string {
  const lines: WordParagraph[] = [
    { style: "HeaderName", runs: [{ text: name }] },
    ...(details
      ? [{ style: "HeaderDetails" as const, runs: [{ text: details }] }]
      : []),
  ];
  const text = lines.map(createParagraphXml).join("");
  const sideWidth = logo ? logo.width * TWIPS_PER_PIXEL + LOGO_GAP : 0;
  const columns = logo
    ? [
        { width: sideWidth, content: createLogoXml(logo, name) },
        { width: TEXT_WIDTH - 2 * sideWidth, content: text },
        { width: sideWidth, content: "<w:p/>" },
      ]
    : [{ width: TEXT_WIDTH, content: text }];

  return `<w:tbl><w:tblPr><w:tblW w:w="${TEXT_WIDTH}" w:type="dxa"/><w:tblBorders><w:bottom w:val="single" w:sz="6" w:space="0" w:color="A6A6A6"/></w:tblBorders><w:tblLayout w:type="fixed"/><w:tblCellMar><w:left w:w="0" w:type="dxa"/><w:bottom w:w="120" w:type="dxa"/><w:right w:w="0" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>${columns.map(({ width }) => `<w:gridCol w:w="${width}"/>`).join("")}</w:tblGrid><w:tr>${columns.map(({ width, content }) => `<w:tc><w:tcPr><w:tcW w:w="${width}" w:type="dxa"/><w:vAlign w:val="center"/></w:tcPr>${content}</w:tc>`).join("")}</w:tr></w:tbl><w:p/>`;
}

function createLogoXml(
  { width, height }: NonNullable<WordHeader["logo"]>,
  name: string,
): string {
  const size = `cx="${width * EMUS_PER_PIXEL}" cy="${height * EMUS_PER_PIXEL}"`;
  const description = `descr="Logo of ${escapeXml(name)}"`;

  return `<w:p><w:pPr><w:spacing w:after="0" w:line="240" w:lineRule="auto"/></w:pPr><w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent ${size}/><wp:docPr id="1" name="Logo" ${description}/><a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:nvPicPr><pic:cNvPr id="1" name="logo.png"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="rId1"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext ${size}/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r></w:p>`;
}
