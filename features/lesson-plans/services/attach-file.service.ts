import {
  finishAttachment,
  removeAttachment,
  startAttachment,
} from "@/features/lesson-plans/actions/lesson-attachment.action";
import type { FormState } from "@/lib/form-state";
import { uploadFile } from "@/lib/upload-file";

const UPLOAD_FAILED: FormState = {
  status: "error",
  message:
    "The file couldn’t be uploaded. Check your connection, then try again.",
};

export async function attachFile(
  lessonPlanId: string,
  file: File,
  onProgress: (percent: number) => void,
): Promise<FormState> {
  try {
    const { upload, ...start } = await startAttachment(lessonPlanId, {
      name: file.name,
      sizeBytes: file.size,
    });

    if (!upload) {
      return start;
    }

    if (!(await uploadFile({ ...upload, file, onProgress }))) {
      await removeAttachment(lessonPlanId, upload.id);
      return UPLOAD_FAILED;
    }

    const result = await finishAttachment(lessonPlanId, upload.id);

    return result.status === "success"
      ? { ...result, message: `${file.name} is attached.` }
      : result;
  } catch {
    return UPLOAD_FAILED;
  }
}
