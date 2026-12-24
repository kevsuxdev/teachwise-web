import { PlusIcon } from "@/components/icons/plus.icon";
import { ButtonLink } from "@/components/ui/button-link.component";

export function PlanLessonLink() {
  return (
    <ButtonLink href="/lesson-plans/new">
      <PlusIcon className="size-5 shrink-0" />
      Plan a lesson
    </ButtonLink>
  );
}
