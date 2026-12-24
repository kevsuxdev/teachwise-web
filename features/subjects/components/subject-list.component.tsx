import { ManagedRow } from "@/components/shared/managed-row.component";
import { Card } from "@/components/ui/card.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { removeSubject } from "@/features/subjects/actions/subject.action";
import { SubjectForm } from "@/features/subjects/components/subject-form.component";
import { getSubjects } from "@/features/subjects/services/subject.service";

export async function SubjectList() {
  const { items } = await getSubjects();

  return (
    <Card>
      <CardHeader title="Subjects">
        <SubjectForm>Add a subject</SubjectForm>
      </CardHeader>
      {items.length === 0 ? (
        <p className="px-5 py-6 text-sm text-muted sm:px-6">
          No subjects yet. You can also add one while creating a class.
        </p>
      ) : (
        <ul className="divide-y divide-border">
          {items.map((subject) => (
            <ManagedRow
              key={subject.id}
              name={subject.name}
              details={subject.code}
              classCount={subject.classCount}
              editor={
                <SubjectForm subject={subject} variant="quiet">
                  Edit
                </SubjectForm>
              }
              onDelete={removeSubject.bind(null, subject.id)}
            />
          ))}
        </ul>
      )}
    </Card>
  );
}
