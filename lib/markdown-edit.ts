import type { MarkName } from "@/lib/markdown";

export type TextSelection = { text: string; start: number; end: number };

export type TextEdit = {
  from: number;
  to: number;
  insert: string;
  start: number;
  end: number;
};

type Range = { start: number; end: number };
type MarkedRange = Range & { inner: string; marks: Set<MarkName> };

const LINE_PREFIX = /^(\s*)(?:[-*]\s+|#{1,6}\s+)?/;
const LIST_PREFIX = /^(\s*[-*]\s+)(.*)$/;
const OPENING_MARKS = /(?:\*{1,3}|<u>)*$/;
const CLOSING_MARKS = /^(?:\*{1,3}|<\/u>)*/;
const SELECTED_MARKS = /^((?:\*{1,3}|<u>)*)(.*?)((?:\*{1,3}|<\/u>)*)$/;
const LETTERS_BEFORE = /[\p{L}\p{N}]*$/u;
const LETTERS_AFTER = /^[\p{L}\p{N}]*/u;

export function toggleMark(selection: TextSelection, mark: MarkName): TextEdit {
  const { text } = selection;
  const ranges = getMarkRanges(selection, mark).map((range) =>
    readMarks(text, range),
  );

  if (ranges.length === 0) {
    const { opening, closing } = writeMarks(new Set([mark]));
    const caret = selection.start + opening.length;
    return {
      from: selection.start,
      to: selection.start,
      insert: opening + closing,
      start: caret,
      end: caret,
    };
  }

  const isRemoving = ranges.every(({ marks }) => marks.has(mark));
  const from = ranges[0].start;
  let insert = "";
  let copiedUntil = from;
  let start = from;
  let end = from;

  ranges.forEach((range, index) => {
    const marks = new Set(range.marks);

    if (isRemoving) {
      marks.delete(mark);
    } else {
      marks.add(mark);
    }

    const { opening, closing } = writeMarks(marks);
    insert += text.slice(copiedUntil, range.start) + opening;

    if (index === 0) {
      start = from + insert.length;
    }

    insert += range.inner;
    end = from + insert.length;
    insert += closing;
    copiedUntil = range.end;
  });

  return { from, to: copiedUntil, insert, start, end };
}

export function toggleLinePrefix(
  { text, start, end }: TextSelection,
  prefix: string,
): TextEdit {
  const from = getLineStart(text, start);
  const to = getLineEnd(
    text,
    end > start && text[end - 1] === "\n" ? end - 1 : end,
  );
  const lines = text.slice(from, to).split("\n");
  const isRemoving = lines
    .filter((line) => line.trim() || lines.length === 1)
    .every((line) => line.trimStart().startsWith(prefix));
  const changed = lines.map((line) => {
    if (!line.trim() && lines.length > 1) {
      return line;
    }

    const content = line.replace(LINE_PREFIX, "");
    return isRemoving ? content : prefix + content;
  });
  const insert = changed.join("\n");

  if (lines.length > 1) {
    return { from, to, insert, start: from, end: from + insert.length };
  }

  const shift = insert.length - lines[0].length;
  return {
    from,
    to,
    insert,
    start: Math.max(from, start + shift),
    end: Math.max(from, end + shift),
  };
}

export function continueList({
  text,
  start,
  end,
}: TextSelection): TextEdit | null {
  const lineStart = getLineStart(text, start);
  const match = LIST_PREFIX.exec(text.slice(lineStart, start));

  if (start !== end || !match) {
    return null;
  }

  const [, prefix, content] = match;

  if (content || text.slice(start, getLineEnd(text, start)).trim()) {
    const caret = start + 1 + prefix.length;
    return {
      from: start,
      to: start,
      insert: `\n${prefix}`,
      start: caret,
      end: caret,
    };
  }

  return {
    from: lineStart,
    to: start,
    insert: "",
    start: lineStart,
    end: lineStart,
  };
}

function getMarkRanges(
  { text, start, end }: TextSelection,
  mark: MarkName,
): Range[] {
  if (start === end || mark === "italic") {
    start -= LETTERS_BEFORE.exec(text.slice(0, start))?.[0].length ?? 0;
    end += LETTERS_AFTER.exec(text.slice(end))?.[0].length ?? 0;
  }

  const ranges: Range[] = [];

  for (
    let lineStart = getLineStart(text, start);
    lineStart <= end;
    lineStart = getLineEnd(text, lineStart) + 1
  ) {
    const line = text.slice(lineStart, getLineEnd(text, lineStart));
    const prefix = LINE_PREFIX.exec(line)?.[0].length ?? 0;
    const from = Math.max(start, lineStart + prefix);
    const selected = text.slice(from, Math.min(end, lineStart + line.length));

    if (selected.trim()) {
      const rangeStart = from + selected.search(/\S/);
      ranges.push({
        start: rangeStart,
        end: rangeStart + selected.trim().length,
      });
    }

    if (lineStart + line.length >= text.length) {
      break;
    }
  }

  return ranges;
}

function readMarks(text: string, range: Range): MarkedRange {
  const selected = text.slice(range.start, range.end);
  const [, leading, inner, trailing] = SELECTED_MARKS.exec(selected) ?? [];
  const plain = { ...range, inner: selected, marks: new Set<MarkName>() };

  if (!inner) {
    return plain;
  }

  const start = range.start + leading.length;
  const end = range.end - trailing.length;
  const line = text.slice(getLineStart(text, start), start);
  const content = line.slice(LINE_PREFIX.exec(line)?.[0].length ?? 0);
  const opening = OPENING_MARKS.exec(content)?.[0] ?? "";
  const closing =
    CLOSING_MARKS.exec(text.slice(end, getLineEnd(text, end)))?.[0] ?? "";
  const marks = decodeMarks(opening);
  const closingMarks = decodeMarks(closing);

  if (
    marks.size !== closingMarks.size ||
    [...marks].some((mark) => !closingMarks.has(mark))
  ) {
    return plain;
  }

  return {
    start: start - opening.length,
    end: end + closing.length,
    inner,
    marks,
  };
}

function decodeMarks(markers: string): Set<MarkName> {
  const starCount = markers.split("*").length - 1;
  const marks = new Set<MarkName>();

  if (starCount >= 2) {
    marks.add("bold");
  }

  if (starCount % 2 === 1) {
    marks.add("italic");
  }

  if (markers.includes("u>")) {
    marks.add("underline");
  }

  return marks;
}

function writeMarks(marks: Set<MarkName>): {
  opening: string;
  closing: string;
} {
  const stars =
    (marks.has("bold") ? "**" : "") + (marks.has("italic") ? "*" : "");

  return marks.has("underline")
    ? { opening: `<u>${stars}`, closing: `${stars}</u>` }
    : { opening: stars, closing: stars };
}

function getLineStart(text: string, position: number): number {
  return text.lastIndexOf("\n", position - 1) + 1;
}

function getLineEnd(text: string, position: number): number {
  const end = text.indexOf("\n", position);
  return end === -1 ? text.length : end;
}
