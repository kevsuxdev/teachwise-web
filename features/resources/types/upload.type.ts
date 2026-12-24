import type { NewFile } from "@/features/resources/validations/resource.validation";
import type { FormState } from "@/lib/form-state";

export type UploadDetails = Pick<NewFile, "folderId" | "tags">;

export type UploadItem = {
  id: string;
  name: string;
  sizeBytes: number;
  percent: number;
  status: "waiting" | "uploading" | "done" | "failed";
  problem?: string;
  canRetry?: boolean;
};

export type UploadSummary = {
  fileCount: number;
  doneCount: number;
  failedCount: number;
  percent: number;
  isFinished: boolean;
};

export type UnfinishedUpload = { file: File; result: FormState };

export type UploadMessages = Pick<FormState, "fieldErrors"> & {
  success?: string;
  problems: string[];
};

export const NO_UPLOAD_MESSAGES: UploadMessages = { problems: [] };
