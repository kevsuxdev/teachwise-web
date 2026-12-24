"use client";

import { useEffect, useRef } from "react";
import { AlertIcon } from "@/components/icons/alert.icon";
import { CheckIcon } from "@/components/icons/check.icon";
import { ProgressBar } from "@/components/ui/progress-bar.component";
import { ProgressCount } from "@/components/ui/progress-count.component";
import { FileTypeTile } from "@/features/resources/components/file-type-tile.component";
import type { UploadItem } from "@/features/resources/types/upload.type";
import { formatFileSize } from "@/lib/format-file-size";

type UploadRowProps = { item: UploadItem; hasProgress: boolean };

export function UploadRow({ item, hasProgress }: UploadRowProps) {
  const { name, sizeBytes, percent, status, problem } = item;
  const row = useRef<HTMLLIElement>(null);
  const isUploading = status === "uploading";

  useEffect(() => {
    if (isUploading) {
      row.current?.scrollIntoView({ block: "nearest" });
    }
  }, [isUploading]);

  return (
    <li
      ref={row}
      className={`flex items-center gap-3 px-5 py-3 text-sm transition-colors duration-300 sm:px-6 ${isUploading ? "bg-card" : ""}`}
    >
      <FileTypeTile fileName={name} />
      <div className="min-w-0 flex-1">
        <p title={name} className="truncate font-medium">
          {name}
        </p>
        <div className="flex min-h-5 items-center">
          {isUploading && hasProgress ? (
            <ProgressBar
              percent={percent}
              isMoving
              className="h-1.5 max-w-none flex-1"
            />
          ) : (
            <p
              className={`text-pretty ${problem ? "text-danger" : "text-muted tabular-nums"}`}
            >
              {problem ?? formatFileSize(sizeBytes)}
            </p>
          )}
        </div>
      </div>
      {(hasProgress || !isUploading) && <RowStatus {...item} />}
    </li>
  );
}

function RowStatus({ status, percent }: UploadItem) {
  if (status === "done") {
    return (
      <p className="text-success">
        <CheckIcon className="size-6 motion-safe:*:animate-draw" />
        <span className="sr-only">Uploaded</span>
      </p>
    );
  }

  if (status === "failed") {
    return (
      <p className="text-danger">
        <AlertIcon className="size-6" />
        <span className="sr-only">Not uploaded</span>
      </p>
    );
  }

  if (status === "waiting") {
    return <p className="text-muted">Waiting</p>;
  }

  return percent === 100 ? (
    <p className="text-muted">Finishing…</p>
  ) : (
    <ProgressCount percent={percent} className="font-medium" />
  );
}
