"use client";

import Link from "next/link";
import { RecordMenu } from "@/components/shared/record-menu.component";
import { removeFolder } from "@/features/resources/actions/resource.action";
import { FolderFields } from "@/features/resources/components/folder-fields.component";
import { FolderMark } from "@/features/resources/components/folder-mark.component";
import { FolderWarning } from "@/features/resources/components/folder-warning.component";
import {
  describeFolder,
  getFolderPage,
} from "@/features/resources/services/resource-text.service";
import type { FolderWithUse } from "@/features/resources/types/resource.type";

export function FolderTile({ folder }: { folder: FolderWithUse }) {
  return (
    <li className="relative flex items-center rounded-2xl border border-border bg-card pr-2 transition-colors hover:border-field-border">
      <RecordMenu
        noun="folder"
        name={folder.name}
        buttonClassName="relative"
        warning={<FolderWarning folder={folder} />}
        removeAction={removeFolder.bind(null, folder.id)}
        renderForm={(close) => <FolderFields folder={folder} onClose={close} />}
      >
        <Link
          href={getFolderPage(folder.id)}
          className="flex min-w-0 flex-1 items-center gap-3 py-3.5 pr-2 pl-4 after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none! focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-link"
        >
          <FolderMark color={folder.color} className="size-10" />
          <span className="min-w-0">
            <span title={folder.name} className="block truncate font-medium">
              {folder.name}
            </span>
            <span className="block text-sm text-muted tabular-nums">
              {describeFolder(folder)}
            </span>
          </span>
        </Link>
      </RecordMenu>
    </li>
  );
}
