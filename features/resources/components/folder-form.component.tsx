"use client";

import type { ReactNode } from "react";
import { DialogButton } from "@/components/ui/dialog-button.component";
import { FolderFields } from "@/features/resources/components/folder-fields.component";
import type { ColoredFolder } from "@/features/resources/types/resource.type";

type FolderFormProps = { folder?: ColoredFolder; children: ReactNode };

export function FolderForm({ folder, children }: FolderFormProps) {
  return (
    <DialogButton
      title={folder ? "Edit folder" : "New folder"}
      trigger={children}
    >
      {(close) => <FolderFields folder={folder} onClose={close} />}
    </DialogButton>
  );
}
