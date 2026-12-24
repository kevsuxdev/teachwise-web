"use client";

import { useState, type SubmitEvent } from "react";
import { SpinnerIcon } from "@/components/icons/spinner.icon";
import { Button } from "@/components/ui/button.component";
import { FileField } from "@/components/ui/file-field.component";
import { FormMessage } from "@/components/ui/form-message.component";
import { attachFile } from "@/features/lesson-plans/services/attach-file.service";
import { ATTACHMENT_EXTENSIONS } from "@/features/lesson-plans/types/lesson-attachment.type";
import { INITIAL_FORM_STATE } from "@/lib/form-state";

export function AttachmentForm({ lessonPlanId }: { lessonPlanId: string }) {
  const [state, setState] = useState(INITIAL_FORM_STATE);
  const [progress, setProgress] = useState<number>();
  const isUploading = progress !== undefined;

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const file = new FormData(form).get("file");

    if (!(file instanceof File)) {
      return;
    }

    setState(INITIAL_FORM_STATE);
    setProgress(0);
    const result = await attachFile(lessonPlanId, file, setProgress);
    setProgress(undefined);
    setState(result);

    if (result.status === "success") {
      form.reset();
    }
  }

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-5">
      {state.message && (
        <FormMessage tone={state.status === "success" ? "success" : "error"}>
          <span className="break-words">{state.message}</span>
        </FormMessage>
      )}
      <FileField
        label="Add a file"
        name="file"
        accept={ATTACHMENT_EXTENSIONS.join(",")}
        hint="PDF, Word, PowerPoint, Excel, text or image, up to 20 MB."
        errors={state.fieldErrors?.file}
      />
      <Button
        type="submit"
        variant="secondary"
        disabled={isUploading}
        className="self-start"
      >
        {isUploading ? (
          <>
            <SpinnerIcon className="size-4 motion-safe:animate-spin" />
            <span className="tabular-nums">Uploading {progress}%</span>
          </>
        ) : (
          "Attach file"
        )}
      </Button>
    </form>
  );
}
