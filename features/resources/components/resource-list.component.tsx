import { redirect } from "next/navigation";
import { FolderIcon } from "@/components/icons/folder.icon";
import { EmptyMessage } from "@/components/shared/empty-message.component";
import { ListCard } from "@/components/shared/list-card.component";
import { ListColumns } from "@/components/shared/list-columns.component";
import { ListFilters } from "@/components/shared/list-filters.component";
import { NoMatches } from "@/components/shared/no-matches.component";
import { Pagination } from "@/components/shared/pagination.component";
import {
  RESOURCE_COLUMNS,
  ResourceRow,
} from "@/features/resources/components/resource-row.component";
import { StorageMeter } from "@/features/resources/components/storage-meter.component";
import { UploadLink } from "@/features/resources/components/upload-link.component";
import {
  createResourceSelects,
  readResourceFilters,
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

type ResourceListProps = Pick<PageProps<"/resources">, "searchParams">;

export async function ResourceList({ searchParams }: ResourceListProps) {
  const params = await searchParams;
  const filters = readResourceFilters(params);
  const page = parsePageNumber(params.page);
  const isFiltered = Object.values(filters).some(Boolean);
  const [{ items, total }, folders, tags, storage, timeZone] =
    await Promise.all([
      getResources({ ...filters, page }),
      getFolders(),
      getResourceTags(),
      getStorageUse(),
      getTimeZone(),
    ]);

  if (items.length === 0 && page > 1) {
    redirect(PATH);
  }

  const summary = describeResults(total, isFiltered, "file");

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <p className="text-sm text-muted tabular-nums">{summary}</p>
        <StorageMeter {...storage} />
      </div>
      <ListCard
        toolbar={
          (total > 0 || isFiltered) && (
            <ListFilters
              path={PATH}
              label="Resources"
              searchLabel="Search by name or tag"
              filters={filters}
              isFiltered={isFiltered}
              summary={summary}
              selects={createResourceSelects(folders.items, tags)}
            />
          )
        }
      >
        {total === 0 && isFiltered && <NoMatches title="No files match" />}
        {total === 0 && !isFiltered && (
          <EmptyMessage
            icon={<FolderIcon />}
            title="No files yet"
            text={
              storage.canUpload
                ? "Upload a worksheet, slides or a photo once, then attach it to as many lessons and assessments as you like."
                : "File uploads aren’t set up yet."
            }
          >
            {storage.canUpload && <UploadLink />}
          </EmptyMessage>
        )}
        {total > 0 && (
          <>
            <ListColumns className={RESOURCE_COLUMNS}>
              <span>File</span>
              <span>Folder</span>
              <span className="text-right">Size</span>
              <span>Added</span>
              <span>Used</span>
            </ListColumns>
            <ul className="divide-y divide-border">
              {items.map((resource) => (
                <ResourceRow
                  key={resource.id}
                  timeZone={timeZone}
                  {...resource}
                />
              ))}
            </ul>
          </>
        )}
        <Pagination path={PATH} filters={filters} page={page} total={total} />
      </ListCard>
    </>
  );
}
