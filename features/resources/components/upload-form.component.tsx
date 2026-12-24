"use client";

import { useRouter } from "next/navigation";
import { useState, type SubmitEvent } from "react";
import { SpinnerIcon } from "@/components/icons/spinner.icon";
import { Button, type ButtonVariant } from "@/components/ui/button.component";
import { FileField } from "@/components/ui/file-field.component";
import { FormColumns } from "@/components/ui/form-columns.component";
import { FormMessage } from "@/components/ui/form-message.component";
import { ResourceFields } from "@/features/resources/components/resource-fields.component";
import { uploadResource } from "@/features/resources/services/upload-resource.service";
import {
  FILE_EXTENSIONS,
  type ResourceFolder,
  type ResourceTarget,
} from "@/features/resources/types/resource.type";
import { formatCount } from "@/lib/format-count";
import type { FormState } from "@/lib/form-state";

type UploadFormProps = {
  target?: ResourceTarget;
  folders?: ResourceFolder[];
  maxFiles: number;
  submitLabel: string;
  submitVariant?: ButtonVariant;
};

type UploadState = Pick<FormState, "fieldErrors"> & {
  success?: string;
  problems: string[];
};

type Progress = { position: number; total: number; percent: number };

const INITIAL_STATE: UploadState = { problems: [] };

export function UploadForm({
  target,
  folders,
  maxFiles,
  submitLabel,
  submitVariant = "primary",
}: UploadFormProps) {
  const router = useRouter();
  const [state, setState] = useState(INITIAL_STATE);
  const [progress, setProgress] = useState<Progress>();

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const files = getChosenFiles(formData);
    const countError = checkCount(files.length, maxFiles);

    if (countError) {
      setState({ problems: [], fieldErrors: { file: [countError] } });
      return;
    }

    setState(INITIAL_STATE);
    const failed: { file: File; result: FormState }[] = [];

    for (const [index, file] of files.entries()) {
      const showProgress = (percent: number) =>
        setProgress({ position: index + 1, total: files.length, percent });

      showProgress(0);
      const result = await uploadResource({
        file,
        details: {
          folderId: String(formData.get("folderId") ?? ""),
          tags: String(formData.get("tags") ?? ""),
        },
        target,
        onProgress: showProgress,
      });

      if (result.status !== "success") {
        failed.push({ file, result });
      }
    }

    setProgress(undefined);

    if (failed.length === 0) {
      form.reset();

      if (target) {
        setState({ problems: [], success: describeSuccess(files) });
      } else {
        router.push("/resources");
      }

      return;
    }

    keepFiles(
      form,
      failed.map(({ file }) => file),
    );
    setState(createFailedState(files.length, failed));
  }

  const fileField = (
    <FileField
      label={maxFiles > 1 ? "Upload files" : "Upload a file"}
      name="file"
      multiple={maxFiles > 1}
      accept={FILE_EXTENSIONS.join(",")}
      hint="PDF, Word, PowerPoint, Excel, text or image, up to 20 MB each."
      errors={state.fieldErrors?.file}
    />
  );

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-5">
      {state.success && (
        <FormMessage tone="success">
          <span className="break-words">{state.success}</span>
        </FormMessage>
      )}
      {state.problems.length > 0 && (
        <FormMessage tone="error">
          <ul className="flex flex-col gap-1 break-words">
            {state.problems.map((problem) => (
              <li key={problem}>{problem}</li>
            ))}
          </ul>
        </FormMessage>
      )}
      {folders ? (
        <FormColumns
          aside={
            <ResourceFields folders={folders} fieldErrors={state.fieldErrors} />
          }
        >
          {fileField}
        </FormColumns>
      ) : (
        fileField
      )}
      <Button
        type="submit"
        variant={submitVariant}
        disabled={progress !== undefined}
        className="self-start"
      >
        {progress ? (
          <>
            <SpinnerIcon className="size-4 motion-safe:animate-spin" />
            <span className="tabular-nums">{describeProgress(progress)}</span>
          </>
        ) : (
          submitLabel
        )}
      </Button>
    </form>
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

function createFailedState(
  fileCount: number,
  failed: { file: File; result: FormState }[],
): UploadState {
  const [{ result }] = failed;
  const { folderId, tags } = result.fieldErrors ?? {};

  if (fileCount === 1 || folderId || tags) {
    return {
      problems: result.message ? [result.message] : [],
      fieldErrors: result.fieldErrors,
    };
  }

  const doneCount = fileCount - failed.length;

  return {
    success:
      doneCount > 0
        ? `${doneCount} of ${fileCount} files uploaded.`
        : undefined,
    problems: failed.map(
      ({ file, result: { message, fieldErrors } }) =>
        `${file.name}: ${message ?? fieldErrors?.file?.[0]}`,
    ),
  };
}

function describeSuccess(files: File[]): string {
  return files.length === 1
    ? `${files[0].name} is attached.`
    : `${files.length} files are attached.`;
}

function describeProgress({ position, total, percent }: Progress): string {
  return total === 1
    ? `Uploading ${percent}%`
    : `Uploading ${position} of ${total}, ${percent}%`;
}
