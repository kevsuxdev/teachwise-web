import type {
  UnfinishedUpload,
  UploadItem,
  UploadMessages,
  UploadSummary,
} from "@/features/resources/types/upload.type";
import { formatCount } from "@/lib/format-count";

const LAST_PERCENT_BEFORE_DONE = 99;
const SHOWN_SECONDS_STEP = 5;
const SECONDS_PER_MINUTE = 60;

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
    uploadedBytes,
    totalBytes,
    percent: isFinished
      ? Math.floor((doneCount / Math.max(items.length, 1)) * 100)
      : Math.min(percent, LAST_PERCENT_BEFORE_DONE),
    isFinished,
  };
}

export function describeUpload({
  fileCount,
  doneCount,
  isFinished,
}: UploadSummary): string {
  const files = formatCount(fileCount, "file");

  if (!isFinished) {
    return `Uploading ${files}`;
  }

  if (doneCount === fileCount) {
    return `${files} uploaded`;
  }

  return fileCount === 1
    ? "The file wasn’t uploaded"
    : `${doneCount} of ${files} uploaded`;
}

export function describeFailures({
  fileCount,
  failedCount,
}: UploadSummary): string {
  if (fileCount === 1) {
    return "It’s still chosen in the form.";
  }

  return failedCount === 1
    ? "1 file wasn’t uploaded"
    : `${failedCount} files weren’t uploaded`;
}

export function describeTimeLeft(secondsLeft: number | undefined): string {
  if (secondsLeft === undefined) {
    return "Just started";
  }

  if (secondsLeft < SHOWN_SECONDS_STEP) {
    return "A few seconds left";
  }

  const seconds =
    Math.ceil(secondsLeft / SHOWN_SECONDS_STEP) * SHOWN_SECONDS_STEP;

  return seconds < SECONDS_PER_MINUTE
    ? `About ${seconds} seconds left`
    : `About ${formatCount(Math.round(seconds / SECONDS_PER_MINUTE), "minute")} left`;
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
