import { ArchiveIcon } from "@/components/icons/archive.icon";
import { BookIcon } from "@/components/icons/book.icon";
import { CalendarIcon } from "@/components/icons/calendar.icon";
import { ClockIcon } from "@/components/icons/clock.icon";
import { CopyIcon } from "@/components/icons/copy.icon";
import { PencilIcon } from "@/components/icons/pencil.icon";
import { BackLink } from "@/components/shared/back-link.component";
import { DetailList } from "@/components/shared/detail-list.component";
import { OptionsMenu } from "@/components/shared/options-menu.component";
import { PageHeader } from "@/components/shared/page-header.component";
import { ActionButton } from "@/components/ui/action-button.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { ConfirmButton } from "@/components/ui/confirm-button.component";
import { TabLink } from "@/components/ui/tab-link.component";
import { setClassArchived } from "@/features/classes/actions/class.action";
import { SubjectTile } from "@/features/classes/components/subject-tile.component";
import { getClassTones } from "@/features/classes/services/class-tone.service";
import { getClass } from "@/features/classes/services/class.service";
import { requireRecordId } from "@/lib/record-id";

type ClassHeaderProps = Pick<LayoutProps<"/classes/[classId]">, "params">;

export async function ClassHeader({ params }: ClassHeaderProps) {
  const id = requireRecordId((await params).classId);
  const [openClass, classTones] = await Promise.all([
    getClass(id),
    getClassTones(),
  ]);
  const { name, section, scheduleNotes, subject, academicPeriod, archivedAt } =
    openClass;
  const subjectName =
    subject.code && subject.name !== name
      ? `${subject.name} (${subject.code})`
      : (subject.code ?? subject.name);

  return (
    <>
      <div className="lg:hidden">
        <BackLink href="/classes">Classes</BackLink>
      </div>
      <PageHeader
        title={name}
        titleNote={section}
        icon={
          <SubjectTile
            name={subject.name}
            toneClassName={classTones.get(id)}
            className="size-14 self-start rounded-xl text-lg max-sm:hidden"
          />
        }
        description={
          <DetailList
            details={[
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
          <OptionsMenu label="Class options">
            <ButtonLink href={`/classes/${id}/edit`} variant="option">
              <PencilIcon className="size-5 shrink-0" />
              Edit class
            </ButtonLink>
            <ButtonLink href={`/classes/new?from=${id}`} variant="option">
              <CopyIcon className="size-5 shrink-0" />
              Copy to a new term
            </ButtonLink>
            {!archivedAt && (
              <ConfirmButton
                variant="option"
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
          </OptionsMenu>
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
        className="mb-6 flex gap-2 overflow-x-auto border-b border-border max-sm:justify-between max-sm:*:text-[0.8125rem] sm:gap-6 print:hidden"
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
