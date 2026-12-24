import { Card } from "@/components/ui/card.component";
import { StorageMeter } from "@/features/resources/components/storage-meter.component";
import { UploadForm } from "@/features/resources/components/upload-form.component";
import {
  getFolders,
  getStorageUse,
} from "@/features/resources/services/resource.service";

const MAX_FILES_AT_ONCE = 20;

export async function UploadPage() {
  const [folders, storage] = await Promise.all([getFolders(), getStorageUse()]);

  return (
    <Card className="max-w-3xl p-5 sm:p-6">
      {storage.canUpload ? (
        <div className="flex flex-col gap-6">
          <StorageMeter {...storage} />
          <UploadForm
            folders={folders.items}
            maxFiles={MAX_FILES_AT_ONCE}
            submitLabel="Upload"
          />
        </div>
      ) : (
        <p className="text-sm text-muted">File uploads aren’t set up yet.</p>
      )}
    </Card>
  );
}
