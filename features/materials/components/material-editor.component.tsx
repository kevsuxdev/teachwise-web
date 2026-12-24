import { PrintIcon } from "@/components/icons/print.icon";
import { TrashIcon } from "@/components/icons/trash.icon";
import { AiAssistedBadge } from "@/components/shared/ai-assisted-badge.component";
import { PageHeader } from "@/components/shared/page-header.component";
import { Badge } from "@/components/ui/badge.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { Card } from "@/components/ui/card.component";
import { ConfirmButton } from "@/components/ui/confirm-button.component";
import { removeMaterial } from "@/features/materials/actions/material.action";
import { MaterialForm } from "@/features/materials/components/material-form.component";
import { getMaterial } from "@/features/materials/services/material.service";
import { MATERIAL_LABELS } from "@/features/materials/types/material.type";
import { requireRecordId } from "@/lib/record-id";

type MaterialEditorProps = Pick<
  PageProps<"/assistant/materials/[materialId]">,
  "params"
>;

export async function MaterialEditor({ params }: MaterialEditorProps) {
  const id = requireRecordId((await params).materialId);
  const material = await getMaterial(id);

  return (
    <>
      <PageHeader
        back={{ href: "/assistant/materials", label: "Saved materials" }}
        title={material.title}
        description={
          <span className="flex flex-wrap gap-2">
            <Badge tone="neutral">{MATERIAL_LABELS[material.type]}</Badge>
            {material.isAiAssisted && <AiAssistedBadge />}
          </span>
        }
        action={
          <div className="flex flex-wrap gap-3">
            <ButtonLink
              href={`/assistant/materials/${id}/print`}
              variant="secondary"
            >
              <PrintIcon className="size-5 shrink-0" />
              Print or PDF
            </ButtonLink>
            <ConfirmButton
              variant="secondary-danger"
              title={`Delete ${material.title}?`}
              description="This material will be deleted for good. This can’t be undone."
              confirmLabel="Delete material"
              pendingLabel="Deleting…"
              action={removeMaterial.bind(null, id)}
            >
              <TrashIcon className="size-5 shrink-0" />
              Delete
            </ConfirmButton>
          </div>
        }
      />
      <Card className="p-5 sm:p-6">
        <MaterialForm material={material} />
      </Card>
    </>
  );
}
