import { UploadButton } from "@/features/resources/components/upload-button.component";
import {
  getFolders,
  getStorageUse,
} from "@/features/resources/services/resource.service";

export async function UploadAction({ folderId }: { folderId?: string }) {
  const [folders, { canUpload }] = await Promise.all([
    getFolders(),
    getStorageUse(),
  ]);

  return canUpload ? (
    <UploadButton folders={folders.items} folderId={folderId} />
  ) : (
    <p className="self-center text-sm text-muted">
      File uploads aren’t set up yet.
    </p>
  );
}
