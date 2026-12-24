import { ProgressBar } from "@/components/ui/progress-bar.component";
import { ProgressCount } from "@/components/ui/progress-count.component";
import { UploadRow } from "@/features/resources/components/upload-row.component";
import type {
  UploadItem,
  UploadSummary,
} from "@/features/resources/types/upload.type";

type UploadProgressProps = { items: UploadItem[]; summary: UploadSummary };

export function UploadProgress({ items, summary }: UploadProgressProps) {
  const { fileCount, doneCount, percent } = summary;

  return (
    <div className="text-sm">
      <div className="mb-2 flex justify-between gap-4">
        <p className="truncate tabular-nums">
          {fileCount === 1
            ? items[0].name
            : `${doneCount} of ${fileCount} files`}
        </p>
        <ProgressCount percent={percent} className="font-medium" />
      </div>
      <div
        role="progressbar"
        aria-label="Upload progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
      >
        <ProgressBar percent={percent} />
      </div>
      {fileCount > 1 && (
        <ul className="mt-4 max-h-56 overflow-y-auto">
          {items.map((item) => (
            <UploadRow key={item.id} {...item} />
          ))}
        </ul>
      )}
    </div>
  );
}
