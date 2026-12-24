import { SpinnerIcon } from "@/components/icons/spinner.icon";
import {
  describePosition,
  summarizeUpload,
} from "@/features/resources/services/upload-text.service";
import type { UploadItem } from "@/features/resources/types/upload.type";

export function UploadingLabel({ items }: { items: UploadItem[] }) {
  return (
    <>
      <SpinnerIcon className="size-4 motion-safe:animate-spin" />
      <span className="tabular-nums">
        {describePosition(summarizeUpload(items))}
      </span>
    </>
  );
}
