"use client";

import { useState } from "react";
import { PlusIcon } from "@/components/icons/plus.icon";
import { Button } from "@/components/ui/button.component";
import { Modal } from "@/components/ui/modal.component";
import { UploadDialog } from "@/features/resources/components/upload-dialog.component";
import { UploadFilesForm } from "@/features/resources/components/upload-files-form.component";
import { UploadingLabel } from "@/features/resources/components/uploading-label.component";
import { useUpload } from "@/features/resources/hooks/upload.hook";
import type { ResourceFolder } from "@/features/resources/types/resource.type";
import type { UploadDetails } from "@/features/resources/types/upload.type";

type UploadButtonProps = { folders: ResourceFolder[]; folderId?: string };

export function UploadButton({ folders, folderId }: UploadButtonProps) {
  const [isChoosing, setIsChoosing] = useState(false);
  const [unsent, setUnsent] = useState<{
    files: File[];
    details: UploadDetails;
  }>();
  const { upload, isUploading, showDialog, dialog } = useUpload();

  async function send(files: File[], details: UploadDetails) {
    setIsChoosing(false);
    const unfinished = await upload(files, details);
    const hasFailed = unfinished.some(
      ({ result }) => result.status === "error",
    );
    const isCanceled = unfinished.some(
      ({ result }) => result.status === "idle",
    );
    setUnsent({ files: unfinished.map(({ file }) => file), details });

    if (hasFailed && !isCanceled) {
      showDialog();
    }
  }

  return (
    <>
      <Button
        aria-haspopup="dialog"
        onClick={isUploading ? showDialog : () => setIsChoosing(true)}
      >
        {isUploading ? (
          <UploadingLabel items={dialog.items} />
        ) : (
          <>
            <PlusIcon className="size-5 shrink-0" />
            Upload files
          </>
        )}
      </Button>
      <Modal
        title="Upload files"
        isOpen={isChoosing}
        onClose={() => setIsChoosing(false)}
      >
        {isChoosing && (
          <UploadFilesForm
            folders={folders}
            folderId={folderId}
            onCancel={() => setIsChoosing(false)}
            onUpload={send}
          />
        )}
      </Modal>
      <UploadDialog
        {...dialog}
        onRetry={() => unsent && send(unsent.files, unsent.details)}
      />
    </>
  );
}
