import { getButtonClassName } from "@/components/ui/button.component";
import { Card } from "@/components/ui/card.component";
import { TextLink } from "@/components/ui/text-link.component";
import { FreshOnVisit } from "@/components/shared/fresh-on-visit.component";
import { ClassListForm } from "@/features/students/components/class-list-form.component";
import { getClass } from "@/features/classes/services/class.service";
import { requireRecordId } from "@/lib/record-id";

type ClassListImportProps = Pick<
  PageProps<"/classes/[classId]/students/import">,
  "params"
>;

export async function ClassListImport({ params }: ClassListImportProps) {
  const classId = requireRecordId((await params).classId);
  await getClass(classId);

  return (
    <>
      <p className="mb-4 text-sm">
        <TextLink href={`/classes/${classId}/students`}>All students</TextLink>
      </p>
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4 border-b border-border px-5 py-5 sm:px-6">
          <div className="max-w-prose min-w-0">
            <h2 className="font-semibold">Import a class list</h2>
            <p className="mt-2 text-pretty text-muted">
              Use an Excel or CSV file with the columns Student No., Last Name,
              First Name and Middle Name. Only the last and first names are
              required. The easiest way is to fill in the example: replace its
              two sample students with yours.
            </p>
          </div>
          <a
            href="/class-list-example.xlsx"
            download
            className={getButtonClassName("secondary")}
          >
            Download the Excel example
          </a>
        </div>
        <FreshOnVisit>
          <ClassListForm classId={classId} />
        </FreshOnVisit>
      </Card>
    </>
  );
}
