import { FolderIcon } from "@/components/icons/folder.icon";
import { EmptyMessage } from "@/components/shared/empty-message.component";
import { ListCard } from "@/components/shared/list-card.component";
import { ListRow } from "@/components/shared/list-row.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { ConfirmButton } from "@/components/ui/confirm-button.component";
import { RowLink } from "@/components/ui/row-link.component";
import { removeFolder } from "@/features/resources/actions/resource.action";
import { FolderForm } from "@/features/resources/components/folder-form.component";
import { getFolders } from "@/features/resources/services/resource.service";
import { formatCount } from "@/lib/format-count";

export async function FolderList() {
  const { items } = await getFolders();

  return (
    <ListCard
      toolbar={
        <CardHeader title="Your folders">
          <FolderForm>Add a folder</FolderForm>
        </CardHeader>
      }
    >
      {items.length === 0 ? (
        <EmptyMessage
          icon={<FolderIcon />}
          title="No folders yet"
          text="Make one for each unit, subject or term, whatever helps you find files."
        />
      ) : (
        <ul className="divide-y divide-border">
          {items.map(({ fileCount, ...folder }) => (
            <ListRow
              key={folder.id}
              isCompact
              className="grid-cols-[minmax(0,1fr)_auto]"
            >
              <div className="min-w-0 py-1.5">
                <h3 className="text-base font-medium break-words">
                  <RowLink href={`/resources?folderId=${folder.id}`}>
                    {folder.name}
                  </RowLink>
                </h3>
                <p className="text-muted tabular-nums">
                  {formatCount(fileCount, "file")}
                </p>
              </div>
              <div className="relative -mr-3 flex">
                <FolderForm folder={folder} variant="quiet">
                  Rename
                </FolderForm>
                <ConfirmButton
                  variant="quiet"
                  label={`Delete ${folder.name}`}
                  title={`Delete ${folder.name}?`}
                  description="Only the folder is deleted. Its files stay in your resources."
                  confirmLabel="Delete folder"
                  pendingLabel="Deleting…"
                  action={removeFolder.bind(null, folder.id)}
                >
                  Delete
                </ConfirmButton>
              </div>
            </ListRow>
          ))}
        </ul>
      )}
    </ListCard>
  );
}
