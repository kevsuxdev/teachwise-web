"use client";

import { useActionState } from "react";
import { FreshOnVisit } from "@/components/shared/fresh-on-visit.component";
import { FormActions } from "@/components/ui/form-actions.component";
import { FormMessage } from "@/components/ui/form-message.component";
import { SubmitButton } from "@/components/ui/submit-button.component";
import { TextField } from "@/components/ui/text-field.component";
import { updateResource } from "@/features/resources/actions/resource.action";
import { ResourceFields } from "@/features/resources/components/resource-fields.component";
import type {
  Resource,
  ResourceFolder,
} from "@/features/resources/types/resource.type";
import { INITIAL_FORM_STATE } from "@/lib/form-state";
import { submitWithoutReset } from "@/lib/submit-without-reset";

type ResourceFormProps = {
  resource: Pick<Resource, "id" | "name" | "folder" | "tags">;
  folders: ResourceFolder[];
};

export function ResourceForm(props: ResourceFormProps) {
  return (
    <FreshOnVisit savedVersion={JSON.stringify(props.resource)}>
      <DetailsForm {...props} />
    </FreshOnVisit>
  );
}

function DetailsForm({ resource, folders }: ResourceFormProps) {
  const [{ status, message, fieldErrors }, action] = useActionState(
    updateResource.bind(null, resource.id),
    INITIAL_FORM_STATE,
  );

  return (
    <form
      action={action}
      onSubmit={submitWithoutReset(action)}
      noValidate
      className="flex flex-col gap-5 p-5 sm:p-6"
    >
      {message && (
        <FormMessage tone={status === "success" ? "success" : "error"}>
          {message}
        </FormMessage>
      )}
      <TextField
        label="File name"
        name="fileName"
        autoComplete="off"
        defaultValue={resource.name}
        errors={fieldErrors?.fileName}
      />
      <ResourceFields
        folders={folders}
        folderId={resource.folder?.id}
        tags={resource.tags}
        fieldErrors={fieldErrors}
      />
      <FormActions>
        <SubmitButton pendingLabel="Saving…">Save details</SubmitButton>
      </FormActions>
    </form>
  );
}
