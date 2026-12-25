import { PageHeader } from "@/components/shared/page-header.component";
import { PageMain } from "@/components/shared/page-main.component";
import { PageTabs } from "@/components/shared/page-tabs.component";
import { TabLink } from "@/components/ui/tab-link.component";

export default function AccountLayout({ children }: LayoutProps<"/account">) {
  return (
    <PageMain>
      <PageHeader title="Your account" />
      <PageTabs label="Account">
        <TabLink href="/account">Profile</TabLink>
        <TabLink href="/account/plan">Plan</TabLink>
        <TabLink href="/account/preferences">Preferences</TabLink>
        <TabLink href="/account/documents">Documents</TabLink>
        <TabLink href="/account/security">Security</TabLink>
      </PageTabs>
      {children}
    </PageMain>
  );
}
