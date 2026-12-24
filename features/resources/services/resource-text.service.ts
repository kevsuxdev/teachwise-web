import {
  KIND_LABELS,
  type FolderWithUse,
  type Resource,
  type ResourceTarget,
} from "@/features/resources/types/resource.type";
import { formatCount } from "@/lib/format-count";
import { formatFileSize } from "@/lib/format-file-size";

export function describeResource({
  kind,
  sizeBytes,
}: Pick<Resource, "kind" | "sizeBytes">): string {
  return `${KIND_LABELS[kind]}, ${formatFileSize(sizeBytes)}`;
}

export function describeFolder({
  fileCount,
  sizeBytes,
}: Pick<FolderWithUse, "fileCount" | "sizeBytes">): string {
  return fileCount === 0
    ? "Empty"
    : `${formatCount(fileCount, "file")}, ${formatFileSize(sizeBytes)}`;
}

export function getFolderPage(folderId: string): string {
  return `/resources/folders/${folderId}`;
}

export function getTargetPage({ type, id }: ResourceTarget): string {
  return `/${type}s/${id}`;
}
