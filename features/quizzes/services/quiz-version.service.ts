import type { Question } from "@/features/questions/types/question.type";

export const QUIZ_VERSIONS = ["A", "B", "C", "D"] as const;

export type QuizVersion = (typeof QUIZ_VERSIONS)[number];

const HASH_START = 2_166_136_261;
const HASH_FACTOR = 16_777_619;
const UINT32_RANGE = 2 ** 32;

export function readQuizVersion(
  value: string | string[] | undefined,
): QuizVersion | undefined {
  return QUIZ_VERSIONS.find((version) => version === value);
}

export function shuffleQuestions(
  questions: Question[],
  quizId: string,
  version: QuizVersion,
): Question[] {
  const random = createRandom(`${quizId} ${version}`);

  return shuffle(questions, random).map((question) => ({
    ...question,
    choices: shuffle(question.choices, random),
  }));
}

function shuffle<Item>(items: Item[], random: () => number): Item[] {
  const shuffled = [...items];

  for (let last = shuffled.length - 1; last > 0; last--) {
    const chosen = Math.floor(random() * (last + 1));
    [shuffled[last], shuffled[chosen]] = [shuffled[chosen], shuffled[last]];
  }

  return shuffled;
}

function createRandom(seed: string): () => number {
  let state = HASH_START;

  for (const character of seed) {
    state = Math.imul(state ^ character.charCodeAt(0), HASH_FACTOR);
  }

  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state);
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
    return ((mixed ^ (mixed >>> 14)) >>> 0) / UINT32_RANGE;
  };
}
