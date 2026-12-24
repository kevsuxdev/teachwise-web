import { PageHeader } from "@/components/shared/page-header.component";
import { PrintButton } from "@/components/shared/print-button.component";
import { PrintSheet } from "@/components/shared/print-sheet.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { MarkdownText } from "@/components/ui/markdown-text.component";
import { getMaterial } from "@/features/materials/services/material.service";
import { requireRecordId } from "@/lib/record-id";

type MaterialSheetProps = Pick<
  PageProps<"/assistant/materials/[materialId]/print">,
  "params"
>;

export async function MaterialSheet({ params }: MaterialSheetProps) {
  const id = requireRecordId((await params).materialId);
  const { title, content } = await getMaterial(id);

  return (
    <>
      <PageHeader
        title={title}
        action={
          <div className="flex flex-wrap gap-3 print:hidden">
            <PrintButton>Print or save as PDF</PrintButton>
            <ButtonLink href={`/assistant/materials/${id}`} variant="secondary">
              Back to editing
            </ButtonLink>
          </div>
        }
      />
      <PrintSheet>
        <MarkdownText
          text={content}
          headingLevel={2}
          className="leading-relaxed"
        />
      </PrintSheet>
    </>
  );
}
