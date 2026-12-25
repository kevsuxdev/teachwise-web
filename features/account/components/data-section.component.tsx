import { SettingRow } from "@/components/shared/setting-row.component";
import { getButtonClassName } from "@/components/ui/button.component";
import { TextLink } from "@/components/ui/text-link.component";
import { AccountSection } from "@/features/account/components/account-section.component";
import { DeleteAccountButton } from "@/features/account/components/delete-account-button.component";

export function DataSection() {
  return (
    <AccountSection
      title="Your data"
      description={
        <>
          Take a copy with you, or delete everything. Our{" "}
          <TextLink href="/privacy">privacy notice</TextLink> explains what we
          keep and why.
        </>
      }
      hasRows
    >
      <SettingRow
        title="A copy of your records"
        text="One JSON file with everything except the files you uploaded: download those from your resources. Each class also has Excel and CSV downloads."
      >
        <a href="/account/export" className={getButtonClassName("secondary")}>
          Download your data
        </a>
      </SettingRow>
      <SettingRow
        title="Delete your account"
        text="This deletes your account and everything in it right away. It can’t be undone."
      >
        <DeleteAccountButton />
      </SettingRow>
    </AccountSection>
  );
}
