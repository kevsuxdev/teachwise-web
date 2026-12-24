import { redirect } from "next/navigation";
import { FolderIcon } from "@/components/icons/folder.icon";
import { EmptyMessage } from "@/components/shared/empty-message.component";
import { ListCard } from "@/components/shared/list-card.component";
import { ListFilters } from "@/components/shared/list-filters.component";
import { NoMatches } from "@/components/shared/no-matches.component";
import { Pagination } from "@/components/shared/pagination.component";
import { RemovalNotice } from "@/components/shared/removal-notice.component";
import { Card } from "@/components/ui/card.component";
import { FolderGrid } from "@/features/resources/components/folder-grid.component";
import { RecentFiles } from "@/features/resources/components/recent-files.component";
import { ResourceTable } from "@/features/resources/components/resource-table.component";
import { StorageMeter } from "@/features/resources/components/storage-meter.component";
import { UploadAction } from "@/features/resources/components/upload-action.component";
import {
  createFileSelects,
  findMatchingFolders,
  NO_FOLDER,
  readFileFilters,
} from "@/features/resources/services/resource-filters.service";
import {
  getFolders,
  getResources,
  getResourceTags,
  getStorageUse,
} from "@/features/resources/services/resource.service";
import { describeResults } from "@/lib/format-count";
import { parsePageNumber } from "@/lib/page";
import { getTimeZone } from "@/lib/today";

const PATH = "/resources";

type ResourceLibraryProps = Pick<PageProps<"/resources">, "searchParams">;

export async function ResourceLibrary({ searchParams }: ResourceLibraryProps) {
  const params = await searchParams;
  const filters = readFileFilters(params);
  const page = parsePageNumber(params.page);
  const isFiltered = Object.values(filters).some(Boolean);
  const [{ items, total }, folders, tags, storage, timeZone] =
    await Promise.all([
      getResources({
        ...filters,
        folderId: isFiltered ? undefined : NO_FOLDER,
        page,
      }),
      getFolders(),
      getResourceTags(),
      getStorageUse(),
      getTimeZone(),
    ]);

  if (items.length === 0 && page > 1) {
    redirect(PATH);
  }

  const summary = describeResults(total, isFiltered, "file");
  const shownFolders = findMatchingFolders(folders.items, filters);
  const hasFilesInFolders = folders.items.some(
    ({ fileCount }) => fileCount > 0,
  );
  const looseFilesTitle = hasFilesInFolders
    ? "Files not in a folder"
    : "Recently added";

  return (
    <RemovalNotice>
      <div className="group flex flex-col gap-6">
        <StorageMeter {...storage} />
        {(total > 0 || hasFilesInFolders || isFiltered) && (
          <Card className="@container *:border-b-0">
            <ListFilters
              path={PATH}
              label="Resources"
              searchLabel="Search all files"
              filters={filters}
              isFiltered={isFiltered}
              summary={summary}
              selects={createFileSelects(tags)}
            />
          </Card>
        )}
        <div className="flex flex-col gap-8 transition-opacity group-has-data-pending:opacity-60">
          {shownFolders.length > 0 && <FolderGrid folders={shownFolders} />}
          {!isFiltered && hasFilesInFolders && (
            <RecentFiles timeZone={timeZone} />
          )}
          {total > 0 && (
            <section>
              <h2 className="mb-3 font-semibold tabular-nums">
                {isFiltered ? summary : looseFilesTitle}
              </h2>
              <ListCard>
                <ResourceTable
                  resources={items}
                  timeZone={timeZone}
                  hasFolderColumn={isFiltered}
                />
                <Pagination
                  path={PATH}
                  filters={filters}
                  page={page}
                  total={total}
                />
              </ListCard>
            </section>
          )}
          {total === 0 && shownFolders.length === 0 && (
            <Card>
              {isFiltered ? (
                <NoMatches title="No files match" />
              ) : (
                <EmptyMessage
                  icon={<FolderIcon />}
                  title="No files yet"
                  text="Upload a worksheet, slides or a photo once, then attach it to as many lessons and assessments as you like."
                >
                  <UploadAction />
                </EmptyMessage>
              )}
            </Card>
          )}
        </div>
      </div>
    </RemovalNotice>
  );
}
