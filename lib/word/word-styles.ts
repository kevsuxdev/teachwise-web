import type { WordStyle } from "@/lib/word/word-text";

export const PAGE_WIDTH = 11_906;
export const PAGE_HEIGHT = 16_838;
export const PAGE_MARGIN = 1_440;
export const TEXT_WIDTH = PAGE_WIDTH - 2 * PAGE_MARGIN;
export const QUESTION_INDENT = 480;

const WORD_NAMESPACE =
  'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"';
const XML_START = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
const QUESTION_LIST_ID = 2;
const BULLETS = ["•", "◦", "•", "◦"];
const COLUMN_GAP = 480;
const COLUMN_WIDTH = (TEXT_WIDTH - COLUMN_GAP) / 2;

type StyleDetails = { name: string; paragraph: string; text?: string };

const STYLES: Record<WordStyle, StyleDetails> = {
  Title: {
    name: "Title",
    paragraph: '<w:keepNext/><w:spacing w:after="120"/>',
    text: '<w:b/><w:sz w:val="36"/>',
  },
  Subtitle: {
    name: "Subtitle",
    paragraph: '<w:spacing w:after="240"/>',
    text: '<w:color w:val="595959"/>',
  },
  Heading1: createHeading(1, 28),
  Heading2: createHeading(2, 24),
  Heading3: createHeading(3, 22),
  Question: {
    name: "Question",
    paragraph: `<w:keepLines/><w:numPr><w:ilvl w:val="0"/><w:numId w:val="${QUESTION_LIST_ID}"/></w:numPr><w:spacing w:before="240" w:after="80"/>`,
  },
  Choice: {
    name: "Choice",
    paragraph: `<w:keepLines/><w:numPr><w:ilvl w:val="1"/><w:numId w:val="${QUESTION_LIST_ID}"/></w:numPr><w:spacing w:after="40"/>`,
  },
  Indented: {
    name: "Indented",
    paragraph: `<w:tabs><w:tab w:val="left" w:pos="1920"/></w:tabs><w:spacing w:after="80"/><w:ind w:left="${QUESTION_INDENT}"/>`,
  },
  AnswerLine: {
    name: "Answer Line",
    paragraph: `<w:tabs><w:tab w:val="right" w:leader="underscore" w:pos="${TEXT_WIDTH}"/></w:tabs><w:spacing w:before="160" w:after="0"/><w:ind w:left="${QUESTION_INDENT}"/>`,
  },
  FormLine: {
    name: "Form Line",
    paragraph: `<w:tabs><w:tab w:val="left" w:leader="underscore" w:pos="${COLUMN_WIDTH}"/><w:tab w:val="left" w:pos="${COLUMN_WIDTH + COLUMN_GAP}"/><w:tab w:val="right" w:leader="underscore" w:pos="${TEXT_WIDTH}"/></w:tabs><w:spacing w:after="160"/>`,
  },
  HeaderName: {
    name: "Header Name",
    paragraph: '<w:spacing w:after="20"/><w:jc w:val="center"/>',
    text: '<w:b/><w:sz w:val="28"/>',
  },
  HeaderDetails: {
    name: "Header Details",
    paragraph: '<w:spacing w:after="0"/><w:jc w:val="center"/>',
    text: '<w:color w:val="595959"/><w:sz w:val="20"/>',
  },
};

export function createStylesXml(): string {
  const styles = Object.entries(STYLES).map(
    ([id, { name, paragraph, text = "" }]) =>
      `<w:style w:type="paragraph" w:styleId="${id}"><w:name w:val="${name}"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr>${paragraph}</w:pPr><w:rPr>${text}</w:rPr></w:style>`,
  );

  return `${XML_START}<w:styles ${WORD_NAMESPACE}><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:eastAsia="Calibri" w:cs="Calibri"/><w:sz w:val="22"/><w:szCs w:val="22"/><w:lang w:val="en-US"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="120" w:line="264" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>${styles.join("")}</w:styles>`;
}

export function createNumberingXml(): string {
  const bullets = BULLETS.map((symbol, depth) =>
    createLevel(depth, "bullet", symbol, 360 * (depth + 1), 360),
  );
  const questions = [
    createLevel(0, "decimal", "%1.", QUESTION_INDENT, QUESTION_INDENT),
    createLevel(1, "upperLetter", "%2.", 2 * QUESTION_INDENT, QUESTION_INDENT),
  ];

  return `${XML_START}<w:numbering ${WORD_NAMESPACE}>${createList(0, bullets)}${createList(1, questions)}<w:num w:numId="1"><w:abstractNumId w:val="0"/></w:num><w:num w:numId="${QUESTION_LIST_ID}"><w:abstractNumId w:val="1"/></w:num></w:numbering>`;
}

function createHeading(level: number, size: number): StyleDetails {
  return {
    name: `heading ${level}`,
    paragraph: `<w:keepNext/><w:keepLines/><w:spacing w:before="240" w:after="80"/><w:outlineLvl w:val="${level - 1}"/>`,
    text: `<w:b/><w:sz w:val="${size}"/>`,
  };
}

function createList(id: number, levels: string[]): string {
  return `<w:abstractNum w:abstractNumId="${id}"><w:multiLevelType w:val="multilevel"/>${levels.join("")}</w:abstractNum>`;
}

function createLevel(
  depth: number,
  format: string,
  text: string,
  left: number,
  hanging: number,
): string {
  return `<w:lvl w:ilvl="${depth}"><w:start w:val="1"/><w:numFmt w:val="${format}"/><w:lvlText w:val="${text}"/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="${left}" w:hanging="${hanging}"/></w:pPr></w:lvl>`;
}
