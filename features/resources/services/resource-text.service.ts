import {
  KIND_LABELS,
  type Resource,
  type ResourceTarget,
} from "@/features/resources/types/resource.type";
import { formatFileSize } from "@/lib/format-file-size";

export function describeResource({
  kind,
  sizeBytes,
}: Pick<Resource, "kind" | "sizeBytes">): string {
  return `${KIND_LABELS[kind]}, ${formatFileSize(sizeBytes)}`;
}

export function getTargetPage({ type, id }: ResourceTarget): string {
  return `/${type}s/${id}`;
}
