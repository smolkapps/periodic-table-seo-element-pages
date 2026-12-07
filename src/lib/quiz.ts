import quizData from "../data/manus-quiz.json";

export interface QuizTopic {
  id: string;
  label: string;
}

export interface QuizQuestion {
  id: string;
  topic: string;
  topicLabel: string;
  difficulty: "easy" | "standard" | "hard";
  difficultyLabel: "beginner" | "intermediate" | "challenge";
  question: string;
  options: string[];
  answer_index: number;
  explanation: string;
  sources: { title: string; url: string }[];
}

interface QuizPayload {
  topics: QuizTopic[];
  questions: QuizQuestion[];
}

const DATA = quizData as QuizPayload;

export const QUIZ_TOPICS: readonly QuizTopic[] = DATA.topics;
export const QUIZ_QUESTIONS: readonly QuizQuestion[] = DATA.questions;

export const QUIZ_LEVELS = [
  {
    id: "easy" as const,
    studyLabel: "Easy",
    bankLabel: "beginner",
    summary: "Core periodic table coordinates, common element symbols, and neutral-atom particle counts.",
  },
  {
    id: "standard" as const,
    studyLabel: "Standard",
    bankLabel: "intermediate",
    summary: "Main-group electron configurations, periodic trend reasoning, ion charges, and isotope accounting.",
  },
  {
    id: "hard" as const,
    studyLabel: "Hard",
    bankLabel: "challenge",
    summary: "Multi-step evidence puzzles, ionization jumps, isoelectronic series, and trend exceptions.",
  },
] as const;

export function quizStatsByTopic(): Array<
  QuizTopic & { total: number; counts: Record<"easy" | "standard" | "hard", number>; sample: QuizQuestion }
> {
  return QUIZ_TOPICS.map((topic) => {
    const items = QUIZ_QUESTIONS.filter((q) => q.topic === topic.id);
    const counts = { easy: 0, standard: 0, hard: 0 };
    for (const q of items) counts[q.difficulty]++;
    const sample = items.find((q) => q.difficulty === "easy") ?? items[0]!;
    return {
      ...topic,
      total: items.length,
      counts,
      sample,
    };
  });
}
