import worksheetsData from "../data/manus-worksheets.json";

export interface WorksheetSource {
  id: string;
  title: string;
  url: string;
  supports: string;
  accessed: string;
}

export interface WorksheetLevel {
  code: string;
  label: string;
  focus: string;
  data: string;
  questions: string[];
  print_map: {
    sheet_id: string;
    student_pdf_page: number;
    key_pdf_page: number;
    per_unit_student_page: number;
    per_unit_key_page: number;
    by_level_page: number;
  };
}

export interface WorksheetUnit {
  number: number;
  code: string;
  slug: string;
  title: string;
  topic: string;
  topic_slug: string;
  related_practice_topics?: string[];
  pack_group?: "batch1" | "batch2";
  a4_unit_pdf: string;
  letter_unit_pdf: string;
  objective?: string;
  sample_problem?: {
    prompt: string;
    answer: string;
  };
  teacher_note?: string;
  sources: WorksheetSource[];
  levels: WorksheetLevel[];
  related_guides: { slug: string; title: string }[];
}

interface WorksheetsPayload {
  sources: WorksheetSource[];
  units: WorksheetUnit[];
}

const DATA = worksheetsData as WorksheetsPayload;

export const WORKSHEET_SOURCES: readonly WorksheetSource[] = DATA.sources;
export const WORKSHEET_UNITS: readonly WorksheetUnit[] = DATA.units;

export const WORKSHEET_TOPICS: readonly { slug: string; label: string; units: WorksheetUnit[] }[] = (() => {
  const map = new Map<string, { slug: string; label: string; units: WorksheetUnit[] }>();
  for (const unit of WORKSHEET_UNITS) {
    let group = map.get(unit.topic_slug);
    if (!group) {
      group = { slug: unit.topic_slug, label: unit.topic, units: [] };
      map.set(unit.topic_slug, group);
    }
    group.units.push(unit);
  }
  return [...map.values()];
})();

export interface MasterWorksheetPack {
  id: "a4" | "us-letter";
  label: string;
  batchLabel: string;
  pageCount: number;
  studentsPdf: string;
  keysPdf: string;
  completePdf: string;
  teacherGuidePdf?: string;
  byLevel: readonly {
    level: string;
    students: string;
    keys: string;
    pages: number;
  }[];
}

export const MASTER_WORKSHEET_PACKS: readonly MasterWorksheetPack[] = [
  {
    id: "a4",
    label: "A4 (210 × 297 mm)",
    batchLabel: "Batch 1 (U01–U20)",
    pageCount: 60,
    studentsPdf: "/worksheets/a4/students.pdf",
    keysPdf: "/worksheets/a4/keys.pdf",
    completePdf: "/worksheets/a4/complete-students-then-keys.pdf",
    teacherGuidePdf: "/worksheets/a4/teacher-guide.pdf",
    byLevel: [
      { level: "Foundation", students: "/worksheets/a4/by-level/Foundation-students.pdf", keys: "/worksheets/a4/by-level/Foundation-keys.pdf", pages: 20 },
      { level: "Apply", students: "/worksheets/a4/by-level/Apply-students.pdf", keys: "/worksheets/a4/by-level/Apply-keys.pdf", pages: 20 },
      { level: "Challenge", students: "/worksheets/a4/by-level/Challenge-students.pdf", keys: "/worksheets/a4/by-level/Challenge-keys.pdf", pages: 20 },
    ],
  },
  {
    id: "us-letter",
    label: "US Letter (8.5 × 11 in)",
    batchLabel: "Batch 1 (U01–U20)",
    pageCount: 60,
    studentsPdf: "/worksheets/us-letter/students.pdf",
    keysPdf: "/worksheets/us-letter/keys.pdf",
    completePdf: "/worksheets/us-letter/complete-students-then-keys.pdf",
    teacherGuidePdf: "/worksheets/us-letter/teacher-guide.pdf",
    byLevel: [
      { level: "Foundation", students: "/worksheets/us-letter/by-level/Foundation-students.pdf", keys: "/worksheets/us-letter/by-level/Foundation-keys.pdf", pages: 20 },
      { level: "Apply", students: "/worksheets/us-letter/by-level/Apply-students.pdf", keys: "/worksheets/us-letter/by-level/Apply-keys.pdf", pages: 20 },
      { level: "Challenge", students: "/worksheets/us-letter/by-level/Challenge-students.pdf", keys: "/worksheets/us-letter/by-level/Challenge-keys.pdf", pages: 20 },
    ],
  },
];

export const BATCH2_MASTER_WORKSHEET_PACKS: readonly MasterWorksheetPack[] = [
  {
    id: "a4",
    label: "A4 (210 × 297 mm)",
    batchLabel: "Batch 2 (U21–U30)",
    pageCount: 30,
    studentsPdf: "/worksheets/a4/batch2-students.pdf",
    keysPdf: "/worksheets/a4/batch2-keys.pdf",
    completePdf: "/worksheets/a4/batch2-complete-students-then-keys.pdf",
    byLevel: [
      { level: "Foundation", students: "/worksheets/a4/by-level/batch2-Foundation-students.pdf", keys: "/worksheets/a4/by-level/batch2-Foundation-keys.pdf", pages: 10 },
      { level: "Apply", students: "/worksheets/a4/by-level/batch2-Apply-students.pdf", keys: "/worksheets/a4/by-level/batch2-Apply-keys.pdf", pages: 10 },
      { level: "Challenge", students: "/worksheets/a4/by-level/batch2-Challenge-students.pdf", keys: "/worksheets/a4/by-level/batch2-Challenge-keys.pdf", pages: 10 },
    ],
  },
  {
    id: "us-letter",
    label: "US Letter (8.5 × 11 in)",
    batchLabel: "Batch 2 (U21–U30)",
    pageCount: 30,
    studentsPdf: "/worksheets/us-letter/batch2-students.pdf",
    keysPdf: "/worksheets/us-letter/batch2-keys.pdf",
    completePdf: "/worksheets/us-letter/batch2-complete-students-then-keys.pdf",
    byLevel: [
      { level: "Foundation", students: "/worksheets/us-letter/by-level/batch2-Foundation-students.pdf", keys: "/worksheets/us-letter/by-level/batch2-Foundation-keys.pdf", pages: 10 },
      { level: "Apply", students: "/worksheets/us-letter/by-level/batch2-Apply-students.pdf", keys: "/worksheets/us-letter/by-level/batch2-Apply-keys.pdf", pages: 10 },
      { level: "Challenge", students: "/worksheets/us-letter/by-level/batch2-Challenge-students.pdf", keys: "/worksheets/us-letter/by-level/batch2-Challenge-keys.pdf", pages: 10 },
    ],
  },
];

export function masterPacksForUnit(unitNumber: number): {
  a4: MasterWorksheetPack;
  letter: MasterWorksheetPack;
  isBatch2: boolean;
} {
  const isBatch2 = unitNumber >= 21;
  const packs = isBatch2 ? BATCH2_MASTER_WORKSHEET_PACKS : MASTER_WORKSHEET_PACKS;
  return { a4: packs[0]!, letter: packs[1]!, isBatch2 };
}

export function getWorksheetBySlug(slug: string): WorksheetUnit | undefined {
  return WORKSHEET_UNITS.find((u) => u.slug === slug);
}

/** Map worksheet topic_slug to the matching practice quiz topic ID in topicQuizBank.json. */
export function practiceTopicIdForWorksheet(topicSlug: string): string {
  if (topicSlug === "ions") return "ions";
  return topicSlug;
}

export function practiceTopicsForWorksheet(unit: WorksheetUnit): string[] {
  if (unit.related_practice_topics && unit.related_practice_topics.length > 0) {
    return unit.related_practice_topics;
  }
  return [practiceTopicIdForWorksheet(unit.topic_slug)];
}
