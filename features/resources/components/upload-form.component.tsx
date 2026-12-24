"use client";

import { useRef, useState, type SubmitEvent } from "react";
import { Button } from "@/components/ui/button.component";
import { FormMessage } from "@/components/ui/form-message.component";
import { UploadDialog } from "@/features/resources/components/upload-dialog.component";
import { UploadFileField } from "@/features/resources/components/upload-file-field.component";
import { UploadProblems } from "@/features/resources/components/upload-problems.component";
import { UploadingLabel } from "@/features/resources/components/uploading-label.component";
import { useUpload } from "@/features/resources/hooks/upload.hook";
import {
  keepFiles,
  readUploadForm,
} from "@/features/resources/services/upload-form.service";
import {
  createSuccessMessages,
  createUnfinishedMessages,
} from "@/features/resources/services/upload-text.service";
import type { ResourceTarget } from "@/features/resources/types/resource.type";
import { NO_UPLOAD_MESSAGES } from "@/features/resources/types/upload.type";

type UploadFormProps = { target: ResourceTarget; maxFiles: number };

export function UploadForm({ target, maxFiles }: UploadFormProps) {
  const formElement = useRef<HTMLFormElement>(null);
  const [{ success, problems, fieldErrors }, setMessages] =
    useState(NO_UPLOAD_MESSAGES);
  const { upload, isUploading, showDialog, dialog } = useUpload(target);

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isUploading) {
      return;
    }

    const form = event.currentTarget;
    const { files, details, refusal } = readUploadForm(form, maxFiles);
    setMessages(refusal ?? NO_UPLOAD_MESSAGES);

    if (refusal) {
      return;
    }

    const unfinished = await upload(files, details);

    if (unfinished.length === 0) {
      form.reset();
      setMessages(createSuccessMessages(files));
      return;
    }

    keepFiles(
      form,
      unfinished.map(({ file }) => file),
    );
    setMessages(createUnfinishedMessages(files.length, unfinished));
  }

  return (
    <>
      <form
        ref={formElement}
        onSubmit={submit}
        noValidate
        className="flex flex-col gap-5"
      >
        {success && (
          <FormMessage tone="success">
            <span className="break-words">{success}</span>
          </FormMessage>
        )}
        <UploadProblems problems={problems} />
        <UploadFileField maxFiles={maxFiles} errors={fieldErrors?.file} />
        {isUploading ? (
          <Button
            variant="secondary"
            aria-haspopup="dialog"
            className="self-start"
            onClick={showDialog}
          >
            <UploadingLabel items={dialog.items} />
          </Button>
        ) : (
          <Button type="submit" variant="secondary" className="self-start">
            Attach
          </Button>
        )}
      </form>
      <UploadDialog
        {...dialog}
        onRetry={() => formElement.current?.requestSubmit()}
      />
    </>
  );
}
