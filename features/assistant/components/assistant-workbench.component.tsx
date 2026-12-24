import type { ReactNode } from "react";
import { Card } from "@/components/ui/card.component";
import { DraftForm } from "@/features/assistant/components/draft-form.component";
import { ExampleList } from "@/features/assistant/components/example-list.component";
import { getAiUsage } from "@/features/assistant/services/ai-draft.service";
import { findDraftStart } from "@/features/assistant/services/draft-start.service";
import { getClasses } from "@/features/classes/services/class.service";
import { getPreferences } from "@/features/preferences/services/preferences.service";
import { formatDate } from "@/lib/format-date";
import { findRecordId } from "@/lib/record-id";

type AssistantWorkbenchProps = Pick<PageProps<"/assistant">, "searchParams">;

export async function AssistantWorkbench({
  searchParams,
}: AssistantWorkbenchProps) {
  const [params, usage, { items: classes }, preferences] = await Promise.all([
    searchParams,
    getAiUsage(),
    getClasses(),
    getPreferences(),
  ]);
  const { isAvailable, usedCount, monthlyLimit, resetsOn } = usage;
  const resetDate = formatDate(resetsOn);

  if (!isAvailable) {
    return (
      <Notice title="The AI assistant isn’t set up yet">
        Everything else in Teachwise works without it. Materials you saved
        earlier are still in Saved materials.
      </Notice>
    );
  }

  if (usedCount >= monthlyLimit) {
    return (
      <Notice title="You’ve used all your AI drafts for this month">
        You used {usedCount} of {monthlyLimit}. You can write new ones from{" "}
        {resetDate}. Your saved drafts stay available.
      </Notice>
    );
  }

  return (
    <>
      <p className="mb-5 text-muted">
        {usedCount} of {monthlyLimit} drafts used this month. The count starts
        again on {resetDate}.
      </p>
      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,48rem)_minmax(0,20rem)]">
        <Card className="p-5 sm:p-6">
          <DraftForm
            key={JSON.stringify(params)}
            start={findDraftStart(params)}
            classes={classes}
            preferences={preferences}
            defaultClassId={findRecordId(params.classId)}
          />
        </Card>
        <ExampleList />
      </div>
    </>
  );
}

function Notice({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Card className="flex max-w-2xl flex-col gap-2 p-5 sm:p-6">
      <h2 className="font-semibold">{title}</h2>
      <p className="text-pretty text-muted">{children}</p>
    </Card>
  );
}
