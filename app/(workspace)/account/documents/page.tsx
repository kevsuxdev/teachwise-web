import type { Metadata } from "next";
import { Suspense } from "react";
import { FormSkeleton } from "@/components/shared/form-skeleton.component";
import { AccountSection } from "@/features/account/components/account-section.component";
import { DocumentHeaderSettings } from "@/features/document-header/components/document-header-settings.component";

export const metadata: Metadata = { title: "Document header and footer" };

export default function DocumentsPage() {
  return (
    <AccountSection
      title="Document header and footer"
      description="Shown on everything you print or save as PDF, and in your Word and Excel files."
    >
      <Suspense
        fallback={<FormSkeleton label="Loading your header and footer" />}
      >
        <DocumentHeaderSettings />
      </Suspense>
    </AccountSection>
  );
}
