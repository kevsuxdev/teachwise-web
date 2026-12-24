import { TabBar } from "@/components/shared/tab-bar.component";
import { TabLink } from "@/components/ui/tab-link.component";

export function QuizTabs({ summary }: { summary: string }) {
  return (
    <TabBar label="Quizzes and questions" summary={summary}>
      <TabLink href="/quizzes">Quizzes</TabLink>
      <TabLink href="/quizzes/questions">Question bank</TabLink>
    </TabBar>
  );
}
