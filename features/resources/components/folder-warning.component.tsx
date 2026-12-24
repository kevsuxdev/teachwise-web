import type { FolderWithUse } from "@/features/resources/types/resource.type";
import { formatCount } from "@/lib/format-count";
import { formatFileSize } from "@/lib/format-file-size";

type FolderWarningProps = {
  folder: Pick<FolderWithUse, "fileCount" | "sizeBytes">;
};

export function FolderWarning({ folder }: FolderWarningProps) {
  const { fileCount, sizeBytes } = folder;

  if (fileCount === 0) {
    return "This folder is empty. Deleting it can’t be undone.";
  }

  return (
    <>
      <strong className="mb-2 block font-semibold text-danger">
        This folder has {formatCount(fileCount, "file")} inside (
        {formatFileSize(sizeBytes)}).
      </strong>
      {fileCount === 1 ? "The file stays" : "The files stay"} in your resources,
      but no longer in a folder. Deleting the folder can’t be undone.
    </>
  );
}
