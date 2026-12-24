"use client";

import { useId, useLayoutEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button.component";
import { DialogPanel } from "@/components/ui/dialog-panel.component";
import { ProgressBar } from "@/components/ui/progress-bar.component";
import { ProgressCount } from "@/components/ui/progress-count.component";
import { UploadMark } from "@/features/resources/components/upload-mark.component";
import { UploadRow } from "@/features/resources/components/upload-row.component";
import {
  describeFailures,
  describeTimeLeft,
  describeUpload,
  summarizeUpload,
} from "@/features/resources/services/upload-text.service";
import type { UploadItem } from "@/features/resources/types/upload.type";
import { formatCount } from "@/lib/format-count";
import { formatFileSize } from "@/lib/format-file-size";

const CLOSE_LABELS = { uploading: "Hide", done: "Done", failed: "Close" };

type UploadDialogProps = {
  items: UploadItem[];
  secondsLeft: number | undefined;
  isOpen: boolean;
  isCanceling: boolean;
  doneMessage: string;
  onClose: () => void;
  onCancel: () => void;
  onRetry: () => void;
};

export function UploadDialog({
  items,
  secondsLeft,
  isOpen,
  isCanceling,
  doneMessage,
  onClose,
  onCancel,
  onRetry,
}: UploadDialogProps) {
  const titleId = useId();
  const [dialog, setDialog] = useState<HTMLDialogElement | null>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const summary = summarizeUpload(items);
  const { fileCount, doneCount, percent, isFinished } = summary;
  const status = getStatus(isFinished, doneCount === fileCount);
  const current = items.find((item) => item.status === "uploading");
  const title = describeUpload(summary);
  const details = {
    uploading: isCanceling ? "Canceling…" : describeTimeLeft(secondsLeft),
    done: doneMessage,
    failed: describeFailures(summary),
  };

  useLayoutEffect(() => {
    if (!isOpen || !dialog) {
      return;
    }

    dialog.showModal();
    closeButton.current?.focus();
    return () => dialog.close();
  }, [isOpen, dialog]);

  function retry() {
    closeButton.current?.focus();
    onRetry();
  }

  return (
    <DialogPanel
      ref={setDialog}
      aria-labelledby={titleId}
      onClose={onClose}
      className="max-h-[min(42rem,calc(100dvh-2rem))] w-[min(32rem,calc(100vw-2rem))] flex-col overflow-hidden open:flex motion-safe:animate-dialog-in motion-safe:backdrop:animate-fade-in"
    >
      <div className="p-5 sm:p-6">
        <div className="flex items-center gap-3 sm:gap-4">
          <UploadMark status={status} />
          <div className="min-w-0 flex-1">
            <h2 id={titleId} className="text-lg leading-6 font-semibold">
              {title}
            </h2>
            <p className="text-sm text-muted tabular-nums">{details[status]}</p>
          </div>
          {status !== "failed" && (
            <ProgressCount
              percent={percent}
              className="text-3xl font-semibold tracking-tight sm:text-4xl"
            />
          )}
        </div>
        <div
          role="progressbar"
          aria-label="Upload progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={percent}
          className="mt-5"
        >
          <ProgressBar
            percent={percent}
            tone={isFinished ? "success" : "active"}
            isMoving={!isFinished}
            className="h-3"
          />
        </div>
        <div className="mt-2.5 flex flex-wrap justify-between gap-x-4 text-sm text-muted tabular-nums">
          <p>
            {doneCount} of {formatCount(fileCount, "file")}
          </p>
          <p>
            {formatFileSize(summary.uploadedBytes)} of{" "}
            {formatFileSize(summary.totalBytes)}
          </p>
        </div>
      </div>
      <p role="status" className="sr-only">
        {current
          ? `Uploading ${current.name}`
          : isFinished && `${title}. ${details[status]}`}
      </p>
      <ul className="min-h-18 shrink divide-y divide-border overflow-y-auto border-y border-border bg-background">
        {items.map((item) => (
          <UploadRow key={item.id} item={item} hasProgress={fileCount > 1} />
        ))}
      </ul>
      <div className="flex flex-wrap items-center justify-end gap-x-3 gap-y-3 p-5 sm:px-6 sm:py-4">
        {status === "uploading" && (
          <>
            <p className="min-w-44 flex-1 text-sm text-pretty text-muted">
              Keep this tab open until it’s done.
            </p>
            <Button
              key="cancel"
              variant="quiet"
              disabled={isCanceling}
              onClick={onCancel}
            >
              Cancel upload
            </Button>
          </>
        )}
        <Button
          key="close"
          ref={closeButton}
          variant={status === "done" ? "primary" : "secondary"}
          onClick={onClose}
        >
          {CLOSE_LABELS[status]}
        </Button>
        {status === "failed" && items.some(({ canRetry }) => canRetry) && (
          <Button key="retry" onClick={retry}>
            Try again
          </Button>
        )}
      </div>
    </DialogPanel>
  );
}

function getStatus(isFinished: boolean, isComplete: boolean) {
  if (!isFinished) {
    return "uploading";
  }

  return isComplete ? "done" : "failed";
}
