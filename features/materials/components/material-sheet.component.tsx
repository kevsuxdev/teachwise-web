import { PageHeader } from "@/components/shared/page-header.component";
import { PrintButton } from "@/components/shared/print-button.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { Card } from "@/components/ui/card.component";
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
      <Card className="max-w-3xl p-5 sm:p-8 print:max-w-none print:border-0 print:p-0">
        <p className="max-w-prose leading-relaxed break-words whitespace-pre-wrap print:max-w-none">
          {content}
        </p>
      </Card>
    </>
  );
}
