import { redirect } from "next/navigation";
import { FolderIcon } from "@/components/icons/folder.icon";
import { PencilIcon } from "@/components/icons/pencil.icon";
import { TrashIcon } from "@/components/icons/trash.icon";
import { EmptyMessage } from "@/components/shared/empty-message.component";
import { ListCard } from "@/components/shared/list-card.component";
import { ListFilters } from "@/components/shared/list-filters.component";
import { NoMatches } from "@/components/shared/no-matches.component";
import { OptionsMenu } from "@/components/shared/options-menu.component";
import { PageActions } from "@/components/shared/page-actions.component";
import { PageHeader } from "@/components/shared/page-header.component";
import { Pagination } from "@/components/shared/pagination.component";
import { RemovalNotice } from "@/components/shared/removal-notice.component";
import { ConfirmButton } from "@/components/ui/confirm-button.component";
import { removeOpenFolder } from "@/features/resources/actions/resource.action";
import { FolderForm } from "@/features/resources/components/folder-form.component";
import { FolderMark } from "@/features/resources/components/folder-mark.component";
import { FolderWarning } from "@/features/resources/components/folder-warning.component";
import { ResourceTable } from "@/features/resources/components/resource-table.component";
import { UploadAction } from "@/features/resources/components/upload-action.component";
import {
  createFileSelects,
  readFileFilters,
} from "@/features/resources/services/resource-filters.service";
import {
  describeFolder,
  getFolderPage,
} from "@/features/resources/services/resource-text.service";
import {
  getFolder,
  getResources,
  getResourceTags,
} from "@/features/resources/services/resource.service";
import { describeResults } from "@/lib/format-count";
import { parsePageNumber } from "@/lib/page";
import { requireRecordId } from "@/lib/record-id";
import { getTimeZone } from "@/lib/today";

type FolderDetailsProps = PageProps<"/resources/folders/[folderId]">;

export async function FolderDetails({
  params,
  searchParams,
}: FolderDetailsProps) {
  const folderId = requireRecordId((await params).folderId);
  const query = await searchParams;
  const filters = readFileFilters(query);
  const page = parsePageNumber(query.page);
  const path = getFolderPage(folderId);
  const isFiltered = Object.values(filters).some(Boolean);
  const [folder, { items, total }, tags, timeZone] = await Promise.all([
    getFolder(folderId),
    getResources({ ...filters, folderId, page }),
    getResourceTags(),
    getTimeZone(),
  ]);

  if (items.length === 0 && page > 1) {
    redirect(path);
  }

  const summary = describeResults(total, isFiltered, "file");

  return (
    <RemovalNotice>
      <PageHeader
        back={{ href: "/resources", label: "Resources" }}
        icon={<FolderMark color={folder.color} className="size-12" />}
        title={folder.name}
        description={describeFolder(folder)}
        action={
          <PageActions>
            <UploadAction folderId={folderId} />
            <OptionsMenu>
              <FolderForm folder={folder} variant="option">
                <PencilIcon className="size-5 shrink-0" />
                Edit folder
              </FolderForm>
              <ConfirmButton
                variant="option-danger"
                title={`Delete ${folder.name}?`}
                description={<FolderWarning folder={folder} />}
                confirmLabel="Delete folder"
                pendingLabel="Deleting…"
                action={removeOpenFolder.bind(null, folderId)}
              >
                <TrashIcon className="size-5 shrink-0" />
                Delete
              </ConfirmButton>
            </OptionsMenu>
          </PageActions>
        }
      />
      <ListCard
        toolbar={
          (total > 0 || isFiltered) && (
            <ListFilters
              path={path}
              label={folder.name}
              searchLabel="Search this folder"
              filters={filters}
              isFiltered={isFiltered}
              summary={summary}
              selects={createFileSelects(tags)}
            />
          )
        }
      >
        {total > 0 && <ResourceTable resources={items} timeZone={timeZone} />}
        {total === 0 && isFiltered && <NoMatches title="No files match" />}
        {total === 0 && !isFiltered && (
          <EmptyMessage
            icon={<FolderIcon />}
            title="This folder is empty"
            text="Upload files here, or open a file you already have and choose this folder in its details."
          />
        )}
        <Pagination path={path} filters={filters} page={page} total={total} />
      </ListCard>
    </RemovalNotice>
  );
}
