import { PageColumns } from "@/components/shared/page-columns.component";
import { PageHeader } from "@/components/shared/page-header.component";
import { getButtonClassName } from "@/components/ui/button.component";
import { Card } from "@/components/ui/card.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { ConfirmButton } from "@/components/ui/confirm-button.component";
import { removeResource } from "@/features/resources/actions/resource.action";
import { ResourceForm } from "@/features/resources/components/resource-form.component";
import { ResourcePreview } from "@/features/resources/components/resource-preview.component";
import { ResourceUses } from "@/features/resources/components/resource-uses.component";
import { describeResource } from "@/features/resources/services/resource-text.service";
import {
  getFolders,
  getResource,
} from "@/features/resources/services/resource.service";
import { formatCount } from "@/lib/format-count";
import { formatDate, toCalendarDate } from "@/lib/format-date";
import { requireRecordId } from "@/lib/record-id";
import { getTimeZone } from "@/lib/today";

type ResourceDetailsProps = Pick<
  PageProps<"/resources/[resourceId]">,
  "params"
>;

export async function ResourceDetails({ params }: ResourceDetailsProps) {
  const id = requireRecordId((await params).resourceId);
  const [resource, folders, timeZone] = await Promise.all([
    getResource(id),
    getFolders(),
    getTimeZone(),
  ]);
  const { name, folder, tags, uses, useCount } = resource;
  const addedOn = toCalendarDate(new Date(resource.createdAt), timeZone);

  return (
    <>
      <PageHeader
        title={name}
        description={`${describeResource(resource)}, added ${formatDate(addedOn)}`}
        action={
          <div className="flex flex-wrap gap-3">
            <a
              href={`/resources/${id}/file`}
              className={getButtonClassName("primary")}
            >
              Download
            </a>
            <ConfirmButton
              title={`Delete ${name}?`}
              description={
                useCount === 0
                  ? "This file will be deleted for good. This can’t be undone."
                  : `This file will be deleted for good and removed from the ${formatCount(useCount, "place")} it’s used in. This can’t be undone.`
              }
              confirmLabel="Delete file"
              pendingLabel="Deleting…"
              action={removeResource.bind(null, id)}
            >
              Delete
            </ConfirmButton>
          </div>
        }
      />
      <PageColumns
        aside={
          <>
            <Card>
              <CardHeader title="Details" />
              <ResourceForm
                resource={{ id, name, folder, tags }}
                folders={folders.items}
              />
            </Card>
            <ResourceUses uses={uses} />
          </>
        }
      >
        <Card className="overflow-hidden">
          <CardHeader title="Preview" />
          <ResourcePreview {...resource} />
        </Card>
      </PageColumns>
    </>
  );
}
