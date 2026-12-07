import quizData from "../data/manus-quiz.json";

export interface QuizTopic {
  id: string;
  label: string;
}

export interface QuizSource {
  title: string;
  url: string;
  accessed?: string;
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
  sources: QuizSource[];
}

interface QuizPayload {
  topics: QuizTopic[];
  questions: QuizQuestion[];
}

const DATA = quizData as QuizPayload;

export const QUIZ_TOPICS: readonly QuizTopic[] = DATA.topics;
export const QUIZ_QUESTIONS: readonly QuizQuestion[] = DATA.questions;

export interface TopicPageMeta {
  intro: string;
  focusMode: "trends" | "all";
  sampleIds: readonly string[];
  relatedWorksheets: readonly { slug: string; title: string }[];
}

export const TOPIC_PAGE_META: Readonly<Record<string, TopicPageMeta>> = {
  "periodic-table-basics": {
    intro:
      "Read a tile without confusing an element with one of its isotopes. Start with the number that fixes its identity.",
    focusMode: "all",
    sampleIds: ["ELQ-001", "ELQ-004", "ELQ-012", "ELQ-018", "ELQ-023"],
    relatedWorksheets: [
      { slug: "u01-read-an-element-tile", title: "Read an element tile" },
      { slug: "u02-build-a-mini-table", title: "Build a mini table" },
    ],
  },
  "groups-and-periods": {
    intro:
      "Use a row and a column as independent clues. Test whether a family label fits the evidence on the table.",
    focusMode: "all",
    sampleIds: ["ELQ-031", "ELQ-034", "ELQ-042", "ELQ-048", "ELQ-053"],
    relatedWorksheets: [
      { slug: "u03-coordinates-and-families", title: "Coordinates and families" },
      { slug: "u04-family-evidence-cards", title: "Family evidence cards" },
    ],
  },
  "electron-configurations": {
    intro:
      "Decode a ground-state configuration, count its electrons and decide what an orbital label actually tells you.",
    focusMode: "all",
    sampleIds: ["ELQ-061", "ELQ-064", "ELQ-072", "ELQ-078", "ELQ-083"],
    relatedWorksheets: [
      { slug: "u05-fill-the-electron-address", title: "Fill the electron address" },
      { slug: "u06-orbitals-not-just-totals", title: "Orbitals, not just totals" },
    ],
  },
  "valence-electrons": {
    intro:
      "Separate outer-shell electrons from the core. Apply the convention to neutral main-group atoms before trying unfamiliar cases.",
    focusMode: "trends",
    sampleIds: ["ELQ-091", "ELQ-094", "ELQ-102", "ELQ-108", "ELQ-113"],
    relatedWorksheets: [
      { slug: "u07-outer-shell-detectives", title: "Outer-shell detectives" },
      { slug: "u08-lewis-dots-and-electron-budgets", title: "Lewis dots and electron budgets" },
    ],
  },
  "periodic-trends": {
    intro:
      "Compare like with like. Use a named property, a direction and an exception to explain a trend rather than memorize an arrow.",
    focusMode: "trends",
    sampleIds: ["ELQ-121", "ELQ-124", "ELQ-132", "ELQ-138", "ELQ-143"],
    relatedWorksheets: [
      { slug: "u09-size-patterns-with-evidence", title: "Size patterns with evidence" },
      { slug: "u10-ionization-energy-is-not-a-slogan", title: "Ionization energy is not a slogan" },
    ],
  },
  ions: {
    intro:
      "Keep the nucleus fixed and track the electrons. Use the sign of a charge to check whether your answer makes sense.",
    focusMode: "all",
    sampleIds: ["ELQ-151", "ELQ-154", "ELQ-162", "ELQ-168", "ELQ-173"],
    relatedWorksheets: [
      { slug: "u11-count-the-charge", title: "Count the charge" },
      { slug: "u12-equal-electrons-different-ions", title: "Equal electrons, different ions" },
    ],
  },
  "element-identification": {
    intro:
      "Work backwards from particle counts and table coordinates. Name the element and say which clue rules out the alternatives.",
    focusMode: "all",
    sampleIds: ["ELQ-181", "ELQ-184", "ELQ-192", "ELQ-198", "ELQ-203"],
    relatedWorksheets: [
      { slug: "u13-identity-from-nuclear-clues", title: "Identity from nuclear clues" },
      { slug: "u14-who-fits-every-clue", title: "Who fits every clue" },
    ],
  },
  "chemical-symbols-quiz": {
    intro:
      "Read symbols in both directions. A capital letter can change one element into a formula containing two.",
    focusMode: "all",
    sampleIds: ["ELQ-211", "ELQ-214", "ELQ-222", "ELQ-228", "ELQ-233"],
    relatedWorksheets: [
      { slug: "u15-symbols-in-both-directions", title: "Symbols in both directions" },
      { slug: "u16-the-symbol-copy-editor", title: "The symbol copy editor" },
    ],
  },
  "atomic-structure": {
    intro:
      "Keep a particle inventory. Distinguish what changes the charge, what changes the isotope and what changes the element.",
    focusMode: "all",
    sampleIds: ["ELQ-241", "ELQ-244", "ELQ-252", "ELQ-258", "ELQ-263"],
    relatedWorksheets: [
      { slug: "u17-particle-accounting", title: "Particle accounting" },
      { slug: "u18-what-changes-what-stays", title: "What changes, what stays" },
    ],
  },
  isotopes: {
    intro:
      "Compare atoms of one element, then use model mixtures to test the difference between a mass number and an average.",
    focusMode: "all",
    sampleIds: ["ELQ-271", "ELQ-274", "ELQ-282", "ELQ-288", "ELQ-293"],
    relatedWorksheets: [
      { slug: "u19-same-element-different-nuclei", title: "Same element, different nuclei" },
      { slug: "u20-isotope-mixtures-and-weighted-means", title: "Isotope mixtures and weighted means" },
    ],
  },
};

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
  QuizTopic & {
    total: number;
    counts: Record<"easy" | "standard" | "hard", number>;
    sample: QuizQuestion;
    meta: TopicPageMeta;
  }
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
      meta: TOPIC_PAGE_META[topic.id]!,
    };
  });
}

export function getTopicSamples(topicId: string): QuizQuestion[] {
  const meta = TOPIC_PAGE_META[topicId];
  if (!meta) return [];
  const byId = new Map(QUIZ_QUESTIONS.map((q) => [q.id, q]));
  return meta.sampleIds
    .map((id) => byId.get(id))
    .filter((q): q is QuizQuestion => Boolean(q));
}
