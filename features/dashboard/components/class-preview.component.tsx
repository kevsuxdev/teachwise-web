import { ClassGroup } from "@/features/classes/components/class-group.component";
import { getSubjectTones } from "@/features/classes/services/subject-tone.service";
import type { Class } from "@/features/classes/types/class.type";

const ACADEMIC_PERIOD = {
  id: "sample-period",
  name: "1st Semester 2026–2027",
  startsOn: "2026-08-03",
  endsOn: "2026-12-18",
};

const SAMPLE_CLASSES: Class[] = [
  {
    id: "sample-algebra",
    name: "Algebra 1",
    section: "Grade 10 – Rizal",
    scheduleNotes: "Mon and Wed, 8:00–9:30",
    description: null,
    archivedAt: null,
    subject: { id: "algebra", name: "Algebra", code: "MATH 101" },
    academicPeriod: ACADEMIC_PERIOD,
    studentCount: 32,
  },
  {
    id: "sample-physics",
    name: "General Physics",
    section: "Grade 12 – Mabini",
    scheduleNotes: "Tue and Thu, 10:00–11:30",
    description: null,
    archivedAt: null,
    subject: { id: "physics", name: "Physics", code: "SCI 204" },
    academicPeriod: ACADEMIC_PERIOD,
    studentCount: 28,
  },
  {
    id: "sample-literature",
    name: "World Literature",
    section: "Grade 11 – Luna",
    scheduleNotes: "Fri, 13:00–16:00",
    description: null,
    archivedAt: null,
    subject: { id: "literature", name: "Literature", code: "ENG 110" },
    academicPeriod: ACADEMIC_PERIOD,
    studentCount: 35,
  },
];

export function ClassPreview() {
  return (
    <figure>
      <div aria-hidden>
        <ClassGroup
          academicPeriod={ACADEMIC_PERIOD}
          classes={SAMPLE_CLASSES}
          subjectTones={getSubjectTones(SAMPLE_CLASSES)}
          isSample
        />
      </div>
      <figcaption className="mt-4 text-sm text-panel-muted">
        A dashboard with sample classes.
      </figcaption>
    </figure>
  );
}
