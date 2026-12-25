import { calculateSampleGrade } from "@/features/gradebook/services/sample-grade.service";

const FULL_PERCENT = 100;

export const DEMO_CATEGORIES = [
  {
    name: "Quizzes",
    weight: 30,
    assessments: [
      { id: "quiz-1", name: "Quiz 1", maxScore: 20 },
      { id: "quiz-2", name: "Quiz 2", maxScore: 25 },
    ],
  },
  {
    name: "Project",
    weight: 30,
    assessments: [{ id: "poster", name: "Poster", maxScore: 50 }],
  },
  {
    name: "Exam",
    weight: 40,
    assessments: [{ id: "midterm", name: "Midterm", maxScore: 60 }],
  },
];

export type DemoScores = Record<string, number | null>;

export type DemoStudent = { name: string; scores: DemoScores };

export const DEMO_STUDENTS: DemoStudent[] = [
  {
    name: "Dela Cruz, Juan",
    scores: { "quiz-1": 16, "quiz-2": 21, poster: 43, midterm: 51 },
  },
  {
    name: "Reyes, Ana",
    scores: { "quiz-1": 19, "quiz-2": 24, poster: 47, midterm: 56 },
  },
  {
    name: "Santos, Maria",
    scores: { "quiz-1": 18, "quiz-2": 22, poster: 45, midterm: null },
  },
  {
    name: "Villanueva, Paolo",
    scores: { "quiz-1": 13, "quiz-2": 19, poster: 38, midterm: 44 },
  },
];

export function getCategoryResults(scores: DemoScores) {
  return DEMO_CATEGORIES.map(({ name, weight, assessments }) => {
    const counted = assessments.flatMap(({ id, maxScore }) => {
      const score = scores[id];
      return score === null ? [] : [{ score, maxScore }];
    });
    const points = counted.reduce((total, { score }) => total + score, 0);
    const maxPoints = counted.reduce(
      (total, { maxScore }) => total + maxScore,
      0,
    );

    return {
      key: name,
      name,
      weight,
      points,
      maxPoints,
      result: maxPoints > 0 ? (points / maxPoints) * FULL_PERCENT : null,
    };
  });
}

export function getDemoGrade(scores: DemoScores): number | null {
  return calculateSampleGrade(getCategoryResults(scores));
}

export function isEveryScoreRecorded(scores: DemoScores): boolean {
  return Object.values(scores).every((score) => score !== null);
}

export function readDemoScore(
  written: string,
  maxScore: number,
): number | null {
  const digits = written.replace(/\D/g, "");
  return digits === "" ? null : Math.min(Number(digits), maxScore);
}
