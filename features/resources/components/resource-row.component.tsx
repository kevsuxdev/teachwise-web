import { ListRow } from "@/components/shared/list-row.component";
import { RowLink } from "@/components/ui/row-link.component";
import { ResourceMenu } from "@/features/resources/components/resource-menu.component";
import { TagList } from "@/features/resources/components/tag-list.component";
import {
  KIND_LABELS,
  type Resource,
  type ResourceFolder,
} from "@/features/resources/types/resource.type";
import { formatCount } from "@/lib/format-count";
import { formatDate, toCalendarDate } from "@/lib/format-date";
import { formatFileSize } from "@/lib/format-file-size";

type ResourceRowProps = {
  resource: Resource;
  folders: ResourceFolder[];
  timeZone: string;
  columns: string;
  hasFolderColumn: boolean;
};

export function ResourceRow({
  resource,
  folders,
  timeZone,
  columns,
  hasFolderColumn,
}: ResourceRowProps) {
  const { id, name, kind, sizeBytes, tags, folder, useCount, createdAt } =
    resource;

  return (
    <ListRow className={columns}>
      <ResourceMenu
        resource={{ id, name, folder, tags, useCount }}
        folders={folders}
      >
        <div className="min-w-0 pr-9 @3xl:pr-0">
          <h3 className="text-base font-medium break-words">
            <RowLink href={`/resources/${id}`}>{name}</RowLink>
          </h3>
          <p className="text-muted">
            <span className="sr-only">Type: </span>
            {KIND_LABELS[kind]}
            <span className="tabular-nums @3xl:hidden">
              , {formatFileSize(sizeBytes)}
            </span>
          </p>
          <TagList tags={tags} />
        </div>
        {hasFolderColumn && (
          <p className="min-w-0 break-words text-muted empty:hidden @3xl:text-foreground @3xl:empty:block">
            {folder && (
              <>
                <span className="@3xl:sr-only">In </span>
                {folder.name}
              </>
            )}
          </p>
        )}
        <p className="hidden text-right tabular-nums @3xl:block">
          <span className="sr-only">Size: </span>
          {formatFileSize(sizeBytes)}
        </p>
        <p className="text-muted">
          <span className="@3xl:sr-only">Added </span>
          {formatDate(toCalendarDate(new Date(createdAt), timeZone))}
        </p>
        <p className="hidden text-muted tabular-nums @3xl:block">
          {useCount === 0 ? "Not used yet" : formatCount(useCount, "time")}
        </p>
      </ResourceMenu>
    </ListRow>
  );
}
