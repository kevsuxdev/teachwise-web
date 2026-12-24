import type { Question } from "@/features/questions/types/question.type";
import {
  readQuizVersion,
  shuffleQuestions,
  type QuizVersion,
} from "@/features/quizzes/services/quiz-version.service";
import type { Quiz } from "@/features/quizzes/types/quiz.type";

export type QuizSheet = {
  title: string;
  details: string;
  quiz: Quiz;
  questions: Question[];
  version?: QuizVersion;
  isAnswerKey: boolean;
};

type SheetChoice = Record<"version" | "view", string | string[] | undefined>;

export function createQuizSheet(quiz: Quiz, choice: SheetChoice): QuizSheet {
  const version = readQuizVersion(choice.version);
  const isAnswerKey = choice.view === "answers";

  return {
    title: isAnswerKey ? `${quiz.title}: answer key` : quiz.title,
    details: [quiz.subject?.name, version && `Version ${version}`]
      .filter(Boolean)
      .join(", "),
    quiz,
    questions: version
      ? shuffleQuestions(quiz.questions, quiz.id, version)
      : quiz.questions,
    version,
    isAnswerKey,
  };
}
