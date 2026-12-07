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
  batch: 1 | 2;
  sampleIds: readonly string[];
  relatedWorksheets: readonly { slug: string; title: string }[];
}

export const TOPIC_PAGE_META: Readonly<Record<string, TopicPageMeta>> = {
  "periodic-table-basics": {
    intro:
      "Read a tile without confusing an element with one of its isotopes. Start with the number that fixes its identity.",
    focusMode: "all",
    batch: 1,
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
    batch: 1,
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
    batch: 1,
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
    batch: 1,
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
    batch: 1,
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
    batch: 1,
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
    batch: 1,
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
    batch: 1,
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
    batch: 1,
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
    batch: 1,
    sampleIds: ["ELQ-271", "ELQ-274", "ELQ-282", "ELQ-288", "ELQ-293"],
    relatedWorksheets: [
      { slug: "u19-same-element-different-nuclei", title: "Same element, different nuclei" },
      { slug: "u20-isotope-mixtures-and-weighted-means", title: "Isotope mixtures and weighted means" },
    ],
  },
  "reading-chemical-formulas": {
    intro:
      "Distinguish subscripts inside a formula from leading coefficients and follow parentheses before multiplying atom counts.",
    focusMode: "all",
    batch: 2,
    sampleIds: ["ELQ-301", "ELQ-303", "ELQ-306", "ELQ-308", "ELQ-311"],
    relatedWorksheets: [{ slug: "u21-formula-detective", title: "Formula detective" }],
  },
  "ionic-formulas": {
    intro:
      "Combine monatomic and polyatomic ions into electrically neutral smallest ratios without altering an ion's internal subscripts.",
    focusMode: "all",
    batch: 2,
    sampleIds: ["ELQ-316", "ELQ-318", "ELQ-321", "ELQ-323", "ELQ-326"],
    relatedWorksheets: [{ slug: "u21-formula-detective", title: "Formula detective" }],
  },
  "molar-mass": {
    intro:
      "Convert between grams and moles of a named compound by summing element molar masses across the complete formula.",
    focusMode: "all",
    batch: 2,
    sampleIds: ["ELQ-331", "ELQ-333", "ELQ-336", "ELQ-338", "ELQ-341"],
    relatedWorksheets: [{ slug: "u22-from-the-balance-to-particles", title: "From the balance to particles" }],
  },
  "counting-entities": {
    intro:
      "Use the Avogadro constant while naming the entity counted so molecule counts, formula units, and constituent atoms stay separate.",
    focusMode: "all",
    batch: 2,
    sampleIds: ["ELQ-346", "ELQ-348", "ELQ-351", "ELQ-353", "ELQ-356"],
    relatedWorksheets: [{ slug: "u22-from-the-balance-to-particles", title: "From the balance to particles" }],
  },
  "mass-composition": {
    intro:
      "Separate an element's share of total mass from its share of atoms in a compound formula.",
    focusMode: "all",
    batch: 2,
    sampleIds: ["ELQ-361", "ELQ-363", "ELQ-366", "ELQ-368", "ELQ-371"],
    relatedWorksheets: [{ slug: "u23-two-ways-to-describe-composition", title: "Two ways to describe composition" }],
  },
  "empirical-and-molecular-formulas": {
    intro:
      "Convert masses to smallest whole-number mole ratios, then test molecular size against independent molar-mass evidence.",
    focusMode: "all",
    batch: 2,
    sampleIds: ["ELQ-376", "ELQ-378", "ELQ-381", "ELQ-383", "ELQ-386"],
    relatedWorksheets: [{ slug: "u23-two-ways-to-describe-composition", title: "Two ways to describe composition" }],
  },
  "balancing-equations": {
    intro:
      "Balance atom inventories by adjusting leading coefficients without altering compound formulas.",
    focusMode: "all",
    batch: 2,
    sampleIds: ["ELQ-391", "ELQ-393", "ELQ-396", "ELQ-398", "ELQ-401"],
    relatedWorksheets: [{ slug: "u24-the-reaction-ledger", title: "The reaction ledger" }],
  },
  "stoichiometric-factors": {
    intro:
      "Use balanced equation ratios to convert between amounts of reactants and products through moles rather than raw gram ratios.",
    focusMode: "all",
    batch: 2,
    sampleIds: ["ELQ-406", "ELQ-408", "ELQ-411", "ELQ-413", "ELQ-416"],
    relatedWorksheets: [{ slug: "u24-the-reaction-ledger", title: "The reaction ledger" }],
  },
  "limiting-reactants": {
    intro:
      "Compare how much product each reactant can form rather than comparing starting masses or coefficients alone.",
    focusMode: "all",
    batch: 2,
    sampleIds: ["ELQ-421", "ELQ-423", "ELQ-426", "ELQ-428", "ELQ-431"],
    relatedWorksheets: [{ slug: "u25-what-can-the-reaction-deliver", title: "What can the reaction deliver?" }],
  },
  "reaction-yield": {
    intro:
      "Keep sample purity, theoretical product capacity, and percent recovery distinct when interpreting reaction outputs.",
    focusMode: "all",
    batch: 2,
    sampleIds: ["ELQ-436", "ELQ-438", "ELQ-441", "ELQ-443", "ELQ-446"],
    relatedWorksheets: [{ slug: "u25-what-can-the-reaction-deliver", title: "What can the reaction deliver?" }],
  },
  "lewis-structures": {
    intro:
      "Account for every valence electron in bonding and lone pairs while checking charge and octet constraints.",
    focusMode: "trends",
    batch: 2,
    sampleIds: ["ELQ-451", "ELQ-453", "ELQ-456", "ELQ-458", "ELQ-461"],
    relatedWorksheets: [{ slug: "u26-from-a-flat-sketch-to-a-shape", title: "From a flat sketch to a shape" }],
  },
  "molecular-geometry": {
    intro:
      "Count all central electron domains first, then separate electron-domain arrangement from observable molecular shape.",
    focusMode: "trends",
    batch: 2,
    sampleIds: ["ELQ-466", "ELQ-468", "ELQ-471", "ELQ-473", "ELQ-476"],
    relatedWorksheets: [{ slug: "u26-from-a-flat-sketch-to-a-shape", title: "From a flat sketch to a shape" }],
  },
  "bond-and-molecular-polarity": {
    intro:
      "Combine electronegativity differences with 3D molecular geometry to decide when bond dipoles reinforce or cancel.",
    focusMode: "trends",
    batch: 2,
    sampleIds: ["ELQ-481", "ELQ-483", "ELQ-486", "ELQ-488", "ELQ-491"],
    relatedWorksheets: [{ slug: "u27-arrows-within-and-attractions-between", title: "Arrows within and attractions between" }],
  },
  "intermolecular-forces": {
    intro:
      "Identify which intermolecular attractions separate during phase changes without breaking covalent bonds inside molecules.",
    focusMode: "trends",
    batch: 2,
    sampleIds: ["ELQ-496", "ELQ-498", "ELQ-501", "ELQ-503", "ELQ-506"],
    relatedWorksheets: [{ slug: "u27-arrows-within-and-attractions-between", title: "Arrows within and attractions between" }],
  },
  "ionic-and-metallic-solids": {
    intro:
      "Explain solid versus molten or aqueous electrical conductivity by identifying mobile electrons or mobile ions.",
    focusMode: "all",
    batch: 2,
    sampleIds: ["ELQ-511", "ELQ-513", "ELQ-516", "ELQ-518", "ELQ-521"],
    relatedWorksheets: [{ slug: "u28-which-structure-fits-the-evidence", title: "Which structure fits the evidence?" }],
  },
  "network-and-molecular-solids": {
    intro:
      "Contrast continuous covalent networks such as diamond, graphite, and silicon with discrete molecular crystals.",
    focusMode: "all",
    batch: 2,
    sampleIds: ["ELQ-526", "ELQ-528", "ELQ-531", "ELQ-533", "ELQ-536"],
    relatedWorksheets: [{ slug: "u28-which-structure-fits-the-evidence", title: "Which structure fits the evidence?" }],
  },
  "oxidation-states": {
    intro:
      "Assign formal oxidation numbers to track electron accounting without treating covalent molecules as free ions.",
    focusMode: "all",
    batch: 2,
    sampleIds: ["ELQ-541", "ELQ-543", "ELQ-546", "ELQ-548", "ELQ-551"],
    relatedWorksheets: [{ slug: "u29-balance-the-electron-account", title: "Balance the electron account" }],
  },
  "half-reaction-accounting": {
    intro:
      "Balance atoms, charge, and transferred electrons across oxidation and reduction half-reactions.",
    focusMode: "all",
    batch: 2,
    sampleIds: ["ELQ-556", "ELQ-558", "ELQ-561", "ELQ-563", "ELQ-566"],
    relatedWorksheets: [{ slug: "u29-balance-the-electron-account", title: "Balance the electron account" }],
  },
  "atomic-line-spectra": {
    intro:
      "Connect discrete atomic energy-level transitions to emitted or absorbed photon frequencies and wavelengths.",
    focusMode: "all",
    batch: 2,
    sampleIds: ["ELQ-571", "ELQ-573", "ELQ-576", "ELQ-578", "ELQ-581"],
    relatedWorksheets: [{ slug: "u30-two-spectra-two-questions", title: "Two spectra, two questions" }],
  },
  "isotope-mass-spectra": {
    intro:
      "Read mass-to-charge axes, check ion charge state and detector response, and convert isotope signals into fractional abundances.",
    focusMode: "all",
    batch: 2,
    sampleIds: ["ELQ-586", "ELQ-588", "ELQ-591", "ELQ-593", "ELQ-596"],
    relatedWorksheets: [{ slug: "u30-two-spectra-two-questions", title: "Two spectra, two questions" }],
  },
};

export const QUIZ_LEVELS = [
  {
    id: "easy" as const,
    studyLabel: "Easy",
    bankLabel: "beginner",
    summary: "Core periodic table coordinates, element symbols, chemical formulas, and foundational particle or mole accounting.",
  },
  {
    id: "standard" as const,
    studyLabel: "Standard",
    bankLabel: "intermediate",
    summary: "Electron configurations, periodic trends, stoichiometry, Lewis geometry, polarity, solids, and oxidation numbers.",
  },
  {
    id: "hard" as const,
    studyLabel: "Hard",
    bankLabel: "challenge",
    summary: "Multi-step evidence puzzles, limiting-yield diagnostics, half-reaction balancing, and spectrum interpretation.",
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
