import { AccountIcon } from "@/components/icons/account.icon";
import { ThemeToggle } from "@/components/shared/theme-toggle.component";
import { NavLink } from "@/components/ui/nav-link.component";
import { signOut } from "@/features/auth/actions/auth.action";
import { SignOutForm } from "@/features/auth/components/sign-out-form.component";

export function AccountPanel() {
  return (
    <div className="flex flex-col gap-0.5">
      <NavLink
        href="/account"
        icon={<AccountIcon className="size-5 shrink-0" />}
        neverCurrentFor={["/account/plan"]}
      >
        Your account
      </NavLink>
      <ThemeToggle />
      <SignOutForm label="Sign out" signOut={signOut} variant="menu" />
    </div>
  );
}
