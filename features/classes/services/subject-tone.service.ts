import type { Class } from "@/features/classes/types/class.type";

const SUBJECT_TONES = [
  "text-subject-1",
  "text-subject-2",
  "text-subject-3",
  "text-subject-4",
  "text-subject-5",
  "text-subject-6",
];

export function getSubjectTones(classes: Class[]): Map<string, string> {
  const oldestFirst = classes.toReversed().map(({ subject }) => subject.id);

  return new Map(
    [...new Set(oldestFirst)].map((subjectId, index) => [
      subjectId,
      SUBJECT_TONES[index % SUBJECT_TONES.length],
    ]),
  );
}
