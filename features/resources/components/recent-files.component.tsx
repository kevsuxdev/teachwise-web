import { ListCard } from "@/components/shared/list-card.component";
import { ResourceTable } from "@/features/resources/components/resource-table.component";
import { getResources } from "@/features/resources/services/resource.service";

const SHOWN_FILES = 5;

export async function RecentFiles({ timeZone }: { timeZone: string }) {
  const { items } = await getResources({ page: 1, pageSize: SHOWN_FILES });

  return (
    <section>
      <h2 className="mb-3 font-semibold">Recently added</h2>
      <ListCard>
        <ResourceTable resources={items} timeZone={timeZone} hasFolderColumn />
      </ListCard>
    </section>
  );
}
