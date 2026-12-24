"use client";

import { DialogFields } from "@/components/ui/dialog-fields.component";
import { TextField } from "@/components/ui/text-field.component";
import { saveFolder } from "@/features/resources/actions/resource.action";
import { FolderColorField } from "@/features/resources/components/folder-color-field.component";
import type { ColoredFolder } from "@/features/resources/types/resource.type";

type FolderFieldsProps = { folder?: ColoredFolder; onClose: () => void };

export function FolderFields({ folder, onClose }: FolderFieldsProps) {
  return (
    <DialogFields
      submitLabel="Save folder"
      action={saveFolder.bind(null, folder?.id)}
      onClose={onClose}
    >
      {(fieldErrors) => (
        <>
          <TextField
            label="Folder name"
            name="folderName"
            autoComplete="off"
            defaultValue={folder?.name}
            errors={fieldErrors?.folderName}
          />
          <FolderColorField defaultColor={folder?.color ?? null} />
        </>
      )}
    </DialogFields>
  );
}
