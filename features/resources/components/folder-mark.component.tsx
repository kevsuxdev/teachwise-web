import { FolderFillIcon } from "@/components/icons/folder-fill.icon";
import type { FolderColor } from "@/features/resources/types/resource.type";

const TONES: Record<FolderColor, string> = {
  blue: "text-subject-1",
  orange: "text-subject-2",
  teal: "text-subject-3",
  purple: "text-subject-4",
  pink: "text-subject-5",
  yellow: "text-subject-6",
};

type FolderMarkProps = { color: FolderColor | null; className: string };

export function FolderMark({ color, className }: FolderMarkProps) {
  return (
    <FolderFillIcon
      className={`shrink-0 ${color ? TONES[color] : "text-primary"} ${className}`}
    />
  );
}
