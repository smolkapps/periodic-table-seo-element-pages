import { SITE } from "../../config";
import { ELEMENTS, CATEGORY_META, type Category, type Phase } from "../../lib/elements";
import { AUFBAU_NOTES, HIGHLIGHTS } from "../../../companion/src/data/elementsData.js";
import type { LocalePack } from "../types";

const EN_NAMES: Record<string, string> = Object.fromEntries(
  ELEMENTS.map((el) => [el.symbol, el.name]),
);

const EN_CATEGORIES: Record<Category, string> = Object.fromEntries(
  (Object.keys(CATEGORY_META) as Category[]).map((cat) => [
    cat,
    CATEGORY_META[cat].label,
  ]),
) as Record<Category, string>;

const EN_PHASES: Record<Phase, string> = {
  solid: "Solid",
  liquid: "Liquid",
  gas: "Gas",
};

function countNoun(n: number, noun: string): string {
  return `${n} ${noun}${n === 1 ? "" : "s"}`;
}

export const EN_PACK: LocalePack = {
  code: "en",
  names: EN_NAMES,
  searchAliases: {
    Al: "aluminum",
    Cs: "cesium",
    S: "sulphur",
    W: "wolfram",
  },
  categories: EN_CATEGORIES,
  phases: EN_PHASES,
  highlights: HIGHLIGHTS as Record<string, string>,
  aufbauNotes: AUFBAU_NOTES as Record<string, string>,
  ui: {
    siteTitle: SITE.title,
    siteDescription: SITE.description,
    skipToContent: "Skip to content",
    primaryNavLabel: "Primary",
    navAllElements: "All elements",
    navCompare: "Compare",
    navPracticeQuizzes: "Practice quizzes",
    navStudyLab: "Study lab",
    langSwitcherLabel: "Language",
    footerCreditPrefix: "© 2025 Smolk Apps.",
    footerBuiltBy: "Built by",
    footerSourcesLabel: "Reference sources:",
    footerAnd: "and",
    footerSourceCode: "Source code",
    footerLicenseSuffix: "under the MIT license.",
    footerNavLabel: "About ElementaLearn",
    footerAbout: "About",
    footerPrivacy: "Privacy",
    footerTerms: "Terms",
    breadcrumbLabel: "Breadcrumb",
    breadcrumbHome: "Home",
    breadcrumbElements: "Elements",

    homeHeroTitle: "Understand the elements. Then test yourself.",
    homeHeroLead:
      "Explore all 118 chemical elements, see their electron shells and orbitals, compare their properties, and practise what you learn. Keep your study deck, notes and quiz progress on your own device. No account required.",
    homeExploreLabLabel: "Explore the study lab",
    homeCtaQuiz: "Start a five-question quiz",
    homeCtaAtom: "Explore an atom",
    homeCtaCompare: "Compare elements",
    homeFeaturesLabel: "Ways to learn chemistry",
    homeFeature1Title: "See atomic structure",
    homeFeature1Desc:
      "Switch between simplified electron shells and subshell orbitals.",
    homeFeature2Title: "Learn through practice",
    homeFeature2Desc:
      "Get answer explanations, review missed elements and print worksheets.",
    homeFeature3Title: "Build your study deck",
    homeFeature3Desc:
      "Save elements and notes, then export a backup of your progress.",
    videoEyebrow: "The elements, in motion",
    videoTitle: "A periodic table you can see and hear",
    videoLead:
      "Google DeepMind’s demo pairs a 3D periodic table with electron animations and light spectra.",
    videoCreditPrefix: "Video:",
    videoCreditLink: "Google DeepMind on X",
    videoCreditMiddle: "Built with Gemini 4 Argon in Antigravity.",
    videoCreditSong: "Song: “The Elements” by Tom Lehrer.",
    videoPlayLabel: "Play video",
    videoDurationMeta: "88 seconds · Google DeepMind",
    videoAriaLabel: "Google DeepMind’s 3D periodic table video",
    videoFallbackPrefix: "Your browser cannot play this video.",
    videoWatchOnX: "Watch the original on X",
    videoStatusIdle: "Play the 88-second video here.",
    videoStatusLoading: "Loading video…",
    videoStatusPlaying: "Playing Google DeepMind’s 88-second periodic table video.",
    videoStatusFailed:
      "The inline video could not be loaded here. You can watch the original post on X.",
    videoRetryLabel: "Try loading video again",
    homeLookupHeading: "Look up any element",
    searchLabel: "Filter elements",
    searchPlaceholder: "Filter by name, symbol, number, or category…",
    searchNoMatches: "No elements match “{query}”. Press Escape to clear.",
    searchShownCount: "{shown} of {total} elements shown",
    periodicTableAria: "Periodic table of the elements",
    cellAriaTemplate:
      "{name}, symbol {symbol}, atomic number {number}. Open details.",
    legendAria: "Category legend",
    panelDefaultTitle: "Element",
    panelElementSub: "Element {number}",
    panelShareAria: "Share this element",
    panelShareLabel: "Share",
    panelShowMoreAria: "Open full element page",
    panelShowMoreLabel: "Show more",
    panelCloseAria: "Close panel",
    panelPlaceholder: "Select an element to load its article.",
    panelLoading: "Loading article…",
    panelUnavailable: "Article unavailable. Open the full page instead.",
    panelLoadError:
      "Could not load the article here. Use “Show more” to open the full page.",
    shareToastShared: "Shared.",
    shareToastCopied: "Link copied to clipboard.",
    shareToastUnavailable:
      "Sharing unavailable - copy the URL from your address bar.",

    elementsMetaTitle: "All Elements",
    elementsMetaDesc:
      "A complete, browsable index of all 118 chemical elements grouped by category: alkali metals, noble gases, transition metals, lanthanides, actinides, and more. Each links to its own dedicated page.",
    elementsHeading: "All 118 Elements",
    elementsLead:
      "Every element grouped by category. Each name links to a dedicated, fully indexable page with its article, properties, and structured data.",
    elementsItemListName: "All chemical elements, by category",

    compareMetaTitle: "Compare elements",
    compareMetaDescTemplate:
      "Compare chemical elements side by side: atomic mass, category, group, period, electron configuration, and discovery. Choose any two or three of the 118 elements. Defaults to {names}.",
    compareHeading: "Compare elements",
    compareLead:
      "Put any two or three elements side by side and see how their core properties line up: atomic mass, category, group and period, electron configuration, and when each was discovered. The greatest value in each numeric row is highlighted.",
    compareFormAria: "Choose elements to compare",
    compareSlotLabel: "Element {n}",
    compareOptionalSuffix: " (optional)",
    compareNoneOption: "None",
    compareNoscriptTemplate:
      "Choosing your own elements requires JavaScript. The comparison below shows the default selection ({names}); enable JavaScript to swap in any of the 118 elements and get a shareable link.",
    compareHintTwoDifferent: "Pick two different elements to compare.",
    compareHintAtLeastTwo: "Pick at least two elements to compare.",
    compareBackTable: "Back to the table",
    compareBrowseElements: "Browse all elements",

    elementGroupPeriodMeta: "{category} · {group} · {period}",
    elementGroupNumber: "Group {group}",
    elementPeriodNumber: "Period {period}",
    elementFBlockLabel: "Group f-block",
    elementShareButton: "Share",
    elementShareAria: "Share {name}",
    elementShareTextTemplate:
      "{name}: element {number}, {category}, atomic mass {mass}.",
    elementCompareNeighbours: "Compare with neighbours",
    elementExploreShells: "Explore shells & orbitals",
    elementQuizOn: "Quiz on {name}",
    elementBackToTable: "Back to table",
    elementFactsCaption: "Key properties of {name}",
    elementSourcesHeading: "Sources",
    elementOxygenSulfurLink:
      "Why do oxygen and sulfur have similar properties?",
    elementOtherInGroup: "Other elements in group {group}",
    elementOtherLanthanides: "Other lanthanides",
    elementOtherActinides: "Other actinides",
    elementNavAria: "Element navigation",
    elementOgImageAltTemplate:
      "{name} ({symbol}), element {number}: periodic table tile with key facts",

    oxsBreadcrumb: "Oxygen and sulfur",
    oxsTitle: "Why do oxygen and sulfur have similar properties?",
    oxsShortAnswerLabel: "Short answer.",
    oxsAnswer:
      "Oxygen and sulfur have similar chemical properties because both are in group 16 and have six electrons in their outermost occupied shell.",
    oxsIntroBeforeO:
      "Those outer electrons help explain patterns in bonding and reactivity. Oxygen and sulfur share an outer-shell pattern, so the periodic table places them in the same column. They have different numbers of occupied shells, which is why they sit in different rows. The ",
    oxsRscOxygen: "Royal Society of Chemistry's oxygen reference",
    oxsIntroBetween: " and ",
    oxsRscSulfur: "sulfur reference",
    oxsIntroAfterS:
      " give their group, period and ground-state configurations.",
    oxsConfigHeading: "How do their electron configurations compare?",
    oxsConfigLead:
      "A neutral oxygen atom has eight electrons; a neutral sulfur atom has sixteen. Count the electrons in the highest numbered shell to find their outer-shell electrons: oxygen's 2s² 2p⁴ and sulfur's 3s² 3p⁴ each contain six.",
    oxsTableCaption: "Neutral atoms in their ground state",
    oxsColProperty: "Property",
    oxsRowShells: "Electrons by shell",
    oxsTrendsPara:
      "Down group 16, the recorded Pauling electronegativity falls from {oEn} for oxygen to {sEn} for sulfur, and the first ionization energy falls from {oIe} to {sIe}. The covalent radius rises from {oRad} to {sRad}. Those are the same study-tool figures used on the element pages (Pauling electronegativity, NIST first ionization energy, Cordero et al. covalent radius). The shared count of six outer-shell electrons explains the similar bonding pattern. The different shells explain why the trend values are not the same.",
    oxsBracketPara:
      "The bracketed symbols stand for filled inner shells: [He] accounts for two electrons and [Ne] for ten. Adding the remaining six gives the full electron count for each neutral atom. The shell counts summarize that arrangement; they don't show electron paths or orbital shapes.",
    oxsIdenticalHeading: "Does the same group mean identical properties?",
    oxsIdenticalPara:
      "No. Group membership predicts useful chemical similarities, but doesn't make two elements interchangeable. At 20°C oxygen is a gas, while sulfur is a solid. The RSC also lists different common oxidation states: −1 and −2 for oxygen, compared with −2, +2, +4 and +6 for sulfur. A shared outer-shell count is a starting point for understanding their chemistry.",
    oxsTryHeading: "Try the comparison",
    oxsTryCompareLink: "Compare oxygen and sulfur side by side",
    oxsTryBetween1: ", then open ",
    oxsTryOxygenViews: "oxygen's shell and orbital views",
    oxsTryBetween2: " and ",
    oxsTrySulfurViews: "sulfur's views",
    oxsTryAfter:
      ". Check that each neutral atom's electrons add up to its atomic number, then identify the six outer-shell electrons in each configuration.",
    oxsShareButton: "Share this explanation",
    oxsSourcePrefix: "Sources: Royal Society of Chemistry, ",
    oxsSourceAnd: " and ",
    oxsSourceSuffix:
      ". Fact boxes and oxidation-state tables checked November 3, 2026.",

    aboutTitle: "About ElementaLearn",
    aboutMetaDesc:
      "Learn what ElementaLearn offers, where its chemistry references come from, and how to contact its creator.",
    aboutIntroHtml:
      'ElementaLearn is a free chemistry reference and study tool by <a href="https://www.smolkin.org">Michael Smolkin</a> at Smolk Apps. Explore <a href="{elementsHref}">all 118 elements</a>, <a href="{compareHref}">compare their properties</a>, and use the <a href="{studyHref}">study lab</a> for simplified atom diagrams, quizzes, printable worksheets, study notes and a saved element deck. No account is required.',
    aboutModelsHeading: "Using the models and reference values",
    aboutModelsPara1Html:
      'Electron-shell and orbital diagrams are teaching models. They don\'t show scale-accurate atoms or paths followed by electrons. Element pages link to references so you can check a value or explore it further, including <a href="https://ciaaw.org/atomic-weights.htm">IUPAC CIAAW</a>, <a href="https://www.nist.gov/pml/atomic-spectra-database">NIST</a>, <a href="https://pubchem.ncbi.nlm.nih.gov/periodic-table/">PubChem</a> and the <a href="https://periodic-table.rsc.org/">Royal Society of Chemistry</a>.',
    aboutModelsPara2:
      "Check important values against the cited references and your course materials. ElementaLearn isn't a laboratory safety guide, official exam resource or substitute for a teacher. The named reference organizations don't endorse this website.",
    aboutProgressHeading: "Your study progress",
    aboutProgressParaHtml:
      'Notes, quiz history and saved elements stay in this browser on this device. The <a href="{savedHref}">Saved page</a> can export a JSON backup and import one again. Read the <a href="{privacyHref}">privacy policy</a> for the distinction between local study data and website usage analytics.',
    aboutSourceHeading: "Source code and feedback",
    aboutSourceParaHtml:
      'The <a href="https://github.com/smolkapps/periodic-table-seo-element-pages">source code</a> is available under the MIT license. To report an error or suggest a change, email <a href="mailto:michael@smolkin.org">michael@smolkin.org</a>. Include the page or element and, for a factual correction, the reference you\'re using.',

    legalGoverningBannerHtml: "",

    privacyTitle: "Privacy Policy",
    privacyMetaDesc:
      "How ElementaLearn keeps study data in your browser, measures website usage, and handles optional external video and reference links.",
    privacyUpdated: "Last updated November 11, 2026.",
    privacyLocalHeading: "Study data stored on your device",
    privacyLocalPara1:
      "ElementaLearn requires no student account, name, email address, birth date or school. Your saved elements, mastery marks, notes and quiz history are stored in this browser on this device. The study app doesn't upload this progress to a cloud profile. Website analytics are separate from your study records.",
    privacyLocalPara2Html:
      'Use <a href="{savedHref}">Export JSON on the Saved page</a> to keep a backup or move progress to another browser. Importing a backup is an action you choose. Remove individual saved items in the app, or clear this site\'s data in your browser settings to remove local progress. Smolk Apps can\'t recover cleared browser data.',
    privacyAnalyticsHeading: "Website analytics and delivery",
    privacyAnalyticsPara1:
      "The reference website uses Umami to measure page visits, referrals and actions such as opening an element or starting practice. The website is delivered through Cloudflare, which also supplies security and performance measurement. These services receive technical information needed for web requests, such as the requested URL, IP address and browser information. This site therefore shouldn't be treated as a website with no analytics or third-party requests.",
    privacyAnalyticsPara2Html:
      'Study notes, saved decks and quiz-answer records aren\'t included in the website\'s configured usage events. For more information about these services, see <a href="https://umami.is/privacy">Umami\'s privacy information</a> and <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare\'s privacy policy</a>.',
    privacyExternalHeading: "Optional video and outside links",
    privacyExternalPara:
      "Playing the credited video on the homepage loads media from X/Twitter. That provider receives the media requests and applies its own policies. The video isn't required to use ElementaLearn. Following a science reference, source-code or creator link takes you to another website with its own privacy policy.",
    privacyClassroomHeading: "Classroom use and questions",
    privacyClassroomParaHtml:
      'Teachers and students can use the public tools without creating accounts. This page doesn\'t claim certification under a school privacy standard; check your school\'s requirements before classroom use. For questions, email <a href="mailto:michael@smolkin.org">michael@smolkin.org</a>.',

    termsTitle: "Terms of Use",
    termsMetaDesc:
      "Educational-use guidance, chemistry model limitations, local progress backups, and the ElementaLearn source-code license.",
    termsUpdated: "Last updated November 11, 2026.",
    termsEduHeading: "Educational use",
    termsEduPara:
      "ElementaLearn is a free study aid for learning the periodic table. It isn't a substitute for a textbook, laboratory manual, teacher or official exam materials. Confirm values that matter for an assignment, experiment or safety decision against a primary reference.",
    termsDataHeading: "Reference data and teaching models",
    termsDataPara:
      "Element pages compile published reference information and link to sources. Values are reference data, rather than certified measurements. Missing or experimentally unestablished properties may be unavailable. Simplified shell and subshell diagrams don't depict electron paths or scale-accurate atoms. A quiz score reflects that practice round; it isn't a qualification or an independent assessment of course mastery.",
    termsBackupsHeading: "Progress and backups",
    termsBackupsParaHtml:
      'Study progress is stored in your browser on your device. Use <a href="{savedHref}">Export JSON on the Saved page</a> before clearing browser data or changing devices. Smolk Apps can\'t recover progress that was cleared or lost from your device.',
    termsSourceHeading: "Source code and attribution",
    termsSourceParaHtml:
      'The <a href="https://github.com/smolkapps/periodic-table-seo-element-pages">ElementaLearn source code</a> is available under its <a href="https://github.com/smolkapps/periodic-table-seo-element-pages/blob/main/LICENSE">MIT license</a>. That license governs reuse of the code. Linked reference material and the credited third-party video retain their respective owners\' terms. Don\'t imply endorsement by a reference organization or another rights holder.',
    termsWarrantyHeading: "No warranty",
    termsWarrantyPara:
      "ElementaLearn is provided as is, without a warranty that its content is complete, error-free or suitable for a particular purpose. The source-code license includes its warranty and liability terms.",
    termsContactHeading: "Contact",
    termsContactParaHtml:
      'Questions or corrections can be sent to <a href="mailto:michael@smolkin.org">michael@smolkin.org</a>. See the <a href="{privacyHref}">privacy policy</a> for data and analytics information.',

    notFoundTitle: "Element not found",
    notFoundMetaDesc:
      "That page does not exist. Return to the periodic table.",
    notFoundHeading: "404: Off the table",
    notFoundBody:
      "That element or page doesn't exist. Maybe it hasn't been synthesized yet.",

    llmsOverview:
      "ElementaLearn (https://elementalearn.com/, also known as Elementa) is a free, open-source interactive periodic table and chemistry practice application created by Michael Smolkin at Smolk Apps. It provides dedicated, static, source-verified reference pages for all 118 IUPAC chemical elements across 23 languages alongside an offline-capable browser study lab with simplified Bohr electron shells, subshell orbital diagrams, periodic trend comparisons, adaptive quizzes, flashcards, printable worksheets, and local JSON study-deck backups. No account or login is required.",
    llmsCoreHeading: "Core Sections & Interactive Tools",
    llmsSectionTableDesc:
      "Filter all 118 elements by name, symbol, atomic number, or chemical family; inspect periodic trends and open the slide-over reference drawer.",
    llmsSectionElementsDesc:
      "Complete numerical and alphabetical index of all 118 elements with atomic mass, standard state, and category.",
    llmsSectionCompareDesc:
      "Compare electron configuration, electronegativity, atomic radius, ionization energy, density, and discovery history across elements (e.g., Iron vs. Gold vs. Oxygen).",
    llmsSectionStudyDesc:
      "Interactive Bohr shell and subshell orbital visualizer, periodic trend quizzes, saved flashcard deck, and printable practice worksheets.",
    llmsSectionQuizDesc:
      "Immediate no-account practice round on atomic radius, ionization energy, and electronegativity trends.",
    llmsSectionOxsDesc:
      "Focused classroom and self-study guide comparing Period 2 Oxygen (O, Z=8) and Period 3 Sulfur (S, Z=16).",
    llmsSectionAboutDesc:
      "Methodology and primary scientific references (IUPAC CIAAW standard atomic weights, NIST Atomic Spectra Database, NCBI PubChem, and the Royal Society of Chemistry).",
    llmsFaqHeading: "Common Chemistry Questions Answered by Elementa",
    llmsFaqQ1:
      "How do periodic trends change across a period and down a group?",
    llmsFaqA1:
      "Across a period from left to right, increasing effective nuclear charge pulls the valence shell inward (decreasing atomic radius and generally increasing first ionization energy and Pauling electronegativity). Down a group, added principal quantum shells increase atomic radius and shield valence electrons.",
    llmsFaqQ2:
      "Why do Chromium (Z=24) and Copper (Z=29) have anomalous electron configurations?",
    llmsFaqA2:
      "Chromium (`[Ar] 3d5 4s1`) and Copper (`[Ar] 3d10 4s1`) promote one 4s electron into the 3d subshell to achieve the lower-energy exchange stabilization of a half-filled (`d5`) or fully filled (`d10`) d-subshell.",
    llmsFaqQ3:
      "Which elements have no CIAAW standard atomic weight?",
    llmsFaqA3:
      "Technetium (Z=43), Promethium (Z=61), and all elements from Polonium (Z=84) upward except Thorium (Z=90), Protactinium (Z=91), and Uranium (Z=92) lack a standard terrestrial isotopic weight and are listed by the mass number of a characteristic radioisotope.",
    llmsElementsHeading: "All 118 Element Reference Pages by Category",
  },
  article: {
    pageTitle: (name, symbol) =>
      `${name} (${symbol}): Electron Configuration, Properties & Quiz`,
    metaDescription: ({
      name,
      symbol,
      electronConfig,
      electronegativity,
      ionizationEnergy,
    }) => {
      const parts = [
        `${name} (${symbol}): ground-state configuration ${electronConfig}`,
      ];
      if (electronegativity !== null) {
        parts.push(`Pauling electronegativity ${electronegativity}`);
      }
      if (ionizationEnergy !== null) {
        parts.push(`first ionization energy ${ionizationEnergy}`);
      }
      let text = `${parts.join(", ")}.`;
      if (text.length > 160) {
        text = `${name} (${symbol}): configuration ${electronConfig}.`;
      }
      return text;
    },
    summary: (name, highlight) => `${name} is ${highlight}.`,
    sectionHeadings: [
      "Place in the periodic table",
      "Electron configuration and trends",
      "Discovery and isotopes",
    ],
    placeBody: (p) => {
      const phaseSent = p.isPredictedPhase
        ? `The table lists its phase as ${p.phase}. For atomic number 104 and above, that phase is a prediction from periodic placement: these elements are produced a few atoms at a time, so a bulk sample is not measured.`
        : `At standard temperature and pressure it is a ${p.phase}.`;
      const neighSent =
        p.prev && p.next
          ? `It follows ${p.prev.name} (${p.prev.symbol}) and precedes ${p.next.name} (${p.next.symbol}) in order of atomic number.`
          : p.next
            ? `It is the first element, immediately followed by ${p.next.name} (${p.next.symbol}).`
            : p.prev
              ? `It follows ${p.prev.name} (${p.prev.symbol}) and is, so far, the heaviest element ever produced.`
              : "";
      return p.group !== null
        ? `${p.name} is a ${p.categoryLower} in group ${p.group}, period ${p.period}. ${phaseSent} ${neighSent}`
        : `${p.name} is a ${p.categoryLower} in period ${p.period}. It belongs to the f-block, which has no group number in the 18-column table. ${phaseSent} ${neighSent}`;
    },
    structureBody: (p) => {
      const trendParts = [
        p.electronegativity !== null
          ? `Pauling electronegativity ${p.electronegativity}`
          : "no established Pauling electronegativity",
        p.ionizationEnergy !== null
          ? `first ionization energy ${p.ionizationEnergy}`
          : "no measured first ionization energy",
        p.covalentRadius !== null
          ? `covalent radius ${p.covalentRadius}`
          : "no established covalent radius",
      ];
      const trendSent = `Recorded trend values: ${trendParts.join("; ")}.`;
      return [
        `A neutral ${p.name} atom has ${countNoun(p.number, "proton")} and ${countNoun(p.number, "electron")}. Its ground-state electron configuration is ${p.electronConfig}, and the highest occupied shell holds ${countNoun(p.outerElectrons, "electron")}.`,
        p.aufbauNote,
        trendSent,
      ]
        .filter(Boolean)
        .join(" ");
    },
    discoveryBody: (p) => {
      const capName =
        p.name.length === 0 ? p.name : p.name[0]!.toUpperCase() + p.name.slice(1);
      const discPhrase =
        p.discoveredBy === "Ancient" || p.discoveredYear === null
          ? "has been known since antiquity"
          : `was discovered in ${p.discoveredYear} by ${p.discoveredBy}`;
      let iso: string;
      if (p.number === 83) {
        iso = `Although ${p.name} has no stable isotopes, primordial 209Bi (alpha decay half-life about 2.01 x 10^19 years) occurs naturally in Earth's crust, and IUPAC CIAAW assigns a standard atomic weight of ${p.mass}.`;
      } else if (p.number === 90) {
        iso = `Although ${p.name} has no stable isotopes, primordial 232Th (half-life about 1.40 x 10^10 years) occurs naturally in Earth's crust, and IUPAC CIAAW assigns a standard atomic weight of ${p.mass}.`;
      } else if (p.number === 91) {
        iso = `Although ${p.name} has no stable isotopes, and primordial protactinium has long decayed away, natural 231Pa in 235U decay chains occurs in Earth's crust, and IUPAC CIAAW assigns a standard atomic weight of ${p.mass}.`;
      } else if (p.number === 92) {
        iso = `Although ${p.name} has no stable isotopes, primordial 238U and 235U (along with radiogenic 234U maintained through 238U decay) occur naturally in Earth's crust, and IUPAC CIAAW assigns a standard atomic weight of ${p.mass}.`;
      } else if (p.synthetic && p.number >= 95) {
        iso = `${p.name} is a synthetic element with no stable isotopes. CIAAW assigns no standard atomic weight, and ${p.mass} is a reference mass number.`;
      } else if (p.synthetic) {
        iso = `Every isotope of ${p.name} is radioactive. CIAAW assigns no standard atomic weight, and ${p.mass} is a reference mass number.`;
      } else if (p.mononuclidic) {
        iso = `Its standard atomic weight of ${p.mass} comes from its one naturally occurring stable isotope, ${p.symbol}-${p.massNumber}.`;
      } else {
        iso = `Its standard atomic weight of ${p.mass} reflects the terrestrial mix of its naturally occurring isotopes.`;
      }
      return `${capName} ${discPhrase}. ${iso}`;
    },
    factLabels: {
      atomicNumber: "Atomic number",
      symbol: "Symbol",
      standardAtomicWeight: "Standard atomic weight",
      atomicMass: "Atomic mass",
      category: "Category",
      group: "Group",
      period: "Period",
      electronConfiguration: "Electron configuration",
      highestOccupiedShell: "Highest occupied shell",
      phaseAtStp: "Phase at STP",
      densityAtStp: "Density at STP",
      paulingElectronegativity: "Pauling electronegativity",
      firstIonizationEnergy: "First ionization energy",
      covalentRadius: "Covalent radius",
      discovered: "Discovered",
      notability: "Notability",
    },
    notEstablished: "Not established",
    antiquity: "Antiquity",
    syntheticWeightNote: (mass) =>
      `${mass} (reference mass number, no CIAAW weight)`,
    predictedPhaseLabel: (phaseLabel) => `${phaseLabel} (predicted)`,
    countElectrons: (n) => countNoun(n, "electron"),
    discoveredFactValue: (year, by) =>
      year !== null ? `${year} (${by})` : "Antiquity",
    citationTitles: {
      pubchem: (name) => `${name}: atomic and physical properties`,
      rsc: (name, symbol) => `${name} (${symbol}) visual elements reference`,
      nist: "Ground levels and ionization energies for the neutral atoms",
      ciaaw: "Standard atomic weights of the elements",
    },
    sourceNote:
      "Trend figures are the Pauling electronegativities, NIST first ionization energies, and Cordero et al. covalent radii compiled for the study tools. Standard atomic weights follow IUPAC CIAAW. Where a value is missing from that dataset, the table says it is not established.",
  },
};
