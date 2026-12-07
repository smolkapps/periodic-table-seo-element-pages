import articlesData from "../data/manus-articles.json";

export interface StudyGuideSection {
  heading: string;
  blocks: string[];
}

export interface StudyGuideReference {
  id: number;
  title: string;
  url: string;
}

export interface StudyGuide {
  slug: string;
  title: string;
  description: string;
  intro: string[];
  sections: StudyGuideSection[];
  related_element_slug: string;
  related_element_slugs?: string[];
  related_worksheet_code: string;
  related_worksheet_slug: string;
  related_practice_topics?: { id: string; label: string }[];
  batch?: 1 | 2;
  sources_checked: string;
  references: StudyGuideReference[];
}

export const STUDY_GUIDES: readonly StudyGuide[] = articlesData as StudyGuide[];

export function getGuideBySlug(slug: string): StudyGuide | undefined {
  return STUDY_GUIDES.find((g) => g.slug === slug);
}

export function guideBatch(guide: StudyGuide): 1 | 2 {
  return guide.batch === 2 ? 2 : 1;
}
