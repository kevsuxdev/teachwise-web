import { ProgressBar } from "@/components/ui/progress-bar.component";
import type { StorageUse } from "@/features/resources/types/resource.type";
import { formatFileSize } from "@/lib/format-file-size";

export function StorageMeter({ usedBytes, limitBytes }: StorageUse) {
  const usedPercent = Math.min((usedBytes / limitBytes) * 100, 100);

  return (
    <div className="flex items-center gap-3 text-sm text-muted">
      <ProgressBar percent={usedPercent} className="w-28" />
      <p className="tabular-nums">
        {formatFileSize(usedBytes)} of {formatFileSize(limitBytes)} used
      </p>
    </div>
  );
}
