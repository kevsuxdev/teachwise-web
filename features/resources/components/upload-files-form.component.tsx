"use client";

import { useState, type SubmitEvent } from "react";
import { Button } from "@/components/ui/button.component";
import { DialogActions } from "@/components/ui/dialog-actions.component";
import { ResourceFields } from "@/features/resources/components/resource-fields.component";
import { UploadFileField } from "@/features/resources/components/upload-file-field.component";
import { UploadProblems } from "@/features/resources/components/upload-problems.component";
import { readUploadForm } from "@/features/resources/services/upload-form.service";
import type { ResourceFolder } from "@/features/resources/types/resource.type";
import {
  NO_UPLOAD_MESSAGES,
  type UploadDetails,
} from "@/features/resources/types/upload.type";

const MAX_FILES_AT_ONCE = 20;

type UploadFilesFormProps = {
  folders: ResourceFolder[];
  folderId?: string;
  onCancel: () => void;
  onUpload: (files: File[], details: UploadDetails) => void;
};

export function UploadFilesForm({
  folders,
  folderId,
  onCancel,
  onUpload,
}: UploadFilesFormProps) {
  const [{ problems, fieldErrors }, setMessages] = useState(NO_UPLOAD_MESSAGES);

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const { files, details, refusal } = readUploadForm(
      event.currentTarget,
      MAX_FILES_AT_ONCE,
    );

    if (refusal) {
      setMessages(refusal);
    } else {
      onUpload(files, details);
    }
  }

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-5">
      <UploadProblems problems={problems} />
      <UploadFileField
        maxFiles={MAX_FILES_AT_ONCE}
        errors={fieldErrors?.file}
      />
      <ResourceFields
        folders={folders}
        folderId={folderId}
        fieldErrors={fieldErrors}
      />
      <DialogActions onCancel={onCancel}>
        <Button type="submit">Upload</Button>
      </DialogActions>
    </form>
  );
}
