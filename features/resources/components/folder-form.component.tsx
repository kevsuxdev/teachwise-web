"use client";

import type { ReactNode } from "react";
import type { ButtonVariant } from "@/components/ui/button.component";
import { DialogForm } from "@/components/ui/dialog-form.component";
import { TextField } from "@/components/ui/text-field.component";
import { saveFolder } from "@/features/resources/actions/resource.action";
import type { ResourceFolder } from "@/features/resources/types/resource.type";

type FolderFormProps = {
  folder?: ResourceFolder;
  variant?: ButtonVariant;
  children: ReactNode;
};

export function FolderForm({ folder, variant, children }: FolderFormProps) {
  return (
    <DialogForm
      title={folder ? "Rename folder" : "Add a folder"}
      label={folder && `Rename ${folder.name}`}
      variant={variant}
      trigger={children}
      submitLabel="Save folder"
      action={saveFolder.bind(null, folder?.id)}
    >
      {(fieldErrors) => (
        <TextField
          label="Folder name"
          name="folderName"
          autoComplete="off"
          defaultValue={folder?.name}
          errors={fieldErrors?.folderName}
        />
      )}
    </DialogForm>
  );
}
