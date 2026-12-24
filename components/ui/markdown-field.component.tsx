"use client";

import {
  useId,
  useRef,
  useState,
  type ComponentProps,
  type KeyboardEvent,
} from "react";
import { FormField } from "@/components/ui/form-field.component";
import { MarkdownText } from "@/components/ui/markdown-text.component";
import {
  MARKDOWN_TOOLS,
  MarkdownToolbar,
  type MarkdownTool,
} from "@/components/ui/markdown-toolbar.component";
import {
  continueList,
  type TextEdit,
  type TextSelection,
} from "@/lib/markdown-edit";

type MarkdownFieldProps = Omit<ComponentProps<"textarea">, "id" | "ref"> & {
  label: string;
  name: string;
  hint?: string;
  errors?: string[];
  hasHeadings?: boolean;
};

export function MarkdownField({
  label,
  hint,
  errors,
  rows = 5,
  hasHeadings = true,
  ...props
}: MarkdownFieldProps) {
  const id = useId();
  const fieldRef = useRef<HTMLTextAreaElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const error = errors?.[0];
  const minHeight = `calc(${rows}lh + 1.375rem)`;
  const isPreview = preview !== null;
  const tools = MARKDOWN_TOOLS.filter(
    ({ isHeading }) => hasHeadings || !isHeading,
  );

  function applyTool(tool: MarkdownTool) {
    if (fieldRef.current) {
      applyEdit(fieldRef.current, tool.edit(readSelection(fieldRef.current)));
    }
  }

  function handleKeys(event: KeyboardEvent<HTMLTextAreaElement>) {
    const { ctrlKey, metaKey, altKey, shiftKey, key, currentTarget } = event;
    const hasModifier = ctrlKey || metaKey || altKey || shiftKey;

    if (key === "Enter" && !hasModifier && !event.nativeEvent.isComposing) {
      const edit = continueList(readSelection(currentTarget));

      if (edit) {
        event.preventDefault();
        applyEdit(currentTarget, edit);
      }

      return;
    }

    if ((ctrlKey || metaKey) && !altKey && !shiftKey) {
      const tool = tools.find(({ shortcut }) => shortcut === key.toLowerCase());

      if (tool) {
        event.preventDefault();
        applyTool(tool);
      }
    }
  }

  return (
    <FormField id={id} label={label} hint={hint} error={error}>
      <div className="@container flex grow flex-col rounded-lg border border-field-border bg-card transition-colors hover:border-foreground has-[textarea:focus-visible]:border-link has-[textarea:focus-visible]:outline-2 has-[textarea:focus-visible]:outline-link has-aria-invalid:border-danger">
        <MarkdownToolbar
          label={label}
          fieldId={id}
          tools={tools}
          isPreview={isPreview}
          onEdit={applyTool}
          onPreview={() =>
            setPreview(isPreview ? null : (fieldRef.current?.value ?? ""))
          }
        />
        <textarea
          ref={fieldRef}
          id={id}
          rows={rows}
          style={{ minHeight }}
          hidden={isPreview}
          aria-describedby={error || hint ? `${id}-description` : undefined}
          aria-invalid={error ? true : undefined}
          onKeyDown={handleKeys}
          className="field-sizing-content w-full grow resize-y rounded-b-lg bg-transparent px-3 py-2.5 text-base leading-relaxed outline-none placeholder:text-muted pointer-fine:text-sm"
          {...props}
        />
        {isPreview && (
          <div
            role="group"
            aria-label={`Preview of ${label}`}
            style={{ minHeight }}
            className="px-3 py-2.5 text-base leading-relaxed pointer-fine:text-sm"
          >
            {preview.trim() ? (
              <MarkdownText
                text={preview}
                headingLevel={hasHeadings ? 3 : undefined}
              />
            ) : (
              <p className="text-muted">Nothing to preview yet.</p>
            )}
          </div>
        )}
      </div>
    </FormField>
  );
}

function readSelection(field: HTMLTextAreaElement): TextSelection {
  return {
    text: field.value,
    start: field.selectionStart,
    end: field.selectionEnd,
  };
}

function applyEdit(field: HTMLTextAreaElement, edit: TextEdit): void {
  const { from, to, insert, start, end } = edit;

  field.focus();

  if (from !== to || insert) {
    field.setSelectionRange(from, to);

    const isDone = insert
      ? document.execCommand("insertText", false, insert)
      : document.execCommand("delete");

    if (!isDone) {
      field.setRangeText(insert, from, to, "end");
      field.dispatchEvent(new Event("input", { bubbles: true }));
    }
  }

  field.setSelectionRange(start, end);
}
