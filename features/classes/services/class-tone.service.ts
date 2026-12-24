import "server-only";
import { cache } from "react";
import { getClasses } from "@/features/classes/services/class.service";
import { getSubjectTones } from "@/features/classes/services/subject-tone.service";

export const getActiveSubjectTones = cache(async () => {
  const { items } = await getClasses();
  return getSubjectTones(items);
});

export const getClassTones = cache(async () => {
  const [{ items }, subjectTones] = await Promise.all([
    getClasses(),
    getActiveSubjectTones(),
  ]);

  return new Map(
    items.map(({ id, subject }) => [id, subjectTones.get(subject.id)]),
  );
});
