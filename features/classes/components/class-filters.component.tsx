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
import type { AcademicPeriod } from "@/features/academic-periods/types/academic-period.type";
import type { ClassListFilters } from "@/features/classes/services/class-filters.service";
import type { Subject } from "@/features/subjects/types/subject.type";
import { createFilteredPath } from "@/lib/list-filters";

const TYPING_PAUSE_MS = 300;

type ClassFiltersProps = {
  filters: ClassListFilters;
  isFiltered: boolean;
  subjects: Subject[];
  academicPeriods: AcademicPeriod[];
};

export function ClassFilters({
  filters,
  isFiltered,
  subjects,
  academicPeriods,
}: ClassFiltersProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [chosenFilters, setChosenFilters] = useOptimistic(filters);
  const formRef = useRef<HTMLFormElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const typingTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const field = searchRef.current;

    if (field && field !== document.activeElement) {
      field.value = filters.search ?? "";
    }
  }, [filters.search]);

  useEffect(() => () => clearTimeout(typingTimer.current), []);

  function showClasses(nextFilters: ClassListFilters) {
    clearTimeout(typingTimer.current);
    startTransition(() => {
      setChosenFilters(nextFilters);
      router.replace(createFilteredPath("/classes", nextFilters), {
        scroll: false,
      });
    });
  }

  function applyFilters() {
    if (!formRef.current) {
      return;
    }

    const values = new FormData(formRef.current);
    const readFilter = (name: keyof ClassListFilters) =>
      String(values.get(name) ?? "").trim() || undefined;

    showClasses({
      status: filters.status,
      search: readFilter("search"),
      subjectId: readFilter("subjectId"),
      academicPeriodId: readFilter("academicPeriodId"),
    });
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
      searchRef.current.focus();
    }

    showClasses({ status: filters.status });
  }

  return (
    <form
      ref={formRef}
      action="/classes"
      role="search"
      aria-label="Classes"
      data-pending={isPending || undefined}
      onSubmit={handleSubmit}
      className="grid grid-cols-2 gap-3 border-b border-border px-5 py-4 sm:px-6 @2xl:flex"
    >
      {filters.status && (
        <input type="hidden" name="status" value={filters.status} />
      )}
      <div className="relative col-span-2 flex-1">
        <SearchIcon className="pointer-events-none absolute inset-y-0 left-3 my-auto size-5 text-muted" />
        <input
          ref={searchRef}
          type="search"
          name="search"
          aria-label="Search by class or section"
          placeholder="Search by class or section"
          autoComplete="off"
          defaultValue={filters.search}
          onChange={applyAfterTyping}
          className={`${FIELD_CLASS_NAME} pl-10`}
        />
      </div>
      <div className="@2xl:w-44">
        <SelectField
          label="Subject"
          isLabelHidden
          name="subjectId"
          value={chosenFilters.subjectId ?? ""}
          onChange={applyFilters}
        >
          <option value="">All subjects</option>
          {subjects.map(({ id, name }) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </SelectField>
      </div>
      <div className="@2xl:w-44">
        <SelectField
          label="Academic period"
          isLabelHidden
          name="academicPeriodId"
          value={chosenFilters.academicPeriodId ?? ""}
          onChange={applyFilters}
        >
          <option value="">All periods</option>
          {academicPeriods.map(({ id, name }) => (
            <option key={id} value={id}>
              {name}
            </option>
          ))}
        </SelectField>
      </div>
      {isFiltered && (
        <Button
          variant="quiet"
          onClick={clearFilters}
          className="justify-self-start"
        >
          Clear filters
        </Button>
      )}
    </form>
  );
}
