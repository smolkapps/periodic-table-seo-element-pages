import type { Category, Phase } from "../data/elements";
import type { LocaleCode } from "./locales";

export interface PlaceParams {
  name: string;
  symbol: string;
  number: number;
  category: string;
  categoryLower: string;
  group: number | null;
  period: number;
  phase: Phase;
  phaseLabel: string;
  isPredictedPhase: boolean;
  prev: { name: string; symbol: string } | null;
  next: { name: string; symbol: string } | null;
}

export interface StructureParams {
  name: string;
  symbol: string;
  number: number;
  electronConfig: string;
  superscriptConfig: string;
  outerElectrons: number;
  aufbauNote: string | null;
  electronegativity: number | null;
  ionizationEnergy: string | null; // e.g. "762.5 kJ/mol" (already Bidi-isolated if RTL)
  covalentRadius: string | null; // e.g. "132 pm"
  density: string | null; // e.g. "7.874 g/cm³"
}

export interface DiscoveryParams {
  name: string;
  symbol: string;
  number: number;
  mass: string;
  synthetic: boolean;
  mononuclidic: boolean;
  massNumber: number;
  discoveredYear: number | null;
  discoveredBy: string | null;
}

export interface LocaleUiStrings {
  siteTitle: string;
  siteDescription: string;
  skipToContent: string;
  primaryNavLabel: string;
  navAllElements: string;
  navCompare: string;
  navPracticeQuizzes: string;
  navStudyLab: string;
  langSwitcherLabel: string;
  footerCreditPrefix: string;
  footerBuiltBy: string;
  footerSourcesLabel: string;
  footerAnd: string;
  footerSourceCode: string;
  footerLicenseSuffix: string;
  footerNavLabel: string;
  footerAbout: string;
  footerPrivacy: string;
  footerTerms: string;
  breadcrumbLabel: string;
  breadcrumbHome: string;
  breadcrumbElements: string;

  // Home page
  homeHeroTitle: string;
  homeHeroLead: string;
  homeExploreLabLabel: string;
  homeCtaQuiz: string;
  homeCtaAtom: string;
  homeCtaCompare: string;
  homeFeaturesLabel: string;
  homeFeature1Title: string;
  homeFeature1Desc: string;
  homeFeature2Title: string;
  homeFeature2Desc: string;
  homeFeature3Title: string;
  homeFeature3Desc: string;
  videoEyebrow: string;
  videoTitle: string;
  videoLead: string;
  videoCreditPrefix: string;
  videoCreditLink: string;
  videoCreditMiddle: string;
  videoCreditSong: string;
  videoPlayLabel: string;
  videoDurationMeta: string;
  videoAriaLabel: string;
  videoFallbackPrefix: string;
  videoWatchOnX: string;
  videoStatusIdle: string;
  videoStatusLoading: string;
  videoStatusPlaying: string;
  videoStatusFailed: string;
  videoRetryLabel: string;
  homeLookupHeading: string;
  searchLabel: string;
  searchPlaceholder: string;
  searchNoMatches: string; // template with {query}
  searchShownCount: string; // template with {shown} and {total}
  periodicTableAria: string;
  cellAriaTemplate: string; // template with {name}, {symbol}, {number}
  legendAria: string;
  panelDefaultTitle: string;
  panelElementSub: string; // template with {number}
  panelShareAria: string;
  panelShareLabel: string;
  panelShowMoreAria: string;
  panelShowMoreLabel: string;
  panelCloseAria: string;
  panelPlaceholder: string;
  panelLoading: string;
  panelUnavailable: string;
  panelLoadError: string;
  shareToastShared: string;
  shareToastCopied: string;
  shareToastUnavailable: string;

  // Elements directory (/elements/)
  elementsMetaTitle: string;
  elementsMetaDesc: string;
  elementsHeading: string;
  elementsLead: string;
  elementsItemListName: string;

  // Compare (/compare/)
  compareMetaTitle: string;
  compareMetaDescTemplate: string; // {names}
  compareHeading: string;
  compareLead: string;
  compareFormAria: string;
  compareSlotLabel: string; // {n}
  compareOptionalSuffix: string;
  compareNoneOption: string;
  compareNoscriptTemplate: string; // {names}
  compareHintTwoDifferent: string;
  compareHintAtLeastTwo: string;
  compareBackTable: string;
  compareBrowseElements: string;

  // Element detail (/element/<slug>/)
  elementGroupPeriodMeta: string; // "{category} · {group} · {period}"
  elementGroupNumber: string; // "Group {group}"
  elementPeriodNumber: string; // "Period {period}"
  elementFBlockLabel: string;
  elementShareButton: string;
  elementShareAria: string; // "Share {name}"
  elementShareTextTemplate: string; // "{name}: element {number}, {category}, atomic mass {mass}."
  elementCompareNeighbours: string;
  elementExploreShells: string;
  elementQuizOn: string; // "Quiz on {name}"
  elementBackToTable: string;
  elementFactsCaption: string; // "Key properties of {name}"
  elementSourcesHeading: string;
  elementOxygenSulfurLink: string;
  elementOtherInGroup: string; // "Other elements in group {group}"
  elementOtherLanthanides: string;
  elementOtherActinides: string;
  elementNavAria: string;
  elementOgImageAltTemplate: string; // "{name} ({symbol}), element {number}: periodic table tile with key facts"

  // Oxygen & Sulfur (/oxygen-and-sulfur/)
  oxsBreadcrumb: string;
  oxsTitle: string;
  oxsShortAnswerLabel: string;
  oxsAnswer: string;
  oxsIntroBeforeO: string;
  oxsRscOxygen: string;
  oxsIntroBetween: string;
  oxsRscSulfur: string;
  oxsIntroAfterS: string;
  oxsConfigHeading: string;
  oxsConfigLead: string;
  oxsTableCaption: string;
  oxsColProperty: string;
  oxsRowShells: string;
  oxsTrendsPara: string; // {oEn}, {sEn}, {oIe}, {sIe}, {oRad}, {sRad}
  oxsBracketPara: string;
  oxsIdenticalHeading: string;
  oxsIdenticalPara: string;
  oxsTryHeading: string;
  oxsTryCompareLink: string;
  oxsTryBetween1: string;
  oxsTryOxygenViews: string;
  oxsTryBetween2: string;
  oxsTrySulfurViews: string;
  oxsTryAfter: string;
  oxsShareButton: string;
  oxsSourcePrefix: string;
  oxsSourceAnd: string;
  oxsSourceSuffix: string;

  // About (/about/)
  aboutTitle: string;
  aboutMetaDesc: string;
  aboutIntroHtml: string; // uses {elementsHref}, {compareHref}, {studyHref}
  aboutModelsHeading: string;
  aboutModelsPara1Html: string;
  aboutModelsPara2: string;
  aboutProgressHeading: string;
  aboutProgressParaHtml: string; // uses {savedHref}, {privacyHref}
  aboutSourceHeading: string;
  aboutSourceParaHtml: string;

  // Governing-Law Notice (Layer 4 Playbook requirement for non-English legal pages)
  legalGoverningBannerHtml: string; // uses {englishHref}

  // Privacy (/privacy/)
  privacyTitle: string;
  privacyMetaDesc: string;
  privacyUpdated: string;
  privacyLocalHeading: string;
  privacyLocalPara1: string;
  privacyLocalPara2Html: string; // uses {savedHref}
  privacyAnalyticsHeading: string;
  privacyAnalyticsPara1: string;
  privacyAnalyticsPara2Html: string;
  privacyExternalHeading: string;
  privacyExternalPara: string;
  privacyClassroomHeading: string;
  privacyClassroomParaHtml: string;

  // Terms (/terms/)
  termsTitle: string;
  termsMetaDesc: string;
  termsUpdated: string;
  termsEduHeading: string;
  termsEduPara: string;
  termsDataHeading: string;
  termsDataPara: string;
  termsBackupsHeading: string;
  termsBackupsParaHtml: string; // uses {savedHref}
  termsSourceHeading: string;
  termsSourceParaHtml: string;
  termsWarrantyHeading: string;
  termsWarrantyPara: string;
  termsContactHeading: string;
  termsContactParaHtml: string; // uses {privacyHref}

  // 404
  notFoundTitle: string;
  notFoundMetaDesc: string;
  notFoundHeading: string;
  notFoundBody: string;

  // /llms.txt localized strings
  llmsOverview: string;
  llmsCoreHeading: string;
  llmsSectionTableDesc: string;
  llmsSectionElementsDesc: string;
  llmsSectionCompareDesc: string;
  llmsSectionStudyDesc: string;
  llmsSectionQuizDesc: string;
  llmsSectionOxsDesc: string;
  llmsSectionAboutDesc: string;
  llmsFaqHeading: string;
  llmsFaqQ1: string;
  llmsFaqA1: string;
  llmsFaqQ2: string;
  llmsFaqA2: string;
  llmsFaqQ3: string;
  llmsFaqA3: string;
  llmsElementsHeading: string;
}

export interface FactLabels {
  atomicNumber: string;
  symbol: string;
  standardAtomicWeight: string;
  atomicMass: string;
  category: string;
  group: string;
  period: string;
  electronConfiguration: string;
  highestOccupiedShell: string;
  phaseAtStp: string;
  densityAtStp: string;
  paulingElectronegativity: string;
  firstIonizationEnergy: string;
  covalentRadius: string;
  discovered: string;
  notability: string;
}

export interface LocaleArticleGrammar {
  pageTitle: (name: string, symbol: string) => string;
  metaDescription: (params: {
    name: string;
    symbol: string;
    electronConfig: string;
    electronegativity: number | null;
    ionizationEnergy: string | null;
  }) => string;
  summary: (name: string, highlight: string) => string;
  sectionHeadings: [string, string, string];
  placeBody: (p: PlaceParams) => string;
  structureBody: (p: StructureParams) => string;
  discoveryBody: (p: DiscoveryParams) => string;
  factLabels: FactLabels;
  notEstablished: string;
  antiquity: string;
  syntheticWeightNote: (mass: string) => string;
  predictedPhaseLabel: (phaseLabel: string) => string;
  countElectrons: (n: number) => string;
  discoveredFactValue: (year: number | null, by: string | null) => string;
  citationTitles: {
    pubchem: (name: string) => string;
    rsc: (name: string, symbol: string) => string;
    nist: string;
    ciaaw: string;
  };
  sourceNote: string;
}

export interface LocalePack {
  code: LocaleCode;
  names: Readonly<Record<string, string>>;
  searchAliases?: Readonly<Record<string, string>>;
  categories: Readonly<Record<Category, string>>;
  phases: Readonly<Record<Phase, string>>;
  highlights: Readonly<Record<string, string>>;
  aufbauNotes: Readonly<Record<string, string>>;
  ui: LocaleUiStrings;
  article: LocaleArticleGrammar;
}
