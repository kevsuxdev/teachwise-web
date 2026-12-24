import { PlusIcon } from "@/components/icons/plus.icon";
import { ButtonLink } from "@/components/ui/button-link.component";

export function AddQuestionLink() {
  return (
    <ButtonLink href="/quizzes/questions/new">
      <PlusIcon className="size-5 shrink-0" />
      Add a question
    </ButtonLink>
  );
}
