import { Fragment, type ReactNode } from "react";
import {
  parseMarkdown,
  parseMarks,
  type MarkdownBlock,
  type MarkName,
} from "@/lib/markdown";

const MARK_TAGS = { bold: "strong", italic: "em", underline: "u" } as const;
const INDENT_REM = 1.25;

type MarkdownTextProps = {
  text: string;
  headingLevel?: 2 | 3;
  suffix?: ReactNode;
  className?: string;
};

export function MarkdownText({
  text,
  headingLevel,
  suffix,
  className = "",
}: MarkdownTextProps) {
  const blocks = parseMarkdown(text, headingLevel !== undefined);
  const endsWithText = blocks.at(-1)?.type === "text";

  return (
    <div className={`break-words whitespace-pre-wrap ${className}`}>
      {blocks.map((block, index) => (
        <Block
          key={index}
          block={block}
          headingLevel={headingLevel}
          suffix={endsWithText && index === blocks.length - 1 && suffix}
        />
      ))}
      {!endsWithText && suffix && <p>{suffix}</p>}
    </div>
  );
}

type BlockProps = {
  block: MarkdownBlock;
  headingLevel?: number;
  suffix: ReactNode;
};

function Block({ block, headingLevel = 2, suffix }: BlockProps) {
  if (block.type === "heading") {
    const Heading = `h${headingLevel + block.level - 1}` as "h2" | "h3" | "h4";

    return (
      <Heading
        className={`mb-1 font-semibold not-first:mt-3 print:break-after-avoid ${block.level === 1 ? "text-lg" : ""}`}
      >
        <InlineText text={block.text} />
      </Heading>
    );
  }

  if (block.type === "list") {
    return (
      <ul className="list-disc pl-5">
        {block.items.map(({ depth, text }, index) => (
          <li key={index} style={{ marginLeft: `${depth * INDENT_REM}rem` }}>
            <InlineText text={text} />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <p>
      {block.lines.map((line, index) => (
        <Fragment key={index}>
          {index > 0 && "\n"}
          <InlineText text={line} />
        </Fragment>
      ))}
      {suffix ? <> {suffix}</> : !block.lines.at(-1) && "\n"}
    </p>
  );
}

function InlineText({ text }: { text: string }) {
  return parseMarks(text).map((span, index) => (
    <Fragment key={index}>{wrapInMarks(span.text, span.marks)}</Fragment>
  ));
}

function wrapInMarks(text: string, marks: MarkName[]): ReactNode {
  return marks.reduceRight<ReactNode>((content, mark) => {
    const Tag = MARK_TAGS[mark];
    return <Tag>{content}</Tag>;
  }, text);
}
