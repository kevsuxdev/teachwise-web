import { PlusIcon } from "@/components/icons/plus.icon";
import { ButtonLink } from "@/components/ui/button-link.component";

export function UploadLink() {
  return (
    <ButtonLink href="/resources/upload">
      <PlusIcon className="size-5 shrink-0" />
      Upload files
    </ButtonLink>
  );
}
