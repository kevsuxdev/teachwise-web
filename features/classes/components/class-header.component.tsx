import { PageHeader } from "@/components/shared/page-header.component";
import { ActionButton } from "@/components/ui/action-button.component";
import { ButtonLink } from "@/components/ui/button-link.component";
import { ConfirmButton } from "@/components/ui/confirm-button.component";
import { TabLink } from "@/components/ui/tab-link.component";
import { setClassArchived } from "@/features/classes/actions/class.action";
import { getClass } from "@/features/classes/services/class.service";
import { requireRecordId } from "@/lib/record-id";

type ClassHeaderProps = Pick<LayoutProps<"/classes/[classId]">, "params">;

export async function ClassHeader({ params }: ClassHeaderProps) {
  const id = requireRecordId((await params).classId);
  const { name, section, scheduleNotes, subject, academicPeriod, archivedAt } =
    await getClass(id);
  const subjectName = subject.code
    ? `${subject.name} (${subject.code})`
    : subject.name;

  return (
    <>
      <PageHeader
        title={name}
        description={[section, subjectName, academicPeriod.name, scheduleNotes]
          .filter(Boolean)
          .join(", ")}
        action={
          <div className="flex flex-wrap gap-3 print:hidden">
            <ButtonLink href={`/classes/${id}/edit`} variant="secondary">
              Edit
            </ButtonLink>
            <ButtonLink href={`/classes/new?from=${id}`} variant="secondary">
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
