import {
  discardUpload,
  finishUpload,
  startUpload,
} from "@/features/resources/actions/upload.action";
import { attachResource } from "@/features/resources/actions/resource-link.action";
import type { ResourceTarget } from "@/features/resources/types/resource.type";
import type { NewFile } from "@/features/resources/validations/resource.validation";
import type { FormState } from "@/lib/form-state";
import { uploadFile } from "@/lib/upload-file";

const UPLOAD_FAILED: FormState = {
  status: "error",
  message:
    "The file couldn’t be uploaded. Check your connection, then try again.",
};

type UploadOptions = {
  file: File;
  details: Pick<NewFile, "folderId" | "tags">;
  target?: ResourceTarget;
  onProgress: (percent: number) => void;
};

export async function uploadResource({
  file,
  details,
  target,
  onProgress,
}: UploadOptions): Promise<FormState> {
  try {
    const { upload, ...start } = await startUpload({
      ...details,
      name: file.name,
      sizeBytes: file.size,
    });

    if (!upload) {
      return start;
    }

    if (!(await uploadFile({ ...upload, file, onProgress }))) {
      await discardUpload(upload.id);
      return UPLOAD_FAILED;
    }

    const result = await finishUpload(upload.id);

    return result.status === "success" && target
      ? await attachResource(target, upload.id)
      : result;
  } catch {
    return UPLOAD_FAILED;
  }
}
