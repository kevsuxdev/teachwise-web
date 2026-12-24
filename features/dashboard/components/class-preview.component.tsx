import { ListCard } from "@/components/shared/list-card.component";
import { ListRow } from "@/components/shared/list-row.component";
import { ListSection } from "@/components/shared/list-section.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { SubjectTile } from "@/features/classes/components/subject-tile.component";
import { getSubjectTones } from "@/features/classes/services/subject-tone.service";
import type { Class } from "@/features/classes/types/class.type";
import { WidgetIcon } from "@/features/dashboard/components/widget-icon.component";
import { formatDateRange } from "@/lib/format-date";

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

const SUBJECT_TONES = getSubjectTones(SAMPLE_CLASSES);

export function ClassPreview() {
  return (
    <figure>
      <div aria-hidden>
        <ListCard
          header={
            <CardHeader title="Classes" icon={<WidgetIcon name="classes" />} />
          }
        >
          <ListSection
            title={ACADEMIC_PERIOD.name}
            note={formatDateRange(
              ACADEMIC_PERIOD.startsOn,
              ACADEMIC_PERIOD.endsOn,
            )}
          >
            {SAMPLE_CLASSES.map(
              ({ id, name, section, subject, scheduleNotes }) => (
                <ListRow
                  key={id}
                  className="@md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <SubjectTile
                      name={subject.name}
                      toneClassName={SUBJECT_TONES.get(subject.id)}
                    />
                    <div className="min-w-0">
                      <h3 className="text-base font-medium">{name}</h3>
                      <p className="text-muted">{section}</p>
                    </div>
                  </div>
                  <div className="hidden min-w-0 @md:block">
                    <p>{subject.name}</p>
                    <p className="text-muted">{scheduleNotes}</p>
                  </div>
                </ListRow>
              ),
            )}
          </ListSection>
        </ListCard>
      </div>
      <figcaption className="mt-4 text-sm text-panel-muted">
        A dashboard with sample classes.
      </figcaption>
    </figure>
  );
}
