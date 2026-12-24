"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type SubmitEvent } from "react";
import { SpinnerIcon } from "@/components/icons/spinner.icon";
import { Button, type ButtonVariant } from "@/components/ui/button.component";
import { FileField } from "@/components/ui/file-field.component";
import { FormColumns } from "@/components/ui/form-columns.component";
import { FormMessage } from "@/components/ui/form-message.component";
import { ResourceFields } from "@/features/resources/components/resource-fields.component";
import { UploadDialog } from "@/features/resources/components/upload-dialog.component";
import { useUpload } from "@/features/resources/hooks/upload.hook";
import {
  createSuccessMessages,
  createUnfinishedMessages,
  describePosition,
  summarizeUpload,
} from "@/features/resources/services/upload-text.service";
import {
  FILE_EXTENSIONS,
  type ResourceFolder,
  type ResourceTarget,
} from "@/features/resources/types/resource.type";
import type {
  UnfinishedUpload,
  UploadMessages,
} from "@/features/resources/types/upload.type";
import { parseNewFile } from "@/features/resources/validations/resource.validation";
import { formatCount } from "@/lib/format-count";

type UploadFormProps = {
  target?: ResourceTarget;
  folders?: ResourceFolder[];
  maxFiles: number;
  submitLabel: string;
  submitVariant?: ButtonVariant;
};

const NO_MESSAGES: UploadMessages = { problems: [] };

const DONE_MESSAGES = {
  "lesson-plan": "Attached to this lesson plan",
  assessment: "Attached to this assessment",
};

export function UploadForm({
  target,
  folders,
  maxFiles,
  submitLabel,
  submitVariant = "primary",
}: UploadFormProps) {
  const router = useRouter();
  const isOnPage = useRef(false);
  const [messages, setMessages] = useState(NO_MESSAGES);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const formElement = useRef<HTMLFormElement>(null);
  const { isUploading, upload, cancel, skipPause, ...progress } =
    useUpload(target);

  useEffect(() => {
    isOnPage.current = true;

    return () => {
      isOnPage.current = false;
    };
  }, []);

  function closeDialog() {
    setIsDialogOpen(false);
    skipPause();
  }

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isUploading) {
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);
    const files = getChosenFiles(formData);
    const details = {
      folderId: String(formData.get("folderId") ?? ""),
      tags: String(formData.get("tags") ?? ""),
    };
    const countError = checkCount(files.length, maxFiles);

    if (countError) {
      setMessages({ problems: [], fieldErrors: { file: [countError] } });
      return;
    }

    const refused = files.flatMap((file): UnfinishedUpload[] => {
      const { fieldErrors } = parseNewFile({
        ...details,
        name: file.name,
        sizeBytes: file.size,
      });
      return fieldErrors
        ? [{ file, result: { status: "error", fieldErrors } }]
        : [];
    });

    if (refused.length === files.length) {
      setMessages(createUnfinishedMessages(files.length, refused));
      return;
    }

    setMessages(NO_MESSAGES);
    setIsDialogOpen(true);
    const unfinished = await upload(files, details);

    if (unfinished.length === 0) {
      setIsDialogOpen(false);
      form.reset();

      if (target || !isOnPage.current) {
        setMessages(createSuccessMessages(files, target !== undefined));
      } else {
        router.push("/resources");
      }

      router.refresh();
      return;
    }

    if (unfinished.some(({ result }) => result.status === "idle")) {
      setIsDialogOpen(false);
    }

    keepFiles(
      form,
      unfinished.map(({ file }) => file),
    );
    setMessages(createUnfinishedMessages(files.length, unfinished));
    router.refresh();
  }

  const fileField = (
    <FileField
      label={maxFiles > 1 ? "Upload files" : "Upload a file"}
      name="file"
      multiple={maxFiles > 1}
      accept={FILE_EXTENSIONS.join(",")}
      hint="PDF, Word, PowerPoint, Excel, text or image, up to 20 MB each."
      errors={messages.fieldErrors?.file}
    />
  );

  return (
    <>
      <form
        ref={formElement}
        onSubmit={submit}
        noValidate
        className="flex flex-col gap-5"
      >
        {messages.success && (
          <FormMessage tone="success">
            <span className="break-words">{messages.success}</span>
          </FormMessage>
        )}
        {messages.problems.length > 0 && (
          <FormMessage tone="error">
            <ul className="flex flex-col gap-1 break-words">
              {messages.problems.map((problem) => (
                <li key={problem}>{problem}</li>
              ))}
            </ul>
          </FormMessage>
        )}
        {folders ? (
          <FormColumns
            aside={
              <ResourceFields
                folders={folders}
                fieldErrors={messages.fieldErrors}
              />
            }
          >
            {fileField}
          </FormColumns>
        ) : (
          fileField
        )}
        {isUploading ? (
          <Button
            variant={submitVariant}
            aria-haspopup="dialog"
            className="self-start"
            onClick={() => setIsDialogOpen(true)}
          >
            <SpinnerIcon className="size-4 motion-safe:animate-spin" />
            <span className="tabular-nums">
              {describePosition(summarizeUpload(progress.items))}
            </span>
          </Button>
        ) : (
          <Button type="submit" variant={submitVariant} className="self-start">
            {submitLabel}
          </Button>
        )}
      </form>
      <UploadDialog
        {...progress}
        isOpen={isDialogOpen}
        doneMessage={
          target ? DONE_MESSAGES[target.type] : "Opening your resources…"
        }
        onClose={closeDialog}
        onCancel={cancel}
        onRetry={() => formElement.current?.requestSubmit()}
      />
    </>
  );
}

function getChosenFiles(formData: FormData): File[] {
  return formData
    .getAll("file")
    .filter((file): file is File => file instanceof File && file.name !== "");
}

function checkCount(count: number, maxFiles: number): string | undefined {
  if (count === 0) {
    return "Choose a file.";
  }

  return count > maxFiles
    ? `Choose up to ${formatCount(maxFiles, "file")}.`
    : undefined;
}

function keepFiles(form: HTMLFormElement, files: File[]): void {
  const input = form.elements.namedItem("file");

  if (input instanceof HTMLInputElement) {
    const kept = new DataTransfer();
    files.forEach((file) => kept.items.add(file));
    input.files = kept.files;
  }
}
