import type { FormState } from "@/lib/form-state";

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
  uploadedBytes: number;
  totalBytes: number;
  percent: number;
  isFinished: boolean;
};

export type UnfinishedUpload = { file: File; result: FormState };

export type UploadMessages = Pick<FormState, "fieldErrors"> & {
  success?: string;
  problems: string[];
};
