import { DownloadIcon } from "@/components/icons/download.icon";
import { PrintButton } from "@/components/shared/print-button.component";
import { getButtonClassName } from "@/components/ui/button.component";
import { ButtonLink } from "@/components/ui/button-link.component";

type SheetActionsProps = {
  wordPath: string;
  backPath: string;
  backLabel: string;
};

export function SheetActions({
  wordPath,
  backPath,
  backLabel,
}: SheetActionsProps) {
  return (
    <div className="flex flex-wrap gap-3 print:hidden">
      <PrintButton>Print or save as PDF</PrintButton>
      <a href={wordPath} className={getButtonClassName("secondary")}>
        <DownloadIcon className="size-5 shrink-0" />
        Download Word file
      </a>
      <ButtonLink href={backPath} variant="secondary">
        {backLabel}
      </ButtonLink>
    </div>
  );
}
