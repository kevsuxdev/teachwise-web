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
              Print or PDF
            </ButtonLink>
            <ConfirmButton
              title={`Delete ${material.title}?`}
              description="This material will be deleted for good. This can’t be undone."
              confirmLabel="Delete material"
              pendingLabel="Deleting…"
              action={removeMaterial.bind(null, id)}
            >
              Delete
            </ConfirmButton>
          </div>
        }
      />
      {material.isAiAssisted && (
        <p className="mb-5 max-w-3xl text-pretty text-muted">
          AI wrote the first version and can get things wrong. Check and edit it
          before you use it in class.
        </p>
      )}
      <Card className="max-w-3xl p-5 sm:p-6">
        <MaterialForm material={material} />
      </Card>
    </>
  );
}
