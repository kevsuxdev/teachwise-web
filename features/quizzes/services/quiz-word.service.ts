import { describeAnswer } from "@/features/questions/services/question-text.service";
import type { Question } from "@/features/questions/types/question.type";
import type { QuizSheet } from "@/features/quizzes/services/quiz-sheet.service";
import type { Quiz } from "@/features/quizzes/types/quiz.type";
import { formatCount } from "@/lib/format-count";
import { getPlainText } from "@/lib/markdown";
import { createMarkdownParagraphs } from "@/lib/word/word-markdown";
import { QUESTION_INDENT } from "@/lib/word/word-styles";
import type { WordParagraph, WordRun } from "@/lib/word/word-text";

const SHORT_ANSWER_LINE_COUNT = 2;
const ESSAY_LINE_COUNT = 6;

export function createQuizWord({
  title,
  details,
  quiz,
  questions,
  isAnswerKey,
}: QuizSheet) {
  const paragraphs = isAnswerKey
    ? questions.flatMap((question) => keepTogether(createAnswer(question)))
    : [
        ...createStudentIntro(quiz),
        ...questions.flatMap((question) =>
          keepTogether([
            ...createPrompt(question),
            ...createAnswerSpace(question),
          ]),
        ),
      ];

  return { title, details, paragraphs };
}

function createStudentIntro({
  totalPoints,
  instructions,
  timeLimitMinutes,
}: Quiz): WordParagraph[] {
  const intro: WordParagraph[] = [
    { style: "FormLine", runs: [{ text: "Name \t\tSection \t" }] },
    {
      style: "FormLine",
      runs: [{ text: `Date \t\tScore \t out of ${totalPoints}` }],
    },
    ...createMarkdownParagraphs(instructions ?? ""),
  ];

  if (timeLimitMinutes) {
    const time = `Time: ${formatCount(timeLimitMinutes, "minute")}`;
    intro.push({ runs: [{ text: time, marks: ["bold"] }] });
  }

  return intro;
}

function createPrompt({ prompt, points }: Question): WordParagraph[] {
  const paragraphs = startWithNumber(
    createMarkdownParagraphs(prompt, {
      style: "Indented",
      bulletIndent: QUESTION_INDENT,
    }),
  );
  const last = paragraphs[paragraphs.length - 1];
  const worth = { text: `(${formatCount(points, "point")})`, isMuted: true };

  if (last.bullet) {
    return [...paragraphs, { style: "Indented", runs: [worth] }];
  }

  return [
    ...paragraphs.slice(0, -1),
    { ...last, runs: [...last.runs, { text: " " }, worth] },
  ];
}

function createAnswerSpace({ type, choices }: Question): WordParagraph[] {
  if (type === "multiple-choice") {
    return choices.map((choice) => ({
      style: "Choice",
      runs: [{ text: choice }],
    }));
  }

  if (type === "true-false") {
    return [{ style: "Indented", runs: [{ text: "True\tFalse" }] }];
  }

  const count = type === "essay" ? ESSAY_LINE_COUNT : SHORT_ANSWER_LINE_COUNT;

  return Array.from({ length: count }, () => ({
    style: "AnswerLine",
    runs: [{ text: "\t" }],
  }));
}

function createAnswer(question: Question): WordParagraph[] {
  const { type, answer, prompt, points, explanation } = question;
  const paragraphs: WordParagraph[] =
    type === "essay" && answer
      ? startWithNumber(
          createMarkdownParagraphs(answer, {
            style: "Indented",
            bulletIndent: QUESTION_INDENT,
          }),
          [{ text: "Scoring guide", marks: ["bold"] }],
        )
      : [
          {
            style: "Question",
            runs: [
              {
                text: describeAnswer(question) ?? "No answer written",
                marks: ["bold"],
              },
            ],
          },
        ];

  paragraphs.push({
    style: "Indented",
    runs: [
      {
        text: `${getPlainText(prompt)} (${formatCount(points, "point")})`,
        isMuted: true,
      },
    ],
  });

  if (explanation) {
    paragraphs.push({ style: "Indented", runs: [{ text: explanation }] });
  }

  return paragraphs;
}

function startWithNumber(
  paragraphs: WordParagraph[],
  lead: WordRun[] = [],
): WordParagraph[] {
  const [first, ...rest] = paragraphs;

  if (!first || first.bullet) {
    return [{ style: "Question", runs: lead }, ...paragraphs];
  }

  return [{ ...first, style: "Question" }, ...rest];
}

function keepTogether(paragraphs: WordParagraph[]): WordParagraph[] {
  return paragraphs.map((paragraph, index) => ({
    ...paragraph,
    keepsWithNext: index < paragraphs.length - 1,
  }));
}
