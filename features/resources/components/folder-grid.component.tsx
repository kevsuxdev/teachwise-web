import { FolderTile } from "@/features/resources/components/folder-tile.component";
import type { FolderWithUse } from "@/features/resources/types/resource.type";

export function FolderGrid({ folders }: { folders: FolderWithUse[] }) {
  return (
    <section>
      <h2 className="mb-3 font-semibold">Folders</h2>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">
        {folders.map((folder) => (
          <FolderTile key={folder.id} folder={folder} />
        ))}
      </ul>
    </section>
  );
}
