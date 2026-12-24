import type { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header.component";
import { PageMain } from "@/components/shared/page-main.component";
import { Card } from "@/components/ui/card.component";
import { DeadlineForm } from "@/features/deadlines/components/deadline-form.component";

export const metadata: Metadata = { title: "Add a deadline" };

export default function NewDeadlinePage() {
  return (
    <PageMain>
      <PageHeader title="Add a deadline" />
      <Card className="max-w-2xl p-5 sm:p-6">
        <DeadlineForm />
      </Card>
    </PageMain>
  );
}
