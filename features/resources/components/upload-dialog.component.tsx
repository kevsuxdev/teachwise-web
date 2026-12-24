"use client";

import { useLayoutEffect, useRef } from "react";
import { Button } from "@/components/ui/button.component";
import { Modal } from "@/components/ui/modal.component";
import { UploadProgress } from "@/features/resources/components/upload-progress.component";
import {
  describeUpload,
  summarizeUpload,
} from "@/features/resources/services/upload-text.service";
import type { UploadItem } from "@/features/resources/types/upload.type";

type UploadDialogProps = {
  items: UploadItem[];
  isOpen: boolean;
  isCanceling: boolean;
  onClose: () => void;
  onCancel: () => void;
  onRetry: () => void;
};

export function UploadDialog({
  items,
  isOpen,
  isCanceling,
  onClose,
  onCancel,
  onRetry,
}: UploadDialogProps) {
  const closeButton = useRef<HTMLButtonElement>(null);
  const summary = summarizeUpload(items);
  const failed = items.filter(({ status }) => status === "failed");
  const hasFailed = summary.isFinished && failed.length > 0;
  const title = describeUpload(summary);

  useLayoutEffect(() => {
    if (isOpen) {
      closeButton.current?.focus();
    }
  }, [isOpen]);

  function retry() {
    closeButton.current?.focus();
    onRetry();
  }

  return (
    <Modal title={title} isOpen={isOpen} onClose={onClose}>
      <p role="status" className="sr-only">
        {summary.isFinished && title}
      </p>
      {hasFailed ? (
        <ul className="flex max-h-72 flex-col gap-3 overflow-y-auto text-sm">
          {failed.map(({ id, name, problem }) => (
            <li key={id}>
              <p className="font-medium break-words">{name}</p>
              <p className="text-pretty text-muted">{problem}</p>
            </li>
          ))}
        </ul>
      ) : (
        items.length > 0 && <UploadProgress items={items} summary={summary} />
      )}
      <div className="mt-6 flex flex-wrap justify-end gap-3">
        {!summary.isFinished && (
          <Button
            key="cancel"
            variant="quiet"
            disabled={isCanceling}
            onClick={onCancel}
          >
            {isCanceling ? "Canceling…" : "Cancel"}
          </Button>
        )}
        <Button
          key="close"
          ref={closeButton}
          variant="secondary"
          onClick={onClose}
        >
          {summary.isFinished ? "Close" : "Hide"}
        </Button>
        {hasFailed && failed.some(({ canRetry }) => canRetry) && (
          <Button key="retry" onClick={retry}>
            Try again
          </Button>
        )}
      </div>
    </Modal>
  );
}
