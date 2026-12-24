import type { Metadata } from "next";
import { Suspense } from "react";
import { CardSkeleton } from "@/components/shared/card-skeleton.component";
import { PageHeader } from "@/components/shared/page-header.component";
import { PageMain } from "@/components/shared/page-main.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { AssistantWorkbench } from "@/features/assistant/components/assistant-workbench.component";
import { LockedAssistant } from "@/features/assistant/components/locked-assistant.component";
import { IS_ASSISTANT_LOCKED } from "@/features/assistant/services/assistant-status.service";

export const metadata: Metadata = { title: "AI assistant" };

export const maxDuration = 60;

export default function AssistantPage({
  searchParams,
}: PageProps<"/assistant">) {
  if (IS_ASSISTANT_LOCKED) {
    return (
      <PageMain>
        <PageHeader title="AI assistant" />
        <LockedAssistant />
      </PageMain>
    );
  }

  return (
    <PageMain>
      <PageHeader
        title="AI assistant"
        description="Get a first draft, then check it and make it your own."
        action={
          <ButtonLink href="/assistant/materials" variant="secondary">
            Saved materials
          </ButtonLink>
        }
      />
      <Suspense fallback={<CardSkeleton label="Loading the AI assistant" />}>
        <AssistantWorkbench searchParams={searchParams} />
      </Suspense>
    </PageMain>
  );
}
