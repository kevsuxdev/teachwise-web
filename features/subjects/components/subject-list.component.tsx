import { BookIcon } from "@/components/icons/book.icon";
import { PlusIcon } from "@/components/icons/plus.icon";
import { EmptyMessage } from "@/components/shared/empty-message.component";
import { ListCard } from "@/components/shared/list-card.component";
import { ListColumns } from "@/components/shared/list-columns.component";
import {
  MANAGED_COLUMNS,
  ManagedRow,
} from "@/components/shared/managed-row.component";
import { CardHeader } from "@/components/ui/card-header.component";
import { removeSubject } from "@/features/subjects/actions/subject.action";
import { SubjectForm } from "@/features/subjects/components/subject-form.component";
import { getSubjects } from "@/features/subjects/services/subject.service";

export async function SubjectList() {
  const { items } = await getSubjects();

  return (
    <ListCard
      header={
        <CardHeader title="Subjects">
          <SubjectForm>
            <PlusIcon className="size-5 shrink-0" />
            Add a subject
          </SubjectForm>
        </CardHeader>
      }
    >
      {items.length === 0 ? (
        <EmptyMessage
          icon={<BookIcon />}
          title="No subjects yet"
          text="You can also add one while creating a class."
        />
      ) : (
        <>
          <ListColumns className={MANAGED_COLUMNS}>
            <span>Subject</span>
            <span>Code</span>
            <span>Used by</span>
          </ListColumns>
          <ul className="divide-y divide-border">
            {items.map((subject) => (
              <ManagedRow
                key={subject.id}
                name={subject.name}
                detailsLabel="Code"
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
        </>
      )}
    </ListCard>
  );
}
