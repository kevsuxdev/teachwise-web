"use client";

import type { ReactNode } from "react";
import type { ButtonVariant } from "@/components/ui/button.component";
import { DialogButton } from "@/components/ui/dialog-button.component";
import { FolderFields } from "@/features/resources/components/folder-fields.component";
import type { ColoredFolder } from "@/features/resources/types/resource.type";

type FolderFormProps = {
  folder?: ColoredFolder;
  variant?: ButtonVariant;
  children: ReactNode;
};

export function FolderForm({ folder, variant, children }: FolderFormProps) {
  return (
    <DialogButton
      title={folder ? "Edit folder" : "New folder"}
      variant={variant}
      trigger={children}
    >
      {(close) => <FolderFields folder={folder} onClose={close} />}
    </DialogButton>
  );
}
