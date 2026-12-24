import { DownloadIcon } from "@/components/icons/download.icon";
import { TrashIcon } from "@/components/icons/trash.icon";
import { BackLink } from "@/components/shared/back-link.component";
import { PageColumns } from "@/components/shared/page-columns.component";
import { PageHeader } from "@/components/shared/page-header.component";
import { getButtonClassName } from "@/components/ui/button.component";
import { Card } from "@/components/ui/card.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { ConfirmButton } from "@/components/ui/confirm-button.component";
import { removeOpenResource } from "@/features/resources/actions/resource.action";
import { ResourceForm } from "@/features/resources/components/resource-form.component";
import { ResourcePreview } from "@/features/resources/components/resource-preview.component";
import { ResourceUses } from "@/features/resources/components/resource-uses.component";
import { ResourceWarning } from "@/features/resources/components/resource-warning.component";
import {
  describeResource,
  getFolderPage,
} from "@/features/resources/services/resource-text.service";
import {
  getFolders,
  getResource,
} from "@/features/resources/services/resource.service";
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
      <BackLink href={folder ? getFolderPage(folder.id) : "/resources"}>
        {folder?.name ?? "All resources"}
      </BackLink>
      <PageHeader
        title={name}
        description={`${describeResource(resource)}, added ${formatDate(addedOn)}`}
        action={
          <div className="flex flex-wrap gap-3">
            <a
              href={`/resources/${id}/file`}
              className={getButtonClassName("primary")}
            >
              <DownloadIcon className="size-5 shrink-0" />
              Download
            </a>
            <ConfirmButton
              variant="secondary-danger"
              title={`Delete ${name}?`}
              description={<ResourceWarning useCount={useCount} />}
              confirmLabel="Delete file"
              pendingLabel="Deleting…"
              action={removeOpenResource.bind(null, id, folder?.id)}
            >
              <TrashIcon className="size-5 shrink-0" />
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
