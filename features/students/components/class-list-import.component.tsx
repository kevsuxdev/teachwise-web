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
      <Card className="max-w-3xl">
        <div className="border-b border-border px-5 py-5 sm:px-6">
          <h2 className="font-semibold">Import a class list</h2>
          <p className="mt-2 text-pretty text-muted">
            Use a CSV file with the columns First name, Last name and,
            optionally, Student number. In Excel or Google Sheets, choose Save
            as or Download, then CSV.{" "}
            <a
              href="/class-list-example.csv"
              download
              className="rounded-sm font-medium text-link underline decoration-link/35 underline-offset-4 hover:decoration-current"
            >
              Download an example
            </a>
          </p>
        </div>
        <FreshOnVisit>
          <ClassListForm classId={classId} />
        </FreshOnVisit>
      </Card>
    </>
  );
}
