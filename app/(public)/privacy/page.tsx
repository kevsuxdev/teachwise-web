import type { Metadata } from "next";
import { PrivacyNotice } from "@/features/privacy/components/privacy-notice.component";

export const metadata: Metadata = {
  title: "Privacy notice",
  description:
    "What Teachwise keeps, why, who else handles it and your choices.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return <PrivacyNotice />;
}
