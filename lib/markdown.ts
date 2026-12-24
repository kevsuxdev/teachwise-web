export type MarkName = "bold" | "italic" | "underline";

export type TextSpan = { text: string; marks: MarkName[] };

export type MarkdownBlock =
  | { type: "text"; lines: string[] }
  | { type: "heading"; level: 1 | 2; text: string }
  | { type: "list"; items: { depth: number; text: string }[] };

const HEADING_PATTERN = /^(#{1,6})\s+(\S.*)$/;
const BULLET_PATTERN = /^(\s*)[-*]\s+(\S.*)$/;
const SPACES_PER_DEPTH = 2;
const MAX_DEPTH = 3;

const MARK_PATTERN =
  /<u>(.+?)<\/u>|\*\*\*(?=\S)(.+?)(?<=\S)\*\*\*|\*\*(?=\S)(.+?)(?<=\S)\*\*(?!\*)|\*(?=[^\s*])(.+?)(?<=[^\s*])\*(?!\*)/g;
const WORD_CHARACTER = /[\p{L}\p{N}]/u;
const ONLY_LETTERS = /^\p{L}+$/u;

export function parseMarkdown(
  text: string,
  hasHeadings: boolean,
): MarkdownBlock[] {
  const blocks: MarkdownBlock[] = [];

  for (const line of text.split(/\r?\n/)) {
    const last = blocks.at(-1);
    const heading = hasHeadings ? HEADING_PATTERN.exec(line) : null;
    const bullet = BULLET_PATTERN.exec(line);

    if (heading) {
      const level = heading[1].length === 1 ? 1 : 2;
      blocks.push({ type: "heading", level, text: heading[2] });
    } else if (bullet) {
      const depth = Math.floor(bullet[1].length / SPACES_PER_DEPTH);
      const item = { depth: Math.min(depth, MAX_DEPTH), text: bullet[2] };

      if (last?.type === "list") {
        last.items.push(item);
      } else {
        blocks.push({ type: "list", items: [item] });
      }
    } else if (last?.type === "text") {
      last.lines.push(line);
    } else {
      blocks.push({ type: "text", lines: [line] });
    }
  }

  return blocks;
}

export function parseMarks(text: string, marks: MarkName[] = []): TextSpan[] {
  const spans: TextSpan[] = [];
  const pattern = new RegExp(MARK_PATTERN);
  let shownUntil = 0;

  for (let match = pattern.exec(text); match; match = pattern.exec(text)) {
    const [whole, underline, both, bold, italic] = match;
    const inner = underline ?? both ?? bold ?? italic;
    const markerLength = whole.indexOf(inner);

    if (!underline && isTypedSymbol(text, match, inner, !italic)) {
      pattern.lastIndex = match.index + markerLength;
      continue;
    }

    if (match.index > shownUntil) {
      spans.push({ text: text.slice(shownUntil, match.index), marks });
    }

    const added: MarkName[] = underline
      ? ["underline"]
      : both
        ? ["bold", "italic"]
        : [bold ? "bold" : "italic"];

    spans.push(...parseMarks(inner, [...marks, ...added]));
    shownUntil = match.index + whole.length;
  }

  if (shownUntil < text.length) {
    spans.push({ text: text.slice(shownUntil), marks });
  }

  return spans;
}

export function getPlainText(text: string): string {
  return text
    .split(/\r?\n/)
    .map((line) => {
      const bullet = BULLET_PATTERN.exec(line);
      const shown = bullet ? `${bullet[1]}• ${bullet[2]}` : line;
      return parseMarks(shown)
        .map((span) => span.text)
        .join("");
    })
    .join("\n");
}

function isTypedSymbol(
  text: string,
  match: RegExpExecArray,
  inner: string,
  canSplitWords: boolean,
): boolean {
  if (!inner.replace(/[\s*]/g, "")) {
    return true;
  }

  const before = text[match.index - 1] ?? "";
  const after = text[match.index + match[0].length] ?? "";

  if (!WORD_CHARACTER.test(before + after) && !/[)\]]/.test(before)) {
    return false;
  }

  return (
    !canSplitWords || !ONLY_LETTERS.test(inner) || /\d/.test(before + after)
  );
}
