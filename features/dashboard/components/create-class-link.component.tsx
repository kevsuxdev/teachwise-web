import { PlusIcon } from "@/components/icons/plus.icon";
import { ButtonLink } from "@/components/ui/button-link.component";

export function CreateClassLink() {
  return (
    <ButtonLink href="/classes/new">
      <PlusIcon className="size-5 shrink-0" />
      Create a class
    </ButtonLink>
  );
}
