import type { Metadata } from "next";
import { Terms } from "@/features/marketing/components/terms.component";

export const metadata: Metadata = {
  title: "Terms",
  description:
    "The rules for using Teachwise: your account, student records, plans, payments and your content.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return <Terms />;
}
