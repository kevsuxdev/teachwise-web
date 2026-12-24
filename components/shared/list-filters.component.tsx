"use client";

import { useRouter } from "next/navigation";
import {
  useEffect,
  useOptimistic,
  useRef,
  useTransition,
  type SubmitEvent,
} from "react";
import { SearchIcon } from "@/components/icons/search.icon";
import { Button } from "@/components/ui/button.component";
import { FIELD_CLASS_NAME } from "@/components/ui/form-field.component";
import { SelectField } from "@/components/ui/select-field.component";
import { createFilteredPath } from "@/lib/list-filters";

const TYPING_PAUSE_MS = 300;
const MAX_SELECTS_IN_NARROW_ROW = 2;

type FilterValues = Record<string, string | undefined>;

type FilterSelect = {
  name: string;
  label: string;
  allLabel: string;
  options: { value: string; label: string }[];
};

type ListFiltersProps = {
  path: string;
  label: string;
  searchLabel?: string;
  filters: FilterValues;
  isFiltered: boolean;
  summary: string;
  selects?: FilterSelect[];
};

export function ListFilters({
  path,
  label,
  searchLabel,
  filters,
  isFiltered,
  summary,
  selects = [],
}: ListFiltersProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [chosenFilters, setChosenFilters] = useOptimistic(filters);
  const formRef = useRef<HTMLFormElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const typingTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const isWide = selects.length > MAX_SELECTS_IN_NARROW_ROW;
  const fieldNames = ["search", ...selects.map(({ name }) => name)];
  const otherFilters = Object.entries(filters).filter(
    ([name, value]) => value && !fieldNames.includes(name),
  );

  useEffect(() => {
    const field = searchRef.current;

    if (field && field !== document.activeElement) {
      field.value = filters.search ?? "";
    }
  }, [filters.search]);

  useEffect(() => () => clearTimeout(typingTimer.current), []);

  function showResults(nextFilters: FilterValues) {
    clearTimeout(typingTimer.current);
    startTransition(() => {
      setChosenFilters(nextFilters);
      router.replace(createFilteredPath(path, nextFilters), { scroll: false });
    });
  }

  function applyFilters() {
    if (!formRef.current) {
      return;
    }

    const entries = [...new FormData(formRef.current)].map(([name, value]) => [
      name,
      String(value).trim() || undefined,
    ]);

    showResults(Object.fromEntries(entries));
  }

  function applyAfterTyping() {
    clearTimeout(typingTimer.current);
    typingTimer.current = setTimeout(applyFilters, TYPING_PAUSE_MS);
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    applyFilters();
  }

  function clearFilters() {
    if (searchRef.current) {
      searchRef.current.value = "";
    }

    (searchRef.current ?? formRef.current?.querySelector("select"))?.focus();

    showResults(Object.fromEntries(otherFilters));
  }

  return (
    <form
      ref={formRef}
      action={path}
      role="search"
      aria-label={label}
      data-pending={isPending || undefined}
      onSubmit={handleSubmit}
      className={`grid grid-cols-2 gap-3 ${isWide ? "@4xl:flex" : "@2xl:flex"}`}
    >
      {otherFilters.map(([name, value]) => (
        <input key={name} type="hidden" name={name} value={value} />
      ))}
      {searchLabel && (
        <div
          className={`relative col-span-2 flex-1 ${isWide ? "@4xl:max-w-lg" : "@2xl:max-w-lg"}`}
        >
          <SearchIcon className="pointer-events-none absolute inset-y-0 left-3 my-auto size-5 text-muted" />
          <input
            ref={searchRef}
            type="search"
            name="search"
            aria-label={searchLabel}
            placeholder={searchLabel}
            autoComplete="off"
            defaultValue={filters.search}
            onChange={applyAfterTyping}
            className={`${FIELD_CLASS_NAME} pl-10`}
          />
        </div>
      )}
      {selects.map(({ name, label: selectLabel, allLabel, options }) => (
        <div
          key={name}
          className={`${isWide ? "@4xl:w-38" : "@2xl:w-44"} ${selects.length === 1 ? "col-span-2" : ""}`}
        >
          <SelectField
            label={selectLabel}
            isLabelHidden
            name={name}
            value={chosenFilters[name] ?? ""}
            onChange={applyFilters}
          >
            <option value="">{allLabel}</option>
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </SelectField>
        </div>
      ))}
      {isFiltered && (
        <Button
          variant="quiet"
          onClick={clearFilters}
          className="justify-self-start"
        >
          Clear filters
        </Button>
      )}
      <p role="status" className="sr-only">
        {summary}
      </p>
    </form>
  );
}
