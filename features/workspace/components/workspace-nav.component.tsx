import { AccountIcon } from "@/components/icons/account.icon";
import { ClassesIcon } from "@/components/icons/classes.icon";
import { DashboardIcon } from "@/components/icons/dashboard.icon";
import { NavLink } from "@/components/ui/nav-link.component";

export function WorkspaceNav() {
  return (
    <nav aria-label="Main" className="flex flex-col gap-1">
      <NavLink
        href="/dashboard"
        icon={<DashboardIcon className="size-5 shrink-0" />}
      >
        Dashboard
      </NavLink>
      <NavLink
        href="/classes"
        icon={<ClassesIcon className="size-5 shrink-0" />}
      >
        Classes
      </NavLink>
      <NavLink
        href="/account"
        icon={<AccountIcon className="size-5 shrink-0" />}
      >
        Your account
      </NavLink>
    </nav>
  );
}
