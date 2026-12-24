"use client";

import { useEffect, useRef } from "react";
import { ProgressCount } from "@/components/ui/progress-count.component";
import type { UploadItem } from "@/features/resources/types/upload.type";

const STATUS_LABELS = {
  waiting: "Waiting",
  done: "Done",
  failed: "Not uploaded",
};

export function UploadRow({ name, status, percent }: UploadItem) {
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
      className={`flex justify-between gap-4 py-1.5 ${isUploading ? "" : "text-muted"}`}
    >
      <span title={name} className="truncate">
        {name}
      </span>
      {isUploading ? (
        <ProgressCount percent={percent} />
      ) : (
        <span className="shrink-0">{STATUS_LABELS[status]}</span>
      )}
    </li>
  );
}
