import type {
  UnfinishedUpload,
  UploadItem,
  UploadMessages,
  UploadSummary,
} from "@/features/resources/types/upload.type";

const LAST_PERCENT_BEFORE_DONE = 99;

export function summarizeUpload(items: UploadItem[]): UploadSummary {
  const countOf = (status: UploadItem["status"]) =>
    items.filter((item) => item.status === status).length;
  const doneCount = countOf("done");
  const failedCount = countOf("failed");
  const totalBytes = sum(items.map(({ sizeBytes }) => sizeBytes));
  const uploadedBytes = sum(
    items
      .filter(({ status }) => status !== "failed")
      .map(({ sizeBytes, percent }) => (sizeBytes * percent) / 100),
  );
  const isFinished = doneCount + failedCount === items.length;
  const percent = Math.floor((uploadedBytes / Math.max(totalBytes, 1)) * 100);

  return {
    fileCount: items.length,
    doneCount,
    failedCount,
    percent:
      doneCount === items.length
        ? 100
        : Math.min(percent, LAST_PERCENT_BEFORE_DONE),
    isFinished,
  };
}

export function describeUpload({
  fileCount,
  doneCount,
  isFinished,
}: UploadSummary): string {
  if (!isFinished) {
    return fileCount === 1 ? "Uploading file" : "Uploading files";
  }

  if (doneCount === fileCount) {
    return "Upload complete";
  }

  return fileCount === 1
    ? "File not uploaded"
    : `${doneCount} of ${fileCount} files uploaded`;
}

export function describePosition({
  fileCount,
  doneCount,
  failedCount,
  percent,
}: UploadSummary): string {
  const position = Math.min(doneCount + failedCount + 1, fileCount);

  return fileCount === 1
    ? `Uploading ${percent}%`
    : `Uploading ${position} of ${fileCount}, ${percent}%`;
}

export function createSuccessMessages(
  files: File[],
  isAttached: boolean,
): UploadMessages {
  const verb = isAttached ? "attached" : "uploaded";

  return {
    problems: [],
    success:
      files.length === 1
        ? `${files[0].name} is ${verb}.`
        : `${files.length} files are ${verb}.`,
  };
}

export function createUnfinishedMessages(
  fileCount: number,
  unfinished: UnfinishedUpload[],
): UploadMessages {
  const [{ result }] = unfinished;
  const { folderId, tags } = result.fieldErrors ?? {};

  if (fileCount === 1 || folderId || tags) {
    return {
      problems: result.message ? [result.message] : [],
      fieldErrors: result.fieldErrors,
    };
  }

  const doneCount = fileCount - unfinished.length;

  return {
    success:
      doneCount > 0
        ? `${doneCount} of ${fileCount} files uploaded.`
        : undefined,
    problems: unfinished
      .filter(({ result }) => result.status === "error")
      .map((upload) => `${upload.file.name}: ${getProblem(upload)}`),
  };
}

export function getProblem({ result }: UnfinishedUpload): string | undefined {
  return result.message ?? result.fieldErrors?.file?.[0];
}

function sum(values: number[]): number {
  return values.reduce((total, value) => total + value, 0);
}
