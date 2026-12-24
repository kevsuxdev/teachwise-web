import Link from "next/link";
import type { ComponentProps } from "react";
import { ChevronDownIcon } from "@/components/icons/chevron-down.icon";

export function BackLink({ children, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      className="mb-4 flex w-fit items-center gap-1 rounded-sm text-sm font-medium text-link underline-offset-4 hover:underline print:hidden"
      {...props}
    >
      <ChevronDownIcon className="-ml-1 size-5 shrink-0 rotate-90" />
      {children}
    </Link>
  );
}
