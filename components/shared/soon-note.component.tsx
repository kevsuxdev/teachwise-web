import { LockIcon } from "@/components/icons/lock.icon";

export function SoonNote() {
  return (
    <span
      data-note="coming soon"
      className="ml-auto flex items-center gap-1 text-xs"
    >
      <LockIcon className="size-3.5 shrink-0" />
      <span aria-hidden>Soon</span>
      <span className="sr-only">Coming soon</span>
    </span>
  );
}
