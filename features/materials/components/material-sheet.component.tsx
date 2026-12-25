import { PageHeader } from "@/components/shared/page-header.component";
import { SheetActions } from "@/components/shared/sheet-actions.component";
import { MarkdownText } from "@/components/ui/markdown-text.component";
import { DocumentSheet } from "@/features/document-header/components/document-sheet.component";
import { PrintedFooter } from "@/features/document-header/components/printed-footer.component";
import { PrintedHeader } from "@/features/document-header/components/printed-header.component";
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
      <PrintedHeader />
      <PageHeader
        title={title}
        action={
          <SheetActions
            wordPath={`/assistant/materials/${id}/export`}
            backPath={`/assistant/materials/${id}`}
            backLabel="Back to editing"
          />
        }
      />
      <DocumentSheet>
        <MarkdownText
          text={content}
          headingLevel={2}
          className="leading-relaxed"
        />
      </DocumentSheet>
      <PrintedFooter />
    </>
  );
}
