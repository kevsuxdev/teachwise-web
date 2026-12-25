import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button-link.component";
import { PublicFrame } from "@/features/marketing/components/public-frame.component";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PublicFrame>
      <div className="m-auto max-w-md px-6 py-24 text-center motion-safe:animate-rise">
        <h1 className="text-3xl font-semibold tracking-tight">
          We couldn’t find this page
        </h1>
        <p className="mt-3 mb-7 text-pretty text-muted">
          It may have been removed, or the link may be wrong.
        </p>
        <ButtonLink href="/">Go to the home page</ButtonLink>
      </div>
    </PublicFrame>
  );
}
