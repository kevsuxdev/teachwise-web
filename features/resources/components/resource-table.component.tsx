import { ListColumns } from "@/components/shared/list-columns.component";
import { ResourceRow } from "@/features/resources/components/resource-row.component";
import { getFolders } from "@/features/resources/services/resource.service";
import type { Resource } from "@/features/resources/types/resource.type";

const COLUMNS = "@3xl:grid-cols-[minmax(0,1fr)_5rem_7rem_6.5rem_2.75rem]";
const COLUMNS_WITH_FOLDER =
  "@3xl:grid-cols-[minmax(0,1fr)_minmax(0,10rem)_5rem_7rem_6.5rem_2.75rem]";

type ResourceTableProps = {
  resources: Resource[];
  timeZone: string;
  hasFolderColumn?: boolean;
};

export async function ResourceTable({
  resources,
  timeZone,
  hasFolderColumn = false,
}: ResourceTableProps) {
  const { items: folders } = await getFolders();
  const columns = hasFolderColumn ? COLUMNS_WITH_FOLDER : COLUMNS;

  return (
    <>
      <ListColumns className={columns}>
        <span>File</span>
        {hasFolderColumn && <span>Folder</span>}
        <span className="text-right">Size</span>
        <span>Added</span>
        <span>Used</span>
      </ListColumns>
      <ul className="divide-y divide-border">
        {resources.map((resource) => (
          <ResourceRow
            key={resource.id}
            resource={resource}
            folders={folders}
            timeZone={timeZone}
            columns={columns}
            hasFolderColumn={hasFolderColumn}
          />
        ))}
      </ul>
    </>
  );
}
