"use client";

import { usePathname } from "next/navigation";
import { AlertIcon } from "@/components/icons/alert.icon";
import { TextLink } from "@/components/ui/text-link.component";

const PLAN_PATH = "/account/plan";

export function PlanNoticeBar({ notice }: { notice: string }) {
  if (usePathname() === PLAN_PATH) {
    return null;
  }

  return (
    <div
      role="status"
      className="flex gap-2.5 border-b border-border bg-warning-surface px-4 py-3 text-sm sm:px-6 lg:px-10 print:hidden"
    >
      <AlertIcon className="size-5 shrink-0 text-warning" />
      <p className="text-pretty">
        {notice} <TextLink href={PLAN_PATH}>Choose a plan</TextLink>
      </p>
    </div>
  );
}
