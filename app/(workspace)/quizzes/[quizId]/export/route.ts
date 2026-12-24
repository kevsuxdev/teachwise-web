import type { NextRequest } from "next/server";
import { createWordDownload } from "@/features/document-header/services/word-download.service";
import { createQuizSheet } from "@/features/quizzes/services/quiz-sheet.service";
import { createQuizWord } from "@/features/quizzes/services/quiz-word.service";
import { getQuiz } from "@/features/quizzes/services/quiz.service";
import { requireRecordId } from "@/lib/record-id";

export async function GET(
  request: NextRequest,
  { params }: RouteContext<"/quizzes/[quizId]/export">,
): Promise<Response> {
  const id = requireRecordId((await params).quizId);
  const { searchParams } = request.nextUrl;
  const sheet = createQuizSheet(await getQuiz(id), {
    version: searchParams.get("version") ?? undefined,
    view: searchParams.get("view") ?? undefined,
  });

  return createWordDownload(createQuizWord(sheet));
}
