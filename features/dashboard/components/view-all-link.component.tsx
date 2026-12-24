import { ChevronDownIcon } from "@/components/icons/chevron-down.icon";
import { ButtonLink } from "@/components/ui/button-link.component";

type ViewAllLinkProps = { href: string; subject: string };

export function ViewAllLink({ href, subject }: ViewAllLinkProps) {
  return (
    <ButtonLink href={href} variant="quiet" className="-my-2 -mr-3">
      <span>
        View all<span className="sr-only"> {subject}</span>
      </span>
      <ChevronDownIcon className="-mx-1 size-4 shrink-0 -rotate-90" />
    </ButtonLink>
  );
}
