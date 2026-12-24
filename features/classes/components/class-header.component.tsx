import { ArchiveIcon } from "@/components/icons/archive.icon";
import { BookIcon } from "@/components/icons/book.icon";
import { CalendarIcon } from "@/components/icons/calendar.icon";
import { ClockIcon } from "@/components/icons/clock.icon";
import { CopyIcon } from "@/components/icons/copy.icon";
import { PencilIcon } from "@/components/icons/pencil.icon";
import { PeopleIcon } from "@/components/icons/people.icon";
import { DetailList } from "@/components/shared/detail-list.component";
import { PageHeader } from "@/components/shared/page-header.component";
import { ActionButton } from "@/components/ui/action-button.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { ConfirmButton } from "@/components/ui/confirm-button.component";
import { TabLink } from "@/components/ui/tab-link.component";
import { setClassArchived } from "@/features/classes/actions/class.action";
import { SubjectTile } from "@/features/classes/components/subject-tile.component";
import {
  getClass,
  getClasses,
} from "@/features/classes/services/class.service";
import { getSubjectTones } from "@/features/classes/services/subject-tone.service";
import { requireRecordId } from "@/lib/record-id";

type ClassHeaderProps = Pick<LayoutProps<"/classes/[classId]">, "params">;

export async function ClassHeader({ params }: ClassHeaderProps) {
  const id = requireRecordId((await params).classId);
  const [openClass, activeClasses] = await Promise.all([
    getClass(id),
    getClasses(),
  ]);
  const { name, section, scheduleNotes, subject, academicPeriod, archivedAt } =
    openClass;
  const subjectTones = getSubjectTones([openClass, ...activeClasses.items]);
  const subjectName = subject.code
    ? `${subject.name} (${subject.code})`
    : subject.name;

  return (
    <>
      <PageHeader
        title={name}
        icon={
          <SubjectTile
            name={subject.name}
            toneClassName={subjectTones.get(subject.id)}
            className="size-12 self-start text-base max-sm:hidden"
          />
        }
        description={
          <DetailList
            details={[
              { label: "Section", icon: <PeopleIcon />, value: section },
              { label: "Subject", icon: <BookIcon />, value: subjectName },
              {
                label: "Academic period",
                icon: <CalendarIcon />,
                value: academicPeriod.name,
              },
              {
                label: "Schedule",
                icon: <ClockIcon />,
                value: scheduleNotes,
              },
            ]}
          />
        }
        action={
          <div className="flex flex-wrap gap-3 max-sm:[&>*>svg]:hidden print:hidden">
            <ButtonLink href={`/classes/${id}/edit`} variant="secondary">
              <PencilIcon className="size-5 shrink-0" />
              Edit
            </ButtonLink>
            <ButtonLink href={`/classes/new?from=${id}`} variant="secondary">
              <CopyIcon className="size-5 shrink-0" />
              Copy to a new term
            </ButtonLink>
            {!archivedAt && (
              <ConfirmButton
                title={`Archive ${name}?`}
                description="It will be hidden from your dashboard and class list. Nothing is deleted, and you can restore it at any time."
                confirmLabel="Archive class"
                confirmVariant="primary"
                pendingLabel="Archiving…"
                action={setClassArchived.bind(null, id, true)}
              >
                <ArchiveIcon className="size-5 shrink-0" />
                Archive
              </ConfirmButton>
            )}
          </div>
        }
      />
      {archivedAt && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-surface px-5 py-4 print:hidden">
          <p>This class is archived. Its records are kept.</p>
          <ActionButton
            variant="secondary"
            pendingLabel="Restoring…"
            action={setClassArchived.bind(null, id, false)}
          >
            Restore class
          </ActionButton>
        </div>
      )}
      <nav
        aria-label="Class"
        className="mb-6 flex gap-6 overflow-x-auto border-b border-border print:hidden"
      >
        <TabLink href={`/classes/${id}`}>Overview</TabLink>
        <TabLink href={`/classes/${id}/gradebook`} includesSubpages>
          Gradebook
        </TabLink>
        <TabLink href={`/classes/${id}/students`} includesSubpages>
          Students
        </TabLink>
        <TabLink href={`/classes/${id}/attendance`} includesSubpages>
          Attendance
        </TabLink>
        <TabLink href={`/classes/${id}/reports`}>Reports</TabLink>
      </nav>
    </>
  );
}
