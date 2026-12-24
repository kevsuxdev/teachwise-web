import { FolderMark } from "@/features/resources/components/folder-mark.component";
import {
  FOLDER_COLOR_LABELS,
  FOLDER_COLORS,
  type FolderColor,
} from "@/features/resources/types/resource.type";

type FolderColorFieldProps = { defaultColor: FolderColor | null };

export function FolderColorField({ defaultColor }: FolderColorFieldProps) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-1.5 text-sm font-medium">Color</legend>
      <div className="flex flex-wrap gap-1.5">
        {[null, ...FOLDER_COLORS].map((color) => {
          const label = color ? FOLDER_COLOR_LABELS[color] : "Default";

          return (
            <label
              key={label}
              title={label}
              className="relative grid size-11 cursor-pointer place-items-center rounded-lg border border-transparent transition-colors hover:bg-surface has-checked:border-link has-checked:bg-surface has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-link"
            >
              <input
                type="radio"
                name="folderColor"
                value={color ?? ""}
                defaultChecked={color === defaultColor}
                className="sr-only"
              />
              <FolderMark color={color} className="size-7" />
              <span className="sr-only">{label}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
