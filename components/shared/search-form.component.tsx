import Form from "next/form";
import { Button } from "@/components/ui/button.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { FIELD_CLASS_NAME } from "@/components/ui/form-field.component";

type SearchFormProps = {
  path: string;
  label: string;
  search?: string;
};

export function SearchForm({ path, label, search }: SearchFormProps) {
  return (
    <Form
      key={search}
      action={path}
      role="search"
      className="flex flex-wrap gap-3 border-b border-border px-5 py-4 sm:px-6"
    >
      <input
        type="search"
        name="search"
        aria-label={label}
        placeholder={label}
        defaultValue={search}
        className={`${FIELD_CLASS_NAME} flex-1 basis-48`}
      />
      <Button type="submit" variant="secondary">
        Search
      </Button>
      {search && (
        <ButtonLink href={path} variant="quiet">
          Clear
        </ButtonLink>
      )}
    </Form>
  );
}
