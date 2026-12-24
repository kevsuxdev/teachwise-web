import type { ReactNode } from "react";
import { ChevronDownIcon } from "@/components/icons/chevron-down.icon";
import { getButtonClassName } from "@/components/ui/button.component";
import { MenuButton } from "@/components/ui/menu-button.component";

type OptionsMenuProps = { label?: string; children: ReactNode };

export function OptionsMenu({ label = "Options", children }: OptionsMenuProps) {
  return (
    <MenuButton
      isAnchored
      trigger={
        <>
          {label}
          <ChevronDownIcon className="-mr-1 size-5 shrink-0" />
        </>
      }
      triggerClassName={`${getButtonClassName("secondary")} print:hidden`}
      panelClassName="absolute m-0 w-60 p-1.5"
    >
      {children}
    </MenuButton>
  );
}
