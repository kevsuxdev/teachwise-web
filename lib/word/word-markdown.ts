import { parseMarkdown, parseMarks } from "@/lib/markdown";
import type { WordParagraph, WordRun, WordStyle } from "@/lib/word/word-text";

type MarkdownOptions = {
  headingLevel?: 1 | 2;
  style?: WordStyle;
  bulletIndent?: number;
};

export function createMarkdownParagraphs(
  text: string,
  { headingLevel, style, bulletIndent = 0 }: MarkdownOptions = {},
): WordParagraph[] {
  return parseMarkdown(text, headingLevel !== undefined).flatMap(
    (block): WordParagraph[] => {
      if (block.type === "heading") {
        const level = (headingLevel ?? 1) + block.level - 1;
        return [
          {
            style: `Heading${level}` as WordStyle,
            runs: parseMarks(block.text),
          },
        ];
      }

      if (block.type === "list") {
        return block.items.map(({ depth, text: item }) => ({
          bullet: { depth, indent: bulletIndent },
          runs: parseMarks(item),
        }));
      }

      return groupLines(block.lines).map((lines) => ({
        style,
        runs: createLineRuns(lines),
      }));
    },
  );
}

function groupLines(lines: string[]): string[][] {
  const groups: string[][] = [[]];

  for (const line of lines) {
    if (line.trim()) {
      groups.at(-1)?.push(line);
    } else {
      groups.push([]);
    }
  }

  return groups.filter((group) => group.length > 0);
}

function createLineRuns(lines: string[]): WordRun[] {
  return lines.flatMap((line, index) => [
    ...(index > 0 ? [{ text: "\n" }] : []),
    ...parseMarks(line),
  ]);
}
