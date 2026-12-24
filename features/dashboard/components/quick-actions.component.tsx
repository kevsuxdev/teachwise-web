import { BookIcon } from "@/components/icons/book.icon";
import { CalendarIcon } from "@/components/icons/calendar.icon";
import { ClipboardIcon } from "@/components/icons/clipboard.icon";
import { ButtonLink } from "@/components/ui/button-link.component";
import { CreateClassLink } from "@/features/classes/components/create-class-link.component";

const ACTIONS = [
  { href: "/lesson-plans/new", label: "Plan a lesson", Icon: BookIcon },
  { href: "/assessments/new", label: "Add an assessment", Icon: ClipboardIcon },
  { href: "/deadlines/new", label: "Add a deadline", Icon: CalendarIcon },
];

export function QuickActions() {
  return (
    <nav
      aria-label="Quick actions"
      className="mb-8 flex flex-wrap gap-3 *:grow sm:*:grow-0"
    >
      <CreateClassLink />
      {ACTIONS.map(({ href, label, Icon }) => (
        <ButtonLink key={href} href={href} variant="secondary">
          <Icon className="size-5 shrink-0 text-muted" />
          {label}
        </ButtonLink>
      ))}
    </nav>
  );
}
