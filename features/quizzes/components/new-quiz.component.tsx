import { Card } from "@/components/ui/card.component";
import { QuizForm } from "@/features/quizzes/components/quiz-form.component";
import { getSubjects } from "@/features/subjects/services/subject.service";

export async function NewQuiz() {
  const { items } = await getSubjects();

  return (
    <Card className="max-w-2xl p-5 sm:p-6">
      <QuizForm subjects={items} />
    </Card>
  );
}
