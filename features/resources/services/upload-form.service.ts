import { createUnfinishedMessages } from "@/features/resources/services/upload-text.service";
import type {
  UnfinishedUpload,
  UploadDetails,
  UploadMessages,
} from "@/features/resources/types/upload.type";
import { parseNewFile } from "@/features/resources/validations/resource.validation";
import { formatCount } from "@/lib/format-count";

type ChosenUpload = {
  files: File[];
  details: UploadDetails;
  refusal?: UploadMessages;
};

export function readUploadForm(
  form: HTMLFormElement,
  maxFiles: number,
): ChosenUpload {
  const formData = new FormData(form);
  const details = {
    folderId: String(formData.get("folderId") ?? ""),
    tags: String(formData.get("tags") ?? ""),
  };
  const files = formData
    .getAll("file")
    .filter((file): file is File => file instanceof File && file.name !== "");

  return { files, details, refusal: findRefusal(files, details, maxFiles) };
}

export function keepFiles(form: HTMLFormElement, files: File[]): void {
  const input = form.elements.namedItem("file");

  if (input instanceof HTMLInputElement) {
    const kept = new DataTransfer();
    files.forEach((file) => kept.items.add(file));
    input.files = kept.files;
  }
}

function findRefusal(
  files: File[],
  details: UploadDetails,
  maxFiles: number,
): UploadMessages | undefined {
  if (files.length === 0) {
    return createFileError("Choose a file.");
  }

  if (files.length > maxFiles) {
    return createFileError(`Choose up to ${formatCount(maxFiles, "file")}.`);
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

  return refused.length === files.length
    ? createUnfinishedMessages(files.length, refused)
    : undefined;
}

function createFileError(message: string): UploadMessages {
  return { problems: [], fieldErrors: { file: [message] } };
}
