import type { ReactNode } from "react";
import { SkipLink } from "@/components/shared/skip-link.component";
import { SiteFooter } from "@/features/marketing/components/site-footer.component";
import { SiteHeader } from "@/features/marketing/components/site-header.component";

export function PublicFrame({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-1 flex-col bg-card">
      <SkipLink />
      <SiteHeader />
      <main id="main" className="flex flex-1 flex-col">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
