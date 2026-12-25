import { DownloadIcon } from "@/components/icons/download.icon";
import { OptionsMenu } from "@/components/shared/options-menu.component";
import { getButtonClassName } from "@/components/ui/button.component";

type DownloadMenuProps = { files: { label: string; path: string }[] };

export function DownloadMenu({ files }: DownloadMenuProps) {
  return (
    <OptionsMenu label="Download">
      {files.map(({ label, path }) => (
        <a key={path} href={path} className={getButtonClassName("option")}>
          <DownloadIcon className="size-5 shrink-0" />
          {label}
        </a>
      ))}
    </OptionsMenu>
  );
}
