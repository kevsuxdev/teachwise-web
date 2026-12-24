import { PlusIcon } from "@/components/icons/plus.icon";
import { ButtonLink } from "@/components/ui/button-link.component";

export function CreateQuizLink() {
  return (
    <ButtonLink href="/quizzes/new">
      <PlusIcon className="size-5 shrink-0" />
      Create a quiz
    </ButtonLink>
  );
}
