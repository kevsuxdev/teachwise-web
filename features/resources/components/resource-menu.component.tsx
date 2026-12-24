"use client";

import type { ReactNode } from "react";
import { RecordMenu } from "@/components/shared/record-menu.component";
import { DialogFields } from "@/components/ui/dialog-fields.component";
import { TextField } from "@/components/ui/text-field.component";
import {
  removeResource,
  updateResource,
} from "@/features/resources/actions/resource.action";
import { ResourceFields } from "@/features/resources/components/resource-fields.component";
import { ResourceWarning } from "@/features/resources/components/resource-warning.component";
import type {
  Resource,
  ResourceFolder,
} from "@/features/resources/types/resource.type";
import { INITIAL_FORM_STATE } from "@/lib/form-state";

type ResourceMenuProps = {
  resource: Pick<Resource, "id" | "name" | "folder" | "tags" | "useCount">;
  folders: ResourceFolder[];
  children: ReactNode;
};

export function ResourceMenu({
  resource,
  folders,
  children,
}: ResourceMenuProps) {
  const { id, name, folder, tags, useCount } = resource;

  return (
    <RecordMenu
      noun="file"
      name={name}
      buttonClassName="absolute top-2 right-2 @3xl:relative @3xl:top-auto @3xl:right-auto"
      warning={<ResourceWarning useCount={useCount} />}
      removeAction={removeResource.bind(null, id)}
      renderForm={(close) => (
        <DialogFields
          submitLabel="Save file"
          action={updateResource.bind(null, id, INITIAL_FORM_STATE)}
          onClose={close}
        >
          {(fieldErrors) => (
            <>
              <TextField
                label="File name"
                name="fileName"
                autoComplete="off"
                defaultValue={name}
                errors={fieldErrors?.fileName}
              />
              <ResourceFields
                folders={folders}
                folderId={folder?.id}
                tags={tags}
                fieldErrors={fieldErrors}
              />
            </>
          )}
        </DialogFields>
      )}
    >
      {children}
    </RecordMenu>
  );
}
