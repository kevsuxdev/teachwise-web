import type { MarkName } from "@/lib/markdown";

export type WordStyle =
  | "Title"
  | "Subtitle"
  | "Heading1"
  | "Heading2"
  | "Heading3"
  | "Question"
  | "Choice"
  | "Indented"
  | "AnswerLine"
  | "FormLine"
  | "HeaderName"
  | "HeaderDetails";

export type WordRun = {
  text: string;
  marks?: MarkName[];
  isMuted?: boolean;
};

export type WordParagraph = {
  runs: WordRun[];
  style?: WordStyle;
  bullet?: { depth: number; indent: number };
  keepsWithNext?: boolean;
};

const BULLET_INDENT = 360;
const BULLET_LIST_ID = 1;
const MUTED_COLOR = "595959";
const NOT_ALLOWED_IN_XML = /(?![\t\n\r])\p{Cc}|[\ufffe\uffff]/gu;
const XML_SYMBOLS: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
};

export function escapeXml(text: string): string {
  return text
    .replace(NOT_ALLOWED_IN_XML, "")
    .replace(/[&<>"]/g, (symbol) => XML_SYMBOLS[symbol]);
}

export function createParagraphXml({
  runs,
  style,
  bullet,
  keepsWithNext,
}: WordParagraph): string {
  const properties = [
    style && `<w:pStyle w:val="${style}"/>`,
    keepsWithNext && "<w:keepNext/>",
    bullet && createBulletXml(bullet),
  ]
    .filter(Boolean)
    .join("");

  return `<w:p><w:pPr>${properties}</w:pPr>${runs.map(createRunXml).join("")}</w:p>`;
}

function createBulletXml({
  depth,
  indent,
}: NonNullable<WordParagraph["bullet"]>): string {
  const left = indent + (depth + 1) * BULLET_INDENT;

  return `<w:numPr><w:ilvl w:val="${depth}"/><w:numId w:val="${BULLET_LIST_ID}"/></w:numPr><w:spacing w:after="40"/><w:ind w:left="${left}" w:hanging="${BULLET_INDENT}"/>`;
}

function createRunXml({ text, marks = [], isMuted }: WordRun): string {
  const properties = [
    marks.includes("bold") && "<w:b/>",
    marks.includes("italic") && "<w:i/>",
    isMuted && `<w:color w:val="${MUTED_COLOR}"/><w:sz w:val="20"/>`,
    marks.includes("underline") && '<w:u w:val="single"/>',
  ]
    .filter(Boolean)
    .join("");
  const content = text
    .split(/(\r?\n|\t)/)
    .map((part) => {
      if (part === "\t") {
        return "<w:tab/>";
      }

      return /^\r?\n$/.test(part)
        ? "<w:br/>"
        : part && `<w:t xml:space="preserve">${escapeXml(part)}</w:t>`;
    })
    .join("");

  return `<w:r><w:rPr>${properties}</w:rPr>${content}</w:r>`;
}
