import type { FormState } from "@/lib/form-state";

const MAX_FILE_BYTES = 500_000;

export function findFileError(file: File): FormState | undefined {
  if (file.size === 0) {
    return createFileError("Choose an Excel or CSV file.");
  }

  return file.size > MAX_FILE_BYTES
    ? createFileError("This file is too large. Use a file under 500 KB.")
    : undefined;
}

export function createFileError(message: string): FormState {
  return { status: "error", fieldErrors: { file: [message] } };
}
