"use client";

import { useState, type KeyboardEvent, type ReactNode } from "react";
import { BoldIcon } from "@/components/icons/bold.icon";
import { EyeIcon } from "@/components/icons/eye.icon";
import { HeadingIcon } from "@/components/icons/heading.icon";
import { ItalicIcon } from "@/components/icons/italic.icon";
import { ListIcon } from "@/components/icons/list.icon";
import { SubheadingIcon } from "@/components/icons/subheading.icon";
import { UnderlineIcon } from "@/components/icons/underline.icon";
import {
  toggleLinePrefix,
  toggleMark,
  type TextEdit,
  type TextSelection,
} from "@/lib/markdown-edit";

export type MarkdownTool = {
  label: string;
  icon: ReactNode;
  shortcut?: string;
  isHeading?: boolean;
  edit: (selection: TextSelection) => TextEdit;
};

export const MARKDOWN_TOOLS: MarkdownTool[] = [
  {
    label: "Heading",
    icon: <HeadingIcon className="size-5" />,
    isHeading: true,
    edit: (selection) => toggleLinePrefix(selection, "# "),
  },
  {
    label: "Subheading",
    icon: <SubheadingIcon className="size-5" />,
    isHeading: true,
    edit: (selection) => toggleLinePrefix(selection, "## "),
  },
  {
    label: "Bold",
    icon: <BoldIcon className="size-5" />,
    shortcut: "b",
    edit: (selection) => toggleMark(selection, "bold"),
  },
  {
    label: "Italic",
    icon: <ItalicIcon className="size-5" />,
    shortcut: "i",
    edit: (selection) => toggleMark(selection, "italic"),
  },
  {
    label: "Underline",
    icon: <UnderlineIcon className="size-5" />,
    shortcut: "u",
    edit: (selection) => toggleMark(selection, "underline"),
  },
  {
    label: "Bulleted list",
    icon: <ListIcon className="size-5" />,
    edit: (selection) => toggleLinePrefix(selection, "- "),
  },
];

const BUTTON_CLASS_NAME =
  "inline-flex h-11 min-w-9 items-center justify-center rounded-md text-muted transition-colors hover:bg-surface hover:text-foreground active:bg-surface disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-muted pointer-fine:h-8 pointer-fine:min-w-8";

type MarkdownToolbarProps = {
  label: string;
  fieldId: string;
  tools: MarkdownTool[];
  isPreview: boolean;
  onEdit: (tool: MarkdownTool) => void;
  onPreview: () => void;
};

export function MarkdownToolbar({
  label,
  fieldId,
  tools,
  isPreview,
  onEdit,
  onPreview,
}: MarkdownToolbarProps) {
  const [focusedIndex, setFocusedIndex] = useState(0);
  const tabStop = isPreview ? tools.length : focusedIndex;

  function moveFocus(event: KeyboardEvent<HTMLDivElement>) {
    const buttons = [
      ...event.currentTarget.querySelectorAll<HTMLButtonElement>(
        "button:enabled",
      ),
    ];
    const current = buttons.findIndex(
      (button) => button === document.activeElement,
    );
    const targets: Record<string, number | undefined> = {
      ArrowRight: (current + 1) % buttons.length,
      ArrowLeft: current - 1,
      Home: 0,
      End: -1,
    };
    const target = targets[event.key];

    if (target !== undefined) {
      event.preventDefault();
      buttons.at(target)?.focus();
    }
  }

  return (
    <div
      role="toolbar"
      aria-label={`Formatting for ${label}`}
      aria-controls={fieldId}
      onKeyDown={moveFocus}
      className="flex flex-wrap items-center gap-0.5 border-b border-border p-1"
    >
      {tools.map((tool, index) => (
        <button
          key={tool.label}
          type="button"
          aria-label={tool.label}
          title={
            tool.shortcut
              ? `${tool.label} (Ctrl+${tool.shortcut.toUpperCase()})`
              : tool.label
          }
          aria-keyshortcuts={
            tool.shortcut && `Control+${tool.shortcut} Meta+${tool.shortcut}`
          }
          tabIndex={index === tabStop ? 0 : -1}
          disabled={isPreview}
          onFocus={() => setFocusedIndex(index)}
          onClick={() => onEdit(tool)}
          className={BUTTON_CLASS_NAME}
        >
          {tool.icon}
        </button>
      ))}
      <button
        type="button"
        aria-pressed={isPreview}
        tabIndex={tabStop === tools.length ? 0 : -1}
        onFocus={() => setFocusedIndex(tools.length)}
        onClick={onPreview}
        className={`${BUTTON_CLASS_NAME} ml-auto gap-1.5 px-2 text-sm font-medium aria-pressed:bg-surface aria-pressed:text-link`}
      >
        <EyeIcon className="size-5" />
        <span className="sr-only @xs:not-sr-only">Preview</span>
      </button>
    </div>
  );
}
