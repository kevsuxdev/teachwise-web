import type { StorageUse } from "@/features/resources/types/resource.type";
import { formatFileSize } from "@/lib/format-file-size";

export function StorageMeter({ usedBytes, limitBytes }: StorageUse) {
  const usedPercent = Math.min((usedBytes / limitBytes) * 100, 100);

  return (
    <div className="flex items-center gap-3 text-sm text-muted">
      <span
        aria-hidden
        className="h-2 w-28 overflow-hidden rounded-full bg-surface"
      >
        <span
          className="block h-full rounded-full bg-chart"
          style={{ width: `${usedPercent}%` }}
        />
      </span>
      <p className="tabular-nums">
        {formatFileSize(usedBytes)} of {formatFileSize(limitBytes)} used
      </p>
    </div>
  );
}
