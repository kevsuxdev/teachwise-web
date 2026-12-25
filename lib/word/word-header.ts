import {
  createImageXml,
  TWIPS_PER_PIXEL,
  type WordImage,
} from "@/lib/word/word-image";
import { TEXT_WIDTH } from "@/lib/word/word-styles";
import { createParagraphXml, type WordParagraph } from "@/lib/word/word-text";

const LOGO_GAP = 240;
const HEADER_GAP = 360;
const FOOTER_GAP = 240;

export type WordPagePart = { xml: string; image: WordImage | null };

type TypedWordHeader = {
  name: string;
  details: string;
  logo: WordImage | null;
};

export function createImageHeader(image: WordImage): WordPagePart {
  return { xml: createImageXml(image, { after: HEADER_GAP }), image };
}

export function createImageFooter(image: WordImage): WordPagePart {
  return { xml: createImageXml(image, { before: FOOTER_GAP }), image };
}

export function createTypedHeader({
  name,
  details,
  logo,
}: TypedWordHeader): WordPagePart {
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
        { width: sideWidth, content: createImageXml(logo) },
        { width: TEXT_WIDTH - 2 * sideWidth, content: text },
        { width: sideWidth, content: "<w:p/>" },
      ]
    : [{ width: TEXT_WIDTH, content: text }];

  return {
    xml: `<w:tbl><w:tblPr><w:tblW w:w="${TEXT_WIDTH}" w:type="dxa"/><w:tblBorders><w:bottom w:val="single" w:sz="6" w:space="0" w:color="A6A6A6"/></w:tblBorders><w:tblLayout w:type="fixed"/><w:tblCellMar><w:left w:w="0" w:type="dxa"/><w:bottom w:w="120" w:type="dxa"/><w:right w:w="0" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>${columns.map(({ width }) => `<w:gridCol w:w="${width}"/>`).join("")}</w:tblGrid><w:tr>${columns.map(({ width, content }) => `<w:tc><w:tcPr><w:tcW w:w="${width}" w:type="dxa"/><w:vAlign w:val="center"/></w:tcPr>${content}</w:tc>`).join("")}</w:tr></w:tbl><w:p/>`,
    image: logo,
  };
}
