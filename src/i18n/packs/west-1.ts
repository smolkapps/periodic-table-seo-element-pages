import { defineLocalePack } from "./builder";

const FR_H_ASPIRATE = new Set(["hafnium", "hassium", "holmium"]);
function frElides(name: string): boolean {
  const lower = name.toLowerCase();
  return (
    /^[aeiouyàâäéèêëîïôöùûüÿ]/.test(lower) ||
    (lower.startsWith("h") && !FR_H_ASPIRATE.has(lower))
  );
}
function frDe(name: string): string {
  const lower = name.toLowerCase();
  return frElides(lower) ? `d’${lower}` : `de ${lower}`;
}
function frLe(name: string, cap = false): string {
  const lower = name.toLowerCase();
  if (frElides(lower)) return `${cap ? "L" : "l"}’${lower}`;
  return `${cap ? "Le" : "le"} ${lower}`;
}
function frDu(name: string): string {
  const lower = name.toLowerCase();
  return frElides(lower) ? `de l’${lower}` : `du ${lower}`;
}
function joinLast(list: string, conj: string): string {
  return list.replace(/,\s+([^,]+)$/, `${conj}$1`);
}
const SUP_MAP: Record<string, string> = {
  "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴",
  "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹",
};
function supDigits(n: number): string {
  return String(n).replace(/[0-9]/g, (d) => SUP_MAP[d] ?? d);
}
function deFormatDiscoverers(by: string): string {
  if (by.endsWith(" et al.")) {
    return `von ${by.slice(0, -7)} und seinem Team`;
  }
  const instMap: Record<string, string> = {
    "Gesellschaft für Schwerionenforschung": "von der Gesellschaft für Schwerionenforschung",
    "Lawrence Berkeley National Laboratory": "vom Lawrence Berkeley National Laboratory",
    "Joint Institute for Nuclear Research": "vom Joint Institute for Nuclear Research",
    LLNL: "vom LLNL",
    ORNL: "vom ORNL",
    RIKEN: "vom RIKEN",
  };
  const parts = by.split(/,\s+/);
  const hasInst = parts.some((p) => Object.prototype.hasOwnProperty.call(instMap, p));
  if (hasInst) {
    const mapped = parts.map((p) => instMap[p] ?? `von ${p}`).join(", ");
    return joinLast(mapped, " und ");
  }
  return `von ${joinLast(parts.join(", "), " und ")}`;
}
function isEsFem(name: string): boolean {
  return name.toLowerCase() === "plata";
}
function esEl(name: string): string {
  return `${isEsFem(name) ? "La" : "El"} ${name.toLowerCase()}`;
}
function esAl(name: string): string {
  return isEsFem(name) ? "a la plata" : `al ${name.toLowerCase()}`;
}
function esDel(name: string): string {
  return isEsFem(name) ? "de la plata" : `del ${name.toLowerCase()}`;
}
function esPorEl(name: string): string {
  return isEsFem(name) ? "por la plata" : `por el ${name.toLowerCase()}`;
}
function esFormatDiscoverers(by: string): string {
  const mapped = by
    .split(/,\s+/)
    .map((part) => {
      if (part === "Gesellschaft für Schwerionenforschung") return "la Gesellschaft für Schwerionenforschung";
      if (part === "Lawrence Berkeley National Laboratory") return "el Lawrence Berkeley National Laboratory";
      if (part === "Joint Institute for Nuclear Research") return "el Joint Institute for Nuclear Research";
      if (part === "LLNL") return "el LLNL";
      if (part === "ORNL") return "el ORNL";
      return part;
    });
  if (mapped.length <= 1) return mapped[0] ?? by;
  const last = mapped[mapped.length - 1]!;
  const conj = /^(?:i|hi)(?![aeiouáéíóú])/i.test(last) ? " e " : " y ";
  return `${mapped.slice(0, -1).join(", ")}${conj}${last}`;
}
function frFormatFactDiscoverers(by: string): string {
  const mapped = by
    .split(/,\s+/)
    .map((part) => {
      if (part === "Joint Institute for Nuclear Research") return "Institut unifié de recherches nucléaires";
      if (part === "Lawrence Berkeley National Laboratory") return "Laboratoire national Lawrence-Berkeley";
      if (part === "Gesellschaft für Schwerionenforschung") return "GSI";
      return part;
    })
    .join(", ");
  return joinLast(mapped, " et ");
}
function frFormatDiscoverers(by: string): string {
  const mapped = by
    .split(/,\s+/)
    .map((part) => {
      if (part === "Joint Institute for Nuclear Research") return "l’Institut unifié de recherches nucléaires (JINR)";
      if (part === "Lawrence Berkeley National Laboratory") return "le Laboratoire national Lawrence-Berkeley";
      if (part === "Gesellschaft für Schwerionenforschung") return "la Gesellschaft für Schwerionenforschung (GSI)";
      if (part === "RIKEN") return "le RIKEN";
      if (part === "LLNL") return "le LLNL";
      if (part === "ORNL") return "l’ORNL";
      return part;
    })
    .join(", ");
  return joinLast(mapped, " et ");
}
function itArtPrefix(name: string): "lo" | "l’" | "il" {
  const lower = name.toLowerCase();
  if (/^(?:i[aeiouàèéìòù]|s[bcdfghlmnpqrstvwxyz]|z|x|gn|ps|pn)/.test(lower)) return "lo";
  if (/^[aeiouàèéìòùh]/.test(lower)) return "l’";
  return "il";
}
function itDefArt(name: string): string {
  const lower = name.toLowerCase();
  const art = itArtPrefix(lower);
  return art === "l’" ? `l’${lower}` : `${art} ${lower}`;
}
function itDefArtCap(name: string): string {
  const lower = name.toLowerCase();
  const art = itArtPrefix(lower);
  if (art === "l’") return `L’${lower}`;
  return `${art === "lo" ? "Lo" : "Il"} ${lower}`;
}
function itDa(name: string): string {
  const lower = name.toLowerCase();
  const art = itArtPrefix(lower);
  if (art === "l’") return `dall’${lower}`;
  return `${art === "lo" ? "dallo" : "dal"} ${lower}`;
}
function itDi(name: string): string {
  const lower = name.toLowerCase();
  const art = itArtPrefix(lower);
  if (art === "l’") return `dell’${lower}`;
  return `${art === "lo" ? "dello" : "del"} ${lower}`;
}

export const DE_PACK = defineLocalePack({
  code: "de",
  categories: {
    "alkali metal": "Alkalimetall",
    "alkaline earth metal": "Erdalkalimetall",
    "transition metal": "Übergangsmetall",
    "post-transition metal": "Nachübergangsmetall",
    metalloid: "Halbmetall",
    nonmetal: "Reaktives Nichtmetall",
    halogen: "Halogen",
    "noble gas": "Edelgas",
    lanthanide: "Lanthanoid",
    actinide: "Actinoid",
  },
  phases: { solid: "Fest", liquid: "Flüssig", gas: "Gasförmig" },
  ui: {
    siteTitle: "ElementaLearn: Periodensystem und Chemie-Training",
    siteDescription: "Interaktives Periodensystem: alle 118 Elemente mit Elektronenkonfiguration, Vergleichen, Schalen- und Orbitalmodellen, Quiz und Arbeitsblättern zum Ausdrucken.",
    skipToContent: "Zum Hauptinhalt springen",
    primaryNavLabel: "Hauptnavigation",
    navAllElements: "Alle Elemente",
    navCompare: "Vergleichen",
    navPracticeQuizzes: "Übungsquiz",
    navStudyLab: "Lernlabor",
    langSwitcherLabel: "Sprache",
    footerCreditPrefix: "© 2025 Smolk Apps.",
    footerBuiltBy: "Entwickelt von",
    footerSourcesLabel: "Referenzquellen:",
    footerAnd: "und",
    footerSourceCode: "Quellcode",
    footerLicenseSuffix: "unter der MIT-Lizenz.",
    footerNavLabel: "Über ElementaLearn",
    footerAbout: "Über ElementaLearn",
    footerPrivacy: "Datenschutz",
    footerTerms: "Nutzungsbedingungen",
    breadcrumbLabel: "Navigationspfad",
    breadcrumbHome: "Startseite",
    breadcrumbElements: "Elemente",
    homeHeroTitle: "Verstehe die Elemente. Teste dein Wissen.",
    homeHeroLead: "Erkunde alle 118 chemischen Elemente, betrachte Elektronenschalen und Orbitale, vergleiche Eigenschaften und übe mit Quizfragen. Lernkarten, Notizen und Fortschritt bleiben lokal auf deinem Gerät – ohne Benutzerkonto.",
    homeExploreLabLabel: "Lernlabor erkunden",
    homeCtaQuiz: "Fünf-Fragen-Quiz starten",
    homeCtaAtom: "Atommodell erkunden",
    homeCtaCompare: "Elemente vergleichen",
    homeFeaturesLabel: "So lernst du Chemie",
    homeFeature1Title: "Atombau sichtbar machen",
    homeFeature1Desc: "Wechsle zwischen dem vereinfachten Schalenmodell und den Orbitalen der Unterschalen.",
    homeFeature2Title: "Wissen durch Üben festigen",
    homeFeature2Desc: "Lies Erklärungen zu den Antworten, wiederhole Elemente, bei denen du falsch lagst, und drucke Arbeitsblätter aus.",
    homeFeature3Title: "Eigene Lernkarten zusammenstellen",
    homeFeature3Desc: "Speichere Elemente und Notizen und exportiere deinen Fortschritt als Sicherung.",
    videoEyebrow: "Die Elemente in Bewegung",
    videoTitle: "Ein Periodensystem zum Sehen und Hören",
    videoLead: "Die Demo von Google DeepMind verbindet ein 3D-Periodensystem mit Elektronenanimationen und Lichtspektren.",
    videoCreditPrefix: "Video:",
    videoCreditLink: "Google DeepMind auf X",
    videoCreditMiddle: "",
    videoCreditSong: "Lied: „The Elements“ von Tom Lehrer.",
    videoPlayLabel: "Video abspielen",
    videoDurationMeta: "88 Sekunden · Google DeepMind",
    videoAriaLabel: "3D-Periodensystem-Video von Google DeepMind",
    videoFallbackPrefix: "Dein Browser kann dieses Video nicht wiedergeben.",
    videoWatchOnX: "Original auf X ansehen",
    videoStatusIdle: "Du kannst das 88-Sekunden-Video direkt hier abspielen.",
    videoStatusLoading: "Video wird geladen…",
    videoStatusPlaying: "Das 88-Sekunden-Video zum Periodensystem von Google DeepMind läuft.",
    videoStatusFailed: "Das eingebettete Video konnte hier nicht geladen werden. Du kannst den Originalbeitrag auf X öffnen.",
    videoRetryLabel: "Video erneut laden",
    homeLookupHeading: "Jedes Element nachschlagen",
    searchLabel: "Elemente filtern",
    searchPlaceholder: "Name, Symbol, Ordnungszahl, Kategorie…",
    searchNoMatches: "Keine Elemente für „{query}“ gefunden. Drücke Esc, um die Suche zurückzusetzen.",
    searchShownCount: "{shown} von {total} Elementen angezeigt",
    periodicTableAria: "Periodensystem der Elemente",
    cellAriaTemplate: "{name}, Symbol {symbol}, Ordnungszahl {number}. Details öffnen.",
    legendAria: "Legende der Kategorien",
    panelDefaultTitle: "Element",
    panelElementSub: "Element {number}",
    panelShareAria: "Dieses Element teilen",
    panelShareLabel: "Teilen",
    panelShowMoreAria: "Vollständige Elementseite öffnen",
    panelShowMoreLabel: "Mehr anzeigen",
    panelCloseAria: "Seitenleiste schließen",
    panelPlaceholder: "Wähle ein Element aus, um den Artikel zu laden.",
    panelLoading: "Artikel wird geladen…",
    panelUnavailable: "Artikel nicht verfügbar. Öffne stattdessen die vollständige Seite.",
    panelLoadError: "Der Artikel konnte hier nicht geladen werden. Nutze „Mehr anzeigen“, um die vollständige Seite zu öffnen.",
    shareToastShared: "Geteilt.",
    shareToastCopied: "Link in die Zwischenablage kopiert.",
    shareToastUnavailable: "Teilen nicht verfügbar – kopiere die URL aus der Adressleiste.",
    elementsMetaTitle: "Alle Elemente",
    elementsMetaDesc: "Vollständiges Verzeichnis aller 118 chemischen Elemente nach Kategorie: Alkalimetalle, Edelgase, Übergangsmetalle, Lanthanoide, Actinoide und mehr.",
    elementsHeading: "Alle 118 Elemente",
    elementsLead: "Alle Elemente nach Kategorie geordnet. Jeder Eintrag führt zu einer eigenen Referenzseite mit Eigenschaften, Elektronenkonfiguration und Quellenangaben.",
    elementsItemListName: "Alle chemischen Elemente nach Kategorie",
    compareMetaTitle: "Elemente vergleichen",
    compareMetaDescTemplate: "Vergleiche zwei oder drei Elemente: Atommasse, Kategorie, Gruppe, Periode, Elektronenkonfiguration, Dichte und Entdeckung. Vorauswahl: {names}.",
    compareHeading: "Elemente vergleichen",
    compareLead: "Stelle zwei oder drei Elemente nebeneinander und vergleiche Atommasse, Kategorie, Gruppe und Periode, Elektronenkonfiguration, Dichte sowie Entdeckungsjahr. Der höchste Zahlenwert jeder Zeile wird hervorgehoben.",
    compareFormAria: "Elemente zum Vergleichen auswählen",
    compareSlotLabel: "Element {n}",
    compareOptionalSuffix: " (optional)",
    compareNoneOption: "Keines",
    compareNoscriptTemplate: "Für eine eigene Auswahl wird JavaScript benötigt. Unten siehst du den Standardvergleich ({names}); aktiviere JavaScript, um andere Elemente zu wählen und einen Link zum Teilen zu erhalten.",
    compareHintTwoDifferent: "Wähle zwei verschiedene Elemente für den Vergleich.",
    compareHintAtLeastTwo: "Wähle mindestens zwei Elemente für den Vergleich.",
    compareBackTable: "Zurück zum Periodensystem",
    compareBrowseElements: "Alle Elemente anzeigen",
    elementGroupPeriodMeta: "{category} · {group} · {period}",
    elementGroupNumber: "Gruppe {group}",
    elementPeriodNumber: "Periode {period}",
    elementFBlockLabel: "f-Block",
    elementShareButton: "Teilen",
    elementShareAria: "{name} teilen",
    elementShareTextTemplate: "{name}: Element {number}, {category}, Atommasse {mass}.",
    elementCompareNeighbours: "Mit Nachbarelementen vergleichen",
    elementExploreShells: "Schalen & Orbitale",
    elementQuizOn: "Quiz zu {name}",
    elementBackToTable: "Zum Periodensystem",
    elementFactsCaption: "Wichtige Eigenschaften von {name}",
    elementSourcesHeading: "Quellen",
    elementOxygenSulfurLink: "Warum haben Sauerstoff und Schwefel ähnliche Eigenschaften?",
    elementOtherInGroup: "Weitere Elemente in Gruppe {group}",
    elementOtherLanthanides: "Weitere Lanthanoide",
    elementOtherActinides: "Weitere Actinoide",
    elementNavAria: "Elementnavigation",
    elementOgImageAltTemplate: "{name} ({symbol}), Element {number}: Kachel des Periodensystems mit Kerndaten",
    oxsBreadcrumb: "Sauerstoff und Schwefel",
    oxsTitle: "Warum haben Sauerstoff und Schwefel ähnliche Eigenschaften?",
    oxsShortAnswerLabel: "Kurzantwort:",
    oxsAnswer: "Sauerstoff und Schwefel zeigen ähnliche chemische Eigenschaften, weil beide in Gruppe 16 stehen und sechs Elektronen in ihrer äußersten besetzten Schale besitzen.",
    oxsIntroBeforeO: "Mit diesen Außenelektronen lassen sich typische Muster bei Bindungen und Reaktivität erklären. Da Sauerstoff und Schwefel dieselbe Besetzung der Außenschale aufweisen, stehen sie in derselben Spalte; wegen der unterschiedlichen Anzahl besetzter Schalen stehen sie in verschiedenen Perioden. Die ",
    oxsRscOxygen: "Referenzseite der Royal Society of Chemistry zu Sauerstoff",
    oxsIntroBetween: " und die ",
    oxsRscSulfur: "Referenzseite zu Schwefel",
    oxsIntroAfterS: " nennen jeweils Gruppe, Periode und Grundzustandskonfiguration.",
    oxsConfigHeading: "Wie unterscheiden sich ihre Elektronenkonfigurationen?",
    oxsConfigLead: "Ein neutrales Sauerstoffatom besitzt acht Elektronen, ein neutrales Schwefelatom sechzehn. Zähle die Elektronen in der Schale mit der höchsten Nummer, um die Außenelektronen zu bestimmen: 2s² 2p⁴ bei Sauerstoff und 3s² 3p⁴ bei Schwefel ergeben jeweils sechs.",
    oxsTableCaption: "Neutrale Atome im Grundzustand",
    oxsColProperty: "Eigenschaft",
    oxsRowShells: "Elektronen pro Schale",
    oxsTrendsPara: "Innerhalb der Gruppe 16 sinkt von oben nach unten die Pauling-Elektronegativität von {oEn} (Sauerstoff) auf {sEn} (Schwefel), und die erste Ionisierungsenergie fällt von {oIe} auf {sIe}, während der Kovalenzradius von {oRad} auf {sRad} steigt. Dies sind dieselben Referenzwerte wie auf den Elementseiten (Pauling-Elektronegativität, erste Ionisierungsenergie nach NIST, Kovalenzradius nach Cordero et al.). Die sechs Außenelektronen erklären das ähnliche Bindungsverhalten, die zusätzliche Schale die abweichenden Trendwerte.",
    oxsBracketPara: "Die Edelgassymbole in eckigen Klammern stehen für abgeschlossene innere Schalen: [He] umfasst zwei Elektronen und [Ne] zehn. Mit den sechs Valenzelektronen ergibt sich die Gesamtelektronenzahl des jeweiligen neutralen Atoms. Die Schalenangaben fassen diese Verteilung zusammen; sie zeigen weder Elektronenbahnen noch Orbitalformen.",
    oxsIdenticalHeading: "Bedeutet dieselbe Gruppe identische Eigenschaften?",
    oxsIdenticalPara: "Nein. Die Zugehörigkeit zur selben Gruppe weist auf wichtige chemische Ähnlichkeiten hin, macht zwei Elemente aber nicht austauschbar. Bei 20 °C ist Sauerstoff ein Gas, Schwefel dagegen ein Feststoff. Auch die bei der RSC genannten typischen Oxidationsstufen unterscheiden sich: −1 und −2 bei Sauerstoff gegenüber −2, +2, +4 und +6 bei Schwefel. Die gleiche Anzahl an Außenelektronen ist also nur ein Ausgangspunkt, um ihre Chemie zu verstehen.",
    oxsTryHeading: "Vergleich selbst ausprobieren",
    oxsTryCompareLink: "Vergleiche Sauerstoff und Schwefel direkt",
    oxsTryBetween1: ", öffne danach die ",
    oxsTryOxygenViews: "Schalen- und Orbitalansicht von Sauerstoff",
    oxsTryBetween2: " sowie die ",
    oxsTrySulfurViews: "entsprechenden Ansichten von Schwefel",
    oxsTryAfter: ". Prüfe, ob die Elektronenzahl jedes neutralen Atoms der Ordnungszahl entspricht, und bestimme dann in jeder Konfiguration die sechs Außenelektronen.",
    oxsShareButton: "Diese Erklärung teilen",
    oxsSourcePrefix: "Quellen: Royal Society of Chemistry, ",
    oxsSourceAnd: " und ",
    oxsSourceSuffix: ". Referenzwerte und Oxidationsstufen geprüft am 3. November 2026.",
    aboutTitle: "Über ElementaLearn",
    aboutMetaDesc: "Erfahre, was ElementaLearn bietet, aus welchen wissenschaftlichen Quellen die Daten stammen und wie du Kontakt aufnimmst.",
    aboutIntroHtml: "ElementaLearn ist ein kostenloses Chemie-Nachschlagewerk und Lernwerkzeug von <a href=\"https://www.smolkin.org\">Michael Smolkin</a> (Smolk Apps). Entdecke <a href=\"{elementsHref}\">alle 118 Elemente</a>, <a href=\"{compareHref}\">vergleiche ihre Eigenschaften</a> und nutze das <a href=\"{studyHref}\">Lernlabor</a> (auf Englisch) für vereinfachte Atommodelle, Quizrunden, Arbeitsblätter zum Ausdrucken, Lernnotizen und gespeicherte Elemente – ganz ohne Konto.",
    aboutModelsHeading: "Verwendung der Modelle und Referenzwerte",
    aboutModelsPara1Html: "Elektronenschalen- und Orbitaldiagramme sind Lehrmodelle. Sie zeigen weder maßstabsgetreue Atome noch tatsächliche Elektronenbahnen. Alle Elementseiten verweisen auf Quellen wie <a href=\"https://ciaaw.org/atomic-weights.htm\">IUPAC CIAAW</a>, <a href=\"https://www.nist.gov/pml/atomic-spectra-database\">NIST</a>, <a href=\"https://pubchem.ncbi.nlm.nih.gov/periodic-table/\">PubChem</a> und die <a href=\"https://periodic-table.rsc.org/\">Royal Society of Chemistry</a>, damit du Werte prüfen und dich weiter informieren kannst.",
    aboutModelsPara2: "Prüfe wichtige Werte stets anhand der zitierten Quellen und deiner Unterrichtsmaterialien. ElementaLearn ist weder ein Leitfaden für die Laborsicherheit noch eine offizielle Prüfungsunterlage oder ein Ersatz für Lehrkräfte. Die genannten Organisationen empfehlen oder unterstützen diese Website nicht.",
    aboutProgressHeading: "Dein Lernfortschritt",
    aboutProgressParaHtml: "Notizen, Quizverlauf und gespeicherte Elemente bleiben lokal in diesem Browser auf deinem Gerät. Auf der <a href=\"{savedHref}\">Seite „Saved“</a> im englischsprachigen Lernlabor kannst du eine JSON-Sicherung exportieren und wieder importieren. In der <a href=\"{privacyHref}\">Datenschutzerklärung</a> erfährst du mehr zum Unterschied zwischen lokalen Lerndaten und der Webanalyse.",
    aboutSourceHeading: "Quellcode und Feedback",
    aboutSourceParaHtml: "Der <a href=\"https://github.com/smolkapps/periodic-table-seo-element-pages\">Quellcode</a> ist unter der MIT-Lizenz verfügbar. Wenn du einen Fehler melden oder eine Änderung vorschlagen möchtest, schreibe an <a href=\"mailto:michael@smolkin.org\">michael@smolkin.org</a>. Nenne dabei die betreffende Seite oder das Element und bei fachlichen Korrekturen die verwendete Quelle.",
    legalGoverningBannerHtml: 'Diese Übersetzung dient der besseren Verständlichkeit. Im Falle von Abweichungen ist ausschließlich die <a href="{englishHref}">englische Originalfassung</a> maßgeblich.',
    privacyTitle: "Datenschutzerklärung",
    privacyMetaDesc: "Wie ElementaLearn Lerndaten lokal im Browser speichert, die Websitenutzung misst und mit optionalen Videos sowie externen Links umgeht.",
    privacyUpdated: "Zuletzt aktualisiert am 11. November 2026.",
    privacyLocalHeading: "Auf deinem Gerät gespeicherte Lerndaten",
    privacyLocalPara1: "ElementaLearn erfordert kein Benutzerkonto und fragt weder nach deinem Namen noch nach E-Mail-Adresse, Geburtsdatum oder Schule. Deine gespeicherten Elemente, Lernstände, Notizen und dein Quizverlauf werden lokal in diesem Browser auf deinem Gerät gespeichert und nicht in ein Cloud-Profil hochgeladen. Die Webanalyse ist von deinen Lerndaten getrennt.",
    privacyLocalPara2Html: "Nutze <a href=\"{savedHref}\">„Export JSON“ auf der Seite „Saved“</a> im englischsprachigen Lernlabor, um eine Sicherung anzulegen oder deinen Fortschritt in einen anderen Browser zu übertragen. Eine Sicherung wird nur importiert, wenn du den Import selbst startest. Du kannst einzelne gespeicherte Einträge in der App löschen oder alle lokalen Daten über die Browser-Einstellungen für diese Website entfernen. Smolk Apps kann gelöschte Browserdaten nicht wiederherstellen.",
    privacyAnalyticsHeading: "Webanalyse und Bereitstellung der Website",
    privacyAnalyticsPara1: "Die Referenzwebsite nutzt Umami zur Messung von Seitenaufrufen, Verweisquellen und Aktionen wie dem Öffnen eines Elements oder dem Starten einer Übung. Bereitgestellt wird die Website über Cloudflare, das zudem Sicherheits- und Leistungsdaten erfasst. Diese Dienste erhalten technisch erforderliche Anfragedaten wie die aufgerufene URL, deine IP-Adresse und Browserinformationen. Diese Website ist also nicht frei von Webanalyse und Anfragen an Drittanbieter.",
    privacyAnalyticsPara2Html: "Lernnotizen, gespeicherte Elemente und Quizantworten werden nicht in den Analyseereignissen der Website erfasst. Weitere Informationen findest du in den Datenschutzhinweisen von <a href=\"https://umami.is/privacy\">Umami</a> und in der <a href=\"https://www.cloudflare.com/privacypolicy/\">Datenschutzerklärung von Cloudflare</a>.",
    privacyExternalHeading: "Optionales Video und externe Links",
    privacyExternalPara: "Erst beim Abspielen des Videos auf der Startseite werden Mediendaten von X/Twitter geladen. Dieser Anbieter erhält dabei die Medienanfragen, und es gelten dessen eigene Richtlinien. Das Video ist für die Nutzung von ElementaLearn nicht erforderlich. Wenn du einem Link zu Fachquellen, zum Quellcode oder zur Website des Entwicklers folgst, gelangst du auf externe Seiten mit eigenen Datenschutzrichtlinien.",
    privacyClassroomHeading: "Einsatz im Unterricht und Kontakt",
    privacyClassroomParaHtml: "Lehrkräfte und Lernende können die öffentlichen Werkzeuge ohne Registrierung nutzen. Eine Zertifizierung nach einem Datenschutzstandard für Schulen wird hier nicht zugesichert; prüfe vor dem Einsatz im Unterricht die Vorgaben deiner Schule. Bei Fragen schreibe an <a href=\"mailto:michael@smolkin.org\">michael@smolkin.org</a>.",
    termsTitle: "Nutzungsbedingungen",
    termsMetaDesc: "Hinweise zur Nutzung im Bildungsbereich, Grenzen didaktischer Atommodelle, lokale Datensicherung und MIT-Quellcodelizenz.",
    termsUpdated: "Zuletzt aktualisiert am 11. November 2026.",
    termsEduHeading: "Nutzung zu Lernzwecken",
    termsEduPara: "ElementaLearn ist eine kostenlose Lernhilfe zum Periodensystem und ersetzt weder Lehrbücher noch Laborhandbücher, Lehrkräfte oder offizielle Prüfungsunterlagen. Prüfe Werte, die für Aufgaben, Experimente oder sicherheitsrelevante Entscheidungen wichtig sind, stets anhand einer Primärquelle.",
    termsDataHeading: "Referenzdaten und Lehrmodelle",
    termsDataPara: "Die Elementseiten fassen veröffentlichte Referenzdaten zusammen und verweisen auf ihre Quellen. Die Angaben sind Referenzwerte und keine zertifizierten Messungen; fehlende oder experimentell nicht gesicherte Größen werden unter Umständen nicht angezeigt oder als „Nicht bestimmt“ ausgewiesen. Vereinfachte Schalen- und Unterschalendiagramme zeigen weder Elektronenbahnen noch maßstabsgetreue Atome. Ein Quizergebnis spiegelt lediglich die jeweilige Übungsrunde wider und stellt weder eine Qualifikation noch eine unabhängige Leistungsbewertung dar.",
    termsBackupsHeading: "Fortschritt und Sicherungen",
    termsBackupsParaHtml: "Dein Lernfortschritt wird lokal in deinem Browser auf deinem Gerät gespeichert. Nutze <a href=\"{savedHref}\">„Export JSON“ auf der Seite „Saved“</a> im englischsprachigen Lernlabor, bevor du Browserdaten löschst oder das Gerät wechselst. Smolk Apps kann Fortschritt, der gelöscht wurde oder auf deinem Gerät verloren ging, nicht wiederherstellen.",
    termsSourceHeading: "Quellcode und Quellenangaben",
    termsSourceParaHtml: "Der <a href=\"https://github.com/smolkapps/periodic-table-seo-element-pages\">Quellcode von ElementaLearn</a> steht unter der <a href=\"https://github.com/smolkapps/periodic-table-seo-element-pages/blob/main/LICENSE\">MIT-Lizenz</a>, die seine Weiterverwendung regelt. Für verlinkte Referenzmaterialien und das genannte Drittanbieter-Video gelten die Bedingungen ihrer jeweiligen Rechteinhaber. Erwecke nicht den Eindruck, dass eine der verlinkten Organisationen oder ein anderer Rechteinhaber diese Inhalte empfiehlt.",
    termsWarrantyHeading: "Gewährleistungsausschluss",
    termsWarrantyPara: "ElementaLearn wird wie besehen bereitgestellt, ohne Gewähr für Vollständigkeit, Fehlerfreiheit oder Eignung für einen bestimmten Zweck. Die Quellcodelizenz enthält die entsprechenden Gewährleistungs- und Haftungsbedingungen.",
    termsContactHeading: "Kontakt",
    termsContactParaHtml: "Fragen oder Korrekturhinweise kannst du an <a href=\"mailto:michael@smolkin.org\">michael@smolkin.org</a> senden. Informationen zur Datenverarbeitung und Webanalyse findest du in der <a href=\"{privacyHref}\">Datenschutzerklärung</a>.",
    notFoundTitle: "Element nicht gefunden",
    notFoundMetaDesc: "Diese Seite existiert nicht. Kehre zum Periodensystem zurück.",
    notFoundHeading: "404: Außerhalb des Periodensystems",
    notFoundBody: "Dieses Element oder diese Seite gibt es nicht. Vielleicht wurde das Element noch nicht synthetisiert.",
    llmsOverview: "ElementaLearn (https://elementalearn.com/, auch bekannt als Elementa) ist ein kostenloses, quelloffenes interaktives Periodensystem und Chemie-Lernwerkzeug von Michael Smolkin (Smolk Apps). Es bietet anhand von Quellen geprüfte Referenzseiten für alle 118 IUPAC-Elemente in 23 Sprachen sowie ein offlinefähiges Lernlabor im Browser (auf Englisch) mit vereinfachten Bohr-Schalenmodellen, Orbitaldiagrammen, Trendvergleichen, adaptiven Quiz, Lernkarten, Arbeitsblättern zum Ausdrucken und lokalen JSON-Sicherungen. Ein Konto oder eine Anmeldung ist nicht erforderlich.",
    llmsCoreHeading: "Kernbereiche & interaktive Werkzeuge",
    llmsSectionTableDesc: "Alle 118 Elemente nach Name, Symbol, Ordnungszahl oder Kategorie filtern und in der Seitenleiste nachschlagen.",
    llmsSectionElementsDesc: "Vollständiges Verzeichnis aller 118 chemischen Elemente nach Kategorien.",
    llmsSectionCompareDesc: "Direkter Vergleich von zwei oder drei Elementen nach Atommasse, Kategorie, Gruppe, Periode, Aggregatzustand, Dichte, Elektronenkonfiguration und Entdeckungsjahr.",
    llmsSectionStudyDesc: "Interaktive Bohr-Schalen- und Orbitalmodelle, Trend-Quiz, Lernkarten und Arbeitsblätter zum Ausdrucken (auf Englisch).",
    llmsSectionQuizDesc: "Übungsrunde mit fünf Fragen zu Atomradius, Ionisierungsenergie und Elektronegativität, sofort und ohne Anmeldung.",
    llmsSectionOxsDesc: "Fachvergleich der Chalkogene Sauerstoff (O, Z=8) und Schwefel (S, Z=16) in Gruppe 16.",
    llmsSectionAboutDesc: "Methodik und Primärquellen (IUPAC CIAAW, NIST ASD, NCBI PubChem und Royal Society of Chemistry).",
    llmsFaqHeading: "Häufige Chemiefragen, die Elementa beantwortet",
    llmsFaqQ1: "Wie verändern sich die Eigenschaften der Elemente innerhalb einer Periode und innerhalb einer Gruppe?",
    llmsFaqA1: "Innerhalb einer Periode zieht die steigende effektive Kernladung die Valenzschale von links nach rechts stärker an (kleinerer Atomradius, meist höhere erste Ionisierungsenergie und Elektronegativität). Innerhalb einer Gruppe vergrößern von oben nach unten zusätzliche Hauptschalen den Atomradius und schirmen die Valenzelektronen vom Kern ab.",
    llmsFaqQ2: "Warum zeigen Chrom (Z=24) und Kupfer (Z=29) anomale Elektronenkonfigurationen?",
    llmsFaqA2: "Bei Chrom (`[Ar] 3d5 4s1`) und Kupfer (`[Ar] 3d10 4s1`) besetzt ein 4s-Elektron stattdessen die 3d-Unterschale, weil eine halb gefüllte (`d5`) bzw. vollständig gefüllte (`d10`) d-Unterschale durch Austauschenergie stabilisiert und damit energetisch günstiger ist.",
    llmsFaqQ3: "Welche Elemente besitzen kein CIAAW-Standardatomgewicht?",
    llmsFaqA3: "Technetium (Z=43), Promethium (Z=61) sowie alle Elemente ab Polonium (Z=84) außer Thorium (Z=90), Protactinium (Z=91) und Uran (Z=92) besitzen kein irdisches Standardatomgewicht und werden mit einer Referenz-Massenzahl geführt.",
    llmsElementsHeading: "Alle 118 Element-Referenzseiten nach Kategorie",
  },
  factLabels: {
    atomicNumber: "Ordnungszahl",
    symbol: "Symbol",
    standardAtomicWeight: "Standardatomgewicht",
    atomicMass: "Atommasse",
    category: "Kategorie",
    group: "Gruppe",
    period: "Periode",
    electronConfiguration: "Elektronenkonfiguration",
    highestOccupiedShell: "Äußerste besetzte Schale",
    phaseAtStp: "Aggregatzustand (STP)",
    densityAtStp: "Dichte (STP)",
    paulingElectronegativity: "Pauling-Elektronegativität",
    firstIonizationEnergy: "Erste Ionisierungsenergie",
    covalentRadius: "Kovalenzradius",
    discovered: "Entdeckung",
    notability: "Bedeutung",
  },
  notEstablished: "Nicht bestimmt",
  antiquity: "Antike",
  sectionHeadings: [
    "Stellung im Periodensystem",
    "Elektronenkonfiguration und Trends",
    "Entdeckung und Isotope",
  ],
  pageTitle: (name, sym) => `${name} (${sym}): Elektronenkonfiguration, Eigenschaften & Quiz`,
  metaEnPart: (v) => `Pauling-Elektronegativität ${v}`,
  metaIePart: (v) => `erste Ionisierungsenergie ${v}`,
  metaFull: ({ name, symbol, cfg, enPart, iePart }) =>
    `${[
      `${name} (${symbol}): Grundzustand ${cfg}`,
      enPart,
      iePart,
    ].filter(Boolean).join(", ")}.`,
  metaShort: (name, sym, cfg) => `${name} (${sym}): Konfiguration ${cfg}.`,
  summary: (name, hl) => `${name} ist ${hl}.`,
  placeBody: (p) => {
    const phaseMap = { solid: "Feststoff", liquid: "Flüssigkeit", gas: "Gas" } as const;
    const phaseSent = p.isPredictedPhase
      ? `In der Tabelle ist der Aggregatzustand als „${p.phaseLabel}“ angegeben. Ab Ordnungszahl 104 beruht diese Angabe auf theoretischen Vorhersagen anhand der Stellung im Periodensystem, da bislang nur einzelne Atome erzeugt werden konnten.`
      : `Unter Standardbedingungen liegt das Element als ${phaseMap[p.phase]} vor.`;
    const neigh =
      p.prev && p.next
        ? `In der Reihenfolge der Ordnungszahlen folgt ${p.name} auf ${p.prev.name} (${p.prev.symbol}) und steht vor ${p.next.name} (${p.next.symbol}).`
        : p.next
          ? `${p.name} ist das erste Element des Periodensystems, unmittelbar gefolgt von ${p.next.name} (${p.next.symbol}).`
          : p.prev
            ? `${p.name} folgt auf ${p.prev.name} (${p.prev.symbol}) und ist das schwerste bislang synthetisierte Element.`
            : "";
    return p.group !== null
      ? `${p.name} gehört zur Kategorie „${p.category}“ und steht in Gruppe ${p.group}, Periode ${p.period}. ${phaseSent} ${neigh}`
      : `${p.name} gehört zur Kategorie „${p.category}“, steht in Periode ${p.period} und zählt zum f-Block, der im 18-spaltigen Periodensystem keine Gruppennummer trägt. ${phaseSent} ${neigh}`;
  },
  structureBody: (p) => {
    const pCnt = p.number === 1 ? "1 Proton" : `${p.number} Protonen`;
    const eCnt = p.number === 1 ? "1 Elektron" : `${p.number} Elektronen`;
    const outCnt = p.outerElectrons === 1 ? "1 Elektron" : `${p.outerElectrons} Elektronen`;
    const allMissing =
      p.electronegativity === null &&
      p.ionizationEnergy === null &&
      p.covalentRadius === null;
    const trendSent = allMissing
      ? `Für ${p.name} liegen derzeit keine experimentell gesicherten Werte für Pauling-Elektronegativität, erste Ionisierungsenergie oder Kovalenzradius vor.`
      : `Referenzwerte: ${[
          p.electronegativity !== null ? `Pauling-Elektronegativität ${p.electronegativity}` : "keine gesicherte Pauling-Elektronegativität",
          p.ionizationEnergy !== null ? `erste Ionisierungsenergie ${p.ionizationEnergy}` : "keine gemessene erste Ionisierungsenergie",
          p.covalentRadius !== null ? `Kovalenzradius ${p.covalentRadius}` : "kein gesicherter Kovalenzradius",
        ].join("; ")}.`;
    return [
      `Ein neutrales ${p.name}atom besitzt ${pCnt} und ${eCnt}. Seine Elektronenkonfiguration im Grundzustand lautet ${p.electronConfig}; die äußerste besetzte Schale enthält ${outCnt}.`,
      p.aufbauNote,
      trendSent,
    ].filter(Boolean).join(" ");
  },
  discoveryBody: (p) => {
    const disc = !p.discoveredBy || p.discoveredBy === "Ancient" || p.discoveredYear === null
      ? `${p.name} ist bereits seit der Antike bekannt.`
      : `${p.name} wurde ${p.discoveredYear} ${deFormatDiscoverers(p.discoveredBy)} entdeckt.`;
    let iso: string;
    if (p.number === 83) iso = `Obwohl ${p.name} kein stabiles Isotop besitzt, kommt primordiales ²⁰⁹Bi (Halbwertszeit ca. 2,01 × 10¹⁹ Jahre) natürlich in der Erdkruste vor; die IUPAC CIAAW führt ein Standardatomgewicht von ${p.mass}.`;
    else if (p.number === 90) iso = `Obwohl ${p.name} keine stabilen Isotope hat, tritt primordiales ²³²Th natürlich in der Erdkruste auf; die IUPAC CIAAW gibt ein Standardatomgewicht von ${p.mass} an.`;
    else if (p.number === 91) iso = `Obwohl ${p.name} keine stabilen Isotope besitzt, kommt ²³¹Pa als Glied der ²³⁵U-Zerfallsreihe natürlich in der Erdkruste vor; die IUPAC CIAAW führt ein Standardatomgewicht von ${p.mass}.`;
    else if (p.number === 92) iso = `Obwohl ${p.name} keine stabilen Isotope besitzt, kommen ²³⁸U, ²³⁵U und radiogenes ²³⁴U natürlich in der Erdkruste vor; die IUPAC CIAAW gibt ein Standardatomgewicht von ${p.mass} an.`;
    else if (p.synthetic && p.number >= 95) iso = `Es ist ein künstliches Element ohne stabile Isotope. Die CIAAW weist kein Standardatomgewicht aus; ${p.mass} bezeichnet die Referenz-Massenzahl.`;
    else if (p.synthetic) iso = `Alle Isotope von ${p.name} sind radioaktiv. Die CIAAW gibt kein Standardatomgewicht an; ${p.mass} dient als Referenz-Massenzahl.`;
    else if (p.mononuclidic) iso = `Das Standardatomgewicht von ${p.mass} beruht auf dem einzigen natürlich vorkommenden stabilen Isotop ${p.symbol}-${p.massNumber}.`;
    else iso = `Das Standardatomgewicht von ${p.mass} spiegelt das natürliche irdische Isotopengemisch wider.`;
    return `${disc} ${iso}`;
  },
  syntheticWeightNote: (mass) => `${mass} (Referenz-Massenzahl, kein CIAAW-Standardwert)`,
  predictedPhaseLabel: (label) => `${label} (vorhergesagt)`,
  countElectrons: (n) => (n === 1 ? "1 Elektron" : `${n} Elektronen`),
  discoveredFactValue: (year, by) => (by ? `${year} (${by})` : String(year)),
  citationTitles: {
    pubchem: (name) => `${name}: atomare und physikalische Eigenschaften`,
    rsc: (name, sym) => `${name} (${sym}): Eintrag im Periodensystem der Royal Society of Chemistry`,
    nist: "Grundzustände und Ionisierungsenergien neutraler Atome",
    ciaaw: "Standardatomgewichte der chemischen Elemente",
  },
  sourceNote: "Die Trenddaten umfassen Pauling-Elektronegativitäten, erste Ionisierungsenergien nach NIST, Kovalenzradien nach Cordero et al. sowie STP-Dichten aus CRC/PubChem. Die Standardatomgewichte richten sich nach der IUPAC CIAAW; fehlende Messwerte sind in der Tabelle als „Nicht bestimmt“ gekennzeichnet.",
});

export const ES_PACK = defineLocalePack({
  code: "es",
  categories: {
    "alkali metal": "Metal alcalino",
    "alkaline earth metal": "Metal alcalinotérreo",
    "transition metal": "Metal de transición",
    "post-transition metal": "Metal del bloque p",
    metalloid: "Metaloide",
    nonmetal: "No metal reactivo",
    halogen: "Halógeno",
    "noble gas": "Gas noble",
    lanthanide: "Lantánido",
    actinide: "Actínido",
  },
  phases: { solid: "Sólido", liquid: "Líquido", gas: "Gas" },
  ui: {
    siteTitle: "ElementaLearn: tabla periódica y práctica de química",
    siteDescription: "Explora una tabla periódica interactiva con los 118 elementos químicos, comparaciones, capas y orbitales electrónicos, cuestionarios y hojas de ejercicios.",
    skipToContent: "Saltar al contenido",
    primaryNavLabel: "Navegación principal",
    navAllElements: "Todos los elementos",
    navCompare: "Comparar",
    navPracticeQuizzes: "Cuestionarios",
    navStudyLab: "Laboratorio de estudio",
    langSwitcherLabel: "Idioma",
    footerCreditPrefix: "© 2025 Smolk Apps.",
    footerBuiltBy: "Creado por",
    footerSourcesLabel: "Fuentes de referencia:",
    footerAnd: "y",
    footerSourceCode: "Código fuente",
    footerLicenseSuffix: "bajo la licencia MIT.",
    footerNavLabel: "Acerca de ElementaLearn",
    footerAbout: "Acerca de",
    footerPrivacy: "Privacidad",
    footerTerms: "Condiciones",
    breadcrumbLabel: "Ruta de navegación",
    breadcrumbHome: "Inicio",
    breadcrumbElements: "Elementos",
    homeHeroTitle: "Comprende los elementos. Pon a prueba lo aprendido.",
    homeHeroLead: "Explora los 118 elementos químicos, visualiza sus capas electrónicas y orbitales, compara sus propiedades y practica con cuestionarios. Tu mazo de estudio, tus notas y tu progreso se guardan en tu dispositivo, sin necesidad de cuenta.",
    homeExploreLabLabel: "Explorar el laboratorio de estudio",
    homeCtaQuiz: "Iniciar cuestionario de cinco preguntas",
    homeCtaAtom: "Explorar un átomo",
    homeCtaCompare: "Comparar elementos",
    homeFeaturesLabel: "Formas de aprender química",
    homeFeature1Title: "Visualiza la estructura atómica",
    homeFeature1Desc: "Alterna entre capas electrónicas simplificadas y orbitales de subcapa.",
    homeFeature2Title: "Aprende practicando",
    homeFeature2Desc: "Consulta explicaciones, repasa tus fallos e imprime hojas de ejercicios.",
    homeFeature3Title: "Crea tu mazo de estudio",
    homeFeature3Desc: "Guarda elementos y apuntes, y exporta una copia de seguridad en JSON.",
    videoEyebrow: "Los elementos en movimiento",
    videoTitle: "Una tabla periódica para ver y escuchar",
    videoLead: "La demostración de Google DeepMind combina una tabla periódica 3D con animaciones electrónicas y espectros de luz.",
    videoCreditPrefix: "Vídeo:",
    videoCreditLink: "Google DeepMind en X",
    videoCreditMiddle: "",
    videoCreditSong: "Canción: «The Elements» de Tom Lehrer.",
    videoPlayLabel: "Reproducir vídeo",
    videoDurationMeta: "88 segundos · Google DeepMind",
    videoAriaLabel: "Vídeo de la tabla periódica 3D de Google DeepMind",
    videoFallbackPrefix: "Tu navegador no puede reproducir este vídeo.",
    videoWatchOnX: "Ver el original en X",
    videoStatusIdle: "Reproduce aquí el vídeo de 88 segundos.",
    videoStatusLoading: "Cargando vídeo…",
    videoStatusPlaying: "Reproduciendo el vídeo de 88 segundos de Google DeepMind.",
    videoStatusFailed: "No se ha podido cargar el vídeo aquí. Puedes ver la publicación original en X.",
    videoRetryLabel: "Volver a cargar el vídeo",
    homeLookupHeading: "Consulta cualquier elemento",
    searchLabel: "Filtrar elementos",
    searchPlaceholder: "Filtrar por nombre, símbolo, número o categoría…",
    searchNoMatches: "Ningún elemento coincide con «{query}». Pulsa Esc para borrar.",
    searchShownCount: "Mostrando {shown} de {total} elementos",
    periodicTableAria: "Tabla periódica de los elementos",
    cellAriaTemplate: "{name}, símbolo {symbol}, número atómico {number}. Abrir detalles.",
    legendAria: "Leyenda de categorías",
    panelDefaultTitle: "Elemento",
    panelElementSub: "Elemento {number}",
    panelShareAria: "Compartir este elemento",
    panelShareLabel: "Compartir",
    panelShowMoreAria: "Abrir página completa del elemento",
    panelShowMoreLabel: "Ver ficha",
    panelCloseAria: "Cerrar panel",
    panelPlaceholder: "Selecciona un elemento para cargar su artículo.",
    panelLoading: "Cargando artículo…",
    panelUnavailable: "Artículo no disponible. Abre la página completa.",
    panelLoadError: "No se ha podido cargar el artículo aquí. Usa «Ver ficha» para abrir la página completa.",
    shareToastShared: "Compartido.",
    shareToastCopied: "Enlace copiado al portapapeles.",
    shareToastUnavailable: "Compartir no está disponible: copia la URL desde la barra de direcciones.",
    elementsMetaTitle: "Todos los elementos",
    elementsMetaDesc: "Índice completo de los 118 elementos químicos por categoría: metales alcalinos, gases nobles, metales de transición, lantánidos y actínidos, entre otros.",
    elementsHeading: "Los 118 elementos químicos",
    elementsLead: "Todos los elementos agrupados por categoría química, con enlace directo a su ficha completa de propiedades, configuración electrónica y fuentes.",
    elementsItemListName: "Todos los elementos químicos por categoría",
    compareMetaTitle: "Comparar elementos",
    compareMetaDescTemplate: "Compara elementos en paralelo: masa atómica, categoría, grupo, período, configuración electrónica, densidad y descubrimiento. Selección inicial: {names}.",
    compareHeading: "Comparar elementos",
    compareLead: "Compara dos o tres elementos en paralelo para ver en una misma tabla su masa atómica, categoría, grupo, período, configuración electrónica, densidad y año de descubrimiento. En cada fila numérica se resalta el valor más alto.",
    compareFormAria: "Elegir elementos para comparar",
    compareSlotLabel: "Elemento {n}",
    compareOptionalSuffix: " (opcional)",
    compareNoneOption: "Ninguno",
    compareNoscriptTemplate: "Para elegir otros elementos es necesario JavaScript. Abajo se muestra la selección predeterminada ({names}); activa JavaScript para comparar cualquiera de los 118 elementos y obtener un enlace para compartir.",
    compareHintTwoDifferent: "Elige dos elementos distintos para comparar.",
    compareHintAtLeastTwo: "Elige al menos dos elementos para comparar.",
    compareBackTable: "Volver a la tabla",
    compareBrowseElements: "Ver todos los elementos",
    elementGroupPeriodMeta: "{category} · {group} · {period}",
    elementGroupNumber: "Grupo {group}",
    elementPeriodNumber: "Período {period}",
    elementFBlockLabel: "Bloque f",
    elementShareButton: "Compartir",
    elementShareAria: "Compartir {name}",
    elementShareTextTemplate: "{name}: elemento {number}, {category}, masa atómica {mass}.",
    elementCompareNeighbours: "Comparar con elementos vecinos",
    elementExploreShells: "Explorar capas y orbitales",
    elementQuizOn: "Cuestionario: {name}",
    elementBackToTable: "Volver a la tabla",
    elementFactsCaption: "Propiedades principales: {name}",
    elementSourcesHeading: "Fuentes",
    elementOxygenSulfurLink: "¿Por qué el oxígeno y el azufre tienen propiedades similares?",
    elementOtherInGroup: "Otros elementos del grupo {group}",
    elementOtherLanthanides: "Otros lantánidos",
    elementOtherActinides: "Otros actínidos",
    elementNavAria: "Navegación entre elementos",
    elementOgImageAltTemplate: "{name} ({symbol}), elemento {number}: ficha de la tabla periódica con datos clave",
    oxsBreadcrumb: "Oxígeno y azufre",
    oxsTitle: "¿Por qué el oxígeno y el azufre tienen propiedades similares?",
    oxsShortAnswerLabel: "Respuesta breve.",
    oxsAnswer: "El oxígeno y el azufre presentan propiedades químicas similares porque ambos pertenecen al grupo 16 y tienen seis electrones en su capa ocupada más externa.",
    oxsIntroBeforeO: "Esos electrones externos explican los patrones de enlace y reactividad. Al compartir seis electrones de valencia se sitúan en la misma columna, pero ocupan distinto número de capas y por ello están en períodos diferentes. La ",
    oxsRscOxygen: "ficha del oxígeno de la Royal Society of Chemistry",
    oxsIntroBetween: " y la ",
    oxsRscSulfur: "ficha del azufre",
    oxsIntroAfterS: " recogen su grupo, período y configuración en estado fundamental.",
    oxsConfigHeading: "¿Cómo son sus configuraciones electrónicas?",
    oxsConfigLead: "Un átomo neutro de oxígeno tiene ocho electrones y uno de azufre, dieciséis. Al contar los de la capa ocupada más externa, tanto 2s² 2p⁴ en el oxígeno como 3s² 3p⁴ en el azufre suman seis electrones.",
    oxsTableCaption: "Átomos neutros en estado fundamental",
    oxsColProperty: "Propiedad",
    oxsRowShells: "Electrones por capa",
    oxsTrendsPara: "Al descender por el grupo 16, la electronegatividad de Pauling baja de {oEn} en el oxígeno a {sEn} en el azufre, la primera energía de ionización disminuye de {oIe} a {sIe} y el radio covalente aumenta de {oRad} a {sRad}. Son los mismos valores de referencia empleados en las fichas de los elementos (electronegatividad de Pauling, primera energía de ionización del NIST y radio covalente de Cordero et al.). Tener seis electrones externos explica el patrón de enlace parecido, mientras que el distinto número de capas explica por qué los valores de tendencia no coinciden.",
    oxsBracketPara: "Los símbolos entre corchetes representan capas internas completas: [He] equivale a dos electrones y [Ne], a diez. Al sumar los seis electrones externos se obtiene el total de cada átomo neutro. El reparto por capas resume esa distribución, pero no representa trayectorias de electrones ni la forma de los orbitales.",
    oxsIdenticalHeading: "¿Pertenecer al mismo grupo implica propiedades idénticas?",
    oxsIdenticalPara: "No. Pertenecer al mismo grupo permite anticipar afinidades químicas útiles, pero no hace que dos elementos sean intercambiables. A 20 °C el oxígeno es un gas y el azufre, un sólido. Además, la RSC recoge estados de oxidación habituales de −1 y −2 para el oxígeno frente a −2, +2, +4 y +6 para el azufre.",
    oxsTryHeading: "Prueba la comparación",
    oxsTryCompareLink: "Compara el oxígeno y el azufre en paralelo",
    oxsTryBetween1: ", y luego abre las ",
    oxsTryOxygenViews: "vistas de capas y orbitales del oxígeno",
    oxsTryBetween2: " y las ",
    oxsTrySulfurViews: "vistas del azufre",
    oxsTryAfter: " para comprobar que los electrones de cada átomo neutro suman su número atómico e identificar los seis electrones externos en cada configuración.",
    oxsShareButton: "Compartir esta explicación",
    oxsSourcePrefix: "Fuentes: Royal Society of Chemistry, ",
    oxsSourceAnd: " y ",
    oxsSourceSuffix: ". Fichas de datos y tablas de estados de oxidación comprobadas el 3 de noviembre de 2026.",
    aboutTitle: "Acerca de ElementaLearn",
    aboutMetaDesc: "Conoce qué ofrece ElementaLearn, de dónde proceden sus referencias científicas y cómo contactar con su autor.",
    aboutIntroHtml: "ElementaLearn es una obra de referencia y herramienta gratuita para estudiar química creada por <a href=\"https://www.smolkin.org\">Michael Smolkin</a> en Smolk Apps. Explora <a href=\"{elementsHref}\">los 118 elementos</a>, <a href=\"{compareHref}\">compara sus propiedades</a> y utiliza el <a href=\"{studyHref}\">laboratorio de estudio</a> con diagramas atómicos simplificados, cuestionarios, hojas de ejercicios imprimibles, notas y un mazo de elementos guardados. No requiere cuenta.",
    aboutModelsHeading: "Uso de modelos y valores de referencia",
    aboutModelsPara1Html: "Los diagramas de capas electrónicas y orbitales son modelos didácticos: no representan átomos a escala real ni trayectorias seguidas por los electrones. Cada ficha enlaza con fuentes primarias para que puedas comprobar o ampliar cualquier dato, entre ellas <a href=\"https://ciaaw.org/atomic-weights.htm\">IUPAC CIAAW</a>, <a href=\"https://www.nist.gov/pml/atomic-spectra-database\">NIST</a>, <a href=\"https://pubchem.ncbi.nlm.nih.gov/periodic-table/\">PubChem</a> y la <a href=\"https://periodic-table.rsc.org/\">Royal Society of Chemistry</a>.",
    aboutModelsPara2: "Contrasta siempre los datos importantes con las fuentes citadas y el material de tu curso. ElementaLearn no es una guía de seguridad de laboratorio, ni un recurso oficial de examen ni un sustituto del profesorado. Las entidades de referencia mencionadas no avalan este sitio web.",
    aboutProgressHeading: "Tu progreso de estudio",
    aboutProgressParaHtml: "Las notas, el historial de cuestionarios y los elementos guardados permanecen en este navegador, en tu dispositivo. En la <a href=\"{savedHref}\">página Guardados</a> puedes exportar una copia de seguridad en JSON y volver a importarla. Consulta la <a href=\"{privacyHref}\">política de privacidad</a> para conocer la diferencia entre los datos locales de estudio y la analítica de uso del sitio.",
    aboutSourceHeading: "Código fuente y comentarios",
    aboutSourceParaHtml: "El <a href=\"https://github.com/smolkapps/periodic-table-seo-element-pages\">código fuente</a> está disponible bajo la licencia MIT. Para informar de un error o sugerir un cambio, escribe a <a href=\"mailto:michael@smolkin.org\">michael@smolkin.org</a> e indica la página o el elemento afectado (y, si se trata de una corrección científica, la fuente de referencia).",
    legalGoverningBannerHtml: "Esta traducción se ofrece únicamente a título informativo. En caso de discrepancia, prevalece la <a href=\"{englishHref}\">versión original en inglés</a>.",
    privacyTitle: "Política de privacidad",
    privacyMetaDesc: "Cómo ElementaLearn guarda tus datos de estudio en el navegador, mide el uso del sitio y gestiona el vídeo opcional y los enlaces externos.",
    privacyUpdated: "Última actualización: 11 de noviembre de 2026.",
    privacyLocalHeading: "Datos de estudio guardados en tu dispositivo",
    privacyLocalPara1: "ElementaLearn no solicita cuenta de estudiante, nombre, correo electrónico, fecha de nacimiento ni centro educativo. Tus elementos guardados, marcas de dominio, notas e historial de cuestionarios se almacenan localmente en este navegador, en tu dispositivo, y no se suben a ningún perfil en la nube. La analítica web es independiente de tu registro de estudio.",
    privacyLocalPara2Html: "Utiliza <a href=\"{savedHref}\">Exportar JSON en la página Guardados</a> para conservar una copia de seguridad o trasladar tu progreso a otro navegador. La importación de una copia es siempre una acción voluntaria. Puedes eliminar elementos guardados uno a uno en la aplicación o borrar los datos de este sitio en los ajustes del navegador para eliminar el progreso local. Smolk Apps no puede recuperar los datos borrados del navegador.",
    privacyAnalyticsHeading: "Analítica web y distribución",
    privacyAnalyticsPara1: "El sitio de referencia utiliza Umami para medir visitas a páginas, procedencias y acciones como abrir un elemento o iniciar una práctica. Además, se distribuye a través de Cloudflare, que también proporciona seguridad y medición de rendimiento. Estos servicios reciben la información técnica necesaria para las solicitudes web, como la URL solicitada, la dirección IP y datos del navegador. Por tanto, este sitio no debe considerarse una web sin analítica ni peticiones a terceros.",
    privacyAnalyticsPara2Html: "Las notas de estudio, los mazos guardados y las respuestas de los cuestionarios no se incluyen en los eventos de uso configurados en el sitio. Para más información sobre estos servicios, consulta la <a href=\"https://umami.is/privacy\">información de privacidad de Umami</a> y la <a href=\"https://www.cloudflare.com/privacypolicy/\">política de privacidad de Cloudflare</a>.",
    privacyExternalHeading: "Vídeo opcional y enlaces externos",
    privacyExternalPara: "Al reproducir el vídeo acreditado de la portada se carga contenido multimedia desde X/Twitter, proveedor que recibe dichas solicitudes y aplica sus propias políticas. El vídeo no es necesario para utilizar ElementaLearn. Al seguir un enlace a una fuente científica, al código fuente o a la web del autor accederás a otro sitio con su propia política de privacidad.",
    privacyClassroomHeading: "Uso en el aula y consultas",
    privacyClassroomParaHtml: "Docentes y estudiantes pueden utilizar las herramientas públicas sin crear cuentas. Esta página no declara certificación conforme a ninguna normativa específica de privacidad escolar; comprueba los requisitos de tu centro educativo antes de usarla en el aula. Para cualquier consulta, escribe a <a href=\"mailto:michael@smolkin.org\">michael@smolkin.org</a>.",
    termsTitle: "Condiciones de uso",
    termsMetaDesc: "Orientación sobre el uso educativo, limitaciones de los modelos químicos, copias de seguridad locales y licencia MIT del código fuente.",
    termsUpdated: "Última actualización: 11 de noviembre de 2026.",
    termsEduHeading: "Uso educativo",
    termsEduPara: "ElementaLearn es un apoyo gratuito para estudiar la tabla periódica. No sustituye a los libros de texto, manuales de laboratorio, profesorado ni materiales oficiales de examen. Contrasta con una fuente primaria cualquier dato relevante para un trabajo, un experimento o una decisión de seguridad.",
    termsDataHeading: "Datos de referencia y modelos didácticos",
    termsDataPara: "Las fichas de los elementos recopilan información de referencia publicada y enlazan con sus fuentes. Los valores son datos de referencia, no mediciones certificadas, y las propiedades ausentes o no establecidas experimentalmente pueden no estar disponibles. Los diagramas simplificados de capas y subcapas no representan trayectorias de electrones ni átomos a escala real. La puntuación de un cuestionario refleja únicamente esa ronda de práctica y no constituye una titulación ni una evaluación independiente del dominio de la asignatura.",
    termsBackupsHeading: "Progreso y copias de seguridad",
    termsBackupsParaHtml: "Tu progreso de estudio se guarda localmente en este navegador, en tu dispositivo. Usa <a href=\"{savedHref}\">Exportar JSON en la página Guardados</a> antes de borrar los datos del navegador o cambiar de dispositivo. Smolk Apps no puede recuperar el progreso borrado o perdido de tu dispositivo.",
    termsSourceHeading: "Código fuente y atribución",
    termsSourceParaHtml: "El <a href=\"https://github.com/smolkapps/periodic-table-seo-element-pages\">código fuente de ElementaLearn</a> está disponible bajo la <a href=\"https://github.com/smolkapps/periodic-table-seo-element-pages/blob/main/LICENSE\">licencia MIT</a>, que rige la reutilización del código. Los materiales de referencia enlazados y el vídeo acreditado de terceros conservan las condiciones de sus respectivos titulares. No des a entender que existe aval por parte de una organización de referencia o de otro titular de derechos.",
    termsWarrantyHeading: "Sin garantía",
    termsWarrantyPara: "ElementaLearn se ofrece «tal cual», sin garantía de que su contenido sea completo, esté libre de errores o resulte adecuado para un fin particular. La licencia del código fuente incluye las condiciones de garantía y responsabilidad correspondientes.",
    termsContactHeading: "Contacto",
    termsContactParaHtml: "Puedes enviar dudas o correcciones a <a href=\"mailto:michael@smolkin.org\">michael@smolkin.org</a>. Consulta la <a href=\"{privacyHref}\">política de privacidad</a> para obtener información sobre datos y analítica.",
    notFoundTitle: "Elemento no encontrado",
    notFoundMetaDesc: "Esa página no existe. Vuelve a la tabla periódica.",
    notFoundHeading: "404: Fuera de la tabla",
    notFoundBody: "Ese elemento o página no existe; quizá todavía no se haya sintetizado.",
    llmsOverview: "ElementaLearn (https://elementalearn.com/, también llamado Elementa) es una tabla periódica interactiva gratuita y de código abierto creada por Michael Smolkin en Smolk Apps, con fichas verificadas para los 118 elementos de la IUPAC y un laboratorio de estudio en el navegador sin necesidad de cuenta.",
    llmsCoreHeading: "Secciones principales y herramientas interactivas",
    llmsSectionTableDesc: "Filtra los 118 elementos por nombre, símbolo, número atómico o familia química.",
    llmsSectionElementsDesc: "Directorio completo de los 118 elementos agrupados por categoría.",
    llmsSectionCompareDesc: "Comparación en paralelo de configuración electrónica, electronegatividad, radio covalente, energía de ionización y densidad.",
    llmsSectionStudyDesc: "Visualizador interactivo de capas de Bohr y orbitales, cuestionarios de tendencias, tarjetas de estudio y hojas de ejercicios imprimibles.",
    llmsSectionQuizDesc: "Ronda rápida de 5 preguntas sobre tendencias periódicas sin registro.",
    llmsSectionOxsDesc: "Guía comparativa del oxígeno (O, Z=8) y el azufre (S, Z=16) en el grupo 16.",
    llmsSectionAboutDesc: "Metodología y fuentes científicas primarias (IUPAC CIAAW, NIST, PubChem y RSC).",
    llmsFaqHeading: "Preguntas frecuentes de química respondidas en Elementa",
    llmsFaqQ1: "¿Cómo varían las tendencias periódicas a lo largo de un período y al bajar en un grupo?",
    llmsFaqA1: "De izquierda a derecha en un período, la mayor carga nuclear efectiva contrae la capa de valencia (disminuye el radio atómico y suelen aumentar la energía de ionización y la electronegatividad). Al descender en un grupo, las nuevas capas electrónicas aumentan el radio.",
    llmsFaqQ2: "¿Por qué el cromo (Z=24) y el cobre (Z=29) presentan configuraciones electrónicas anómalas?",
    llmsFaqA2: "El cromo (`[Ar] 3d5 4s1`) y el cobre (`[Ar] 3d10 4s1`) promueven un electrón 4s al subnivel 3d para lograr la estabilización de una subcapa semillena (`d5`) o llena (`d10`).",
    llmsFaqQ3: "¿Qué elementos carecen de peso atómico estándar de la CIAAW?",
    llmsFaqA3: "El tecnecio (Z=43), el prometio (Z=61) y todos los elementos desde el polonio (Z=84) en adelante, salvo el torio (Z=90), el protactinio (Z=91) y el uranio (Z=92), carecen de peso atómico estándar terrestre y se indican mediante un número másico de referencia.",
    llmsElementsHeading: "Las 118 fichas de elementos por categoría",
  },
  factLabels: {
    atomicNumber: "Número atómico",
    symbol: "Símbolo",
    standardAtomicWeight: "Peso atómico estándar",
    atomicMass: "Masa atómica",
    category: "Categoría",
    group: "Grupo",
    period: "Período",
    electronConfiguration: "Configuración electrónica",
    highestOccupiedShell: "Capa ocupada más externa",
    phaseAtStp: "Fase en condiciones estándar",
    densityAtStp: "Densidad en condiciones estándar",
    paulingElectronegativity: "Electronegatividad de Pauling",
    firstIonizationEnergy: "Primera energía de ionización",
    covalentRadius: "Radio covalente",
    discovered: "Descubrimiento",
    notability: "Relevancia",
  },
  notEstablished: "Sin establecer",
  antiquity: "Antigüedad",
  sectionHeadings: [
    "Posición en la tabla periódica",
    "Configuración electrónica y tendencias",
    "Descubrimiento e isótopos",
  ],
  pageTitle: (name, sym) => `${name} (${sym}): configuración electrónica, propiedades y cuestionario`,
  metaEnPart: (v) => `electronegatividad ${v}`,
  metaIePart: (v) => `primera energía de ionización ${v}`,
  metaFull: ({ name, symbol, cfg, enPart, iePart }) =>
    `${[`${name} (${symbol}): configuración ${cfg}`, enPart, iePart].filter(Boolean).join(", ")}.`,
  metaShort: (name, sym, cfg) => `${name} (${sym}): configuración ${cfg}.`,
  summary: (name, hl) => `${esEl(name)} es ${hl}.`,
  placeBody: (p) => {
    const phaseMap = { solid: "un sólido", liquid: "un líquido", gas: "un gas" } as const;
    const phaseSent = p.isPredictedPhase
      ? `La tabla indica su fase como ${p.phaseLabel.toLowerCase()}. A partir del número atómico 104, dicha fase es una predicción basada en su posición en la tabla periódica, ya que solo se sintetizan unos pocos átomos.`
      : `En condiciones estándar de presión y temperatura es ${phaseMap[p.phase]}.`;
    const neigh =
      p.prev && p.next
        ? `Según su número atómico, sigue ${esAl(p.prev.name)} (${p.prev.symbol}) y precede ${esAl(p.next.name)} (${p.next.symbol}).`
        : p.next
          ? `Es el primer elemento de la tabla, seguido inmediatamente ${esPorEl(p.next.name)} (${p.next.symbol}).`
          : p.prev
            ? `Sigue ${esAl(p.prev.name)} (${p.prev.symbol}) y es el elemento más pesado producido hasta ahora.`
            : "";
    return p.group !== null
      ? `${esEl(p.name)} es un ${p.categoryLower} situado en el grupo ${p.group}, período ${p.period}. ${phaseSent} ${neigh}`
      : `${esEl(p.name)} es un ${p.categoryLower} del período ${p.period}. Pertenece al bloque f, que no tiene número de grupo en la tabla de 18 columnas. ${phaseSent} ${neigh}`;
  },
  structureBody: (p) => {
    const pCnt = p.number === 1 ? "1 protón" : `${p.number} protones`;
    const eCnt = p.number === 1 ? "1 electrón" : `${p.number} electrones`;
    const outCnt = p.outerElectrons === 1 ? "1 electrón" : `${p.outerElectrons} electrones`;
    const trends = [
      p.electronegativity !== null ? `electronegatividad de Pauling de ${p.electronegativity}` : "sin electronegatividad de Pauling establecida",
      p.ionizationEnergy !== null ? `primera energía de ionización de ${p.ionizationEnergy}` : "sin primera energía de ionización medida",
      p.covalentRadius !== null ? `radio covalente de ${p.covalentRadius}` : "sin radio covalente establecido",
    ].join("; ");
    return [
      `Un átomo neutro de ${p.name.toLowerCase()} contiene ${pCnt} y ${eCnt}. Su configuración electrónica en estado fundamental es ${p.electronConfig} y la capa ocupada más externa alberga ${outCnt}.`,
      p.aufbauNote,
      `Propiedades periódicas de referencia: ${trends}.`,
    ].filter(Boolean).join(" ");
  },
  discoveryBody: (p) => {
    const disc = !p.discoveredBy || p.discoveredBy === "Ancient" || p.discoveredYear === null
      ? `${esEl(p.name)} se conoce desde la Antigüedad.`
      : `${esEl(p.name)} fue ${isEsFem(p.name) ? "descubierta" : "descubierto"} en ${p.discoveredYear} por ${esFormatDiscoverers(p.discoveredBy)}.`;
    let iso: string;
    if (p.number === 83) iso = `Aunque no tiene isótopos estables, el ²⁰⁹Bi primordial se encuentra de forma natural en la corteza terrestre y la IUPAC CIAAW le asigna un peso atómico estándar de ${p.mass}.`;
    else if (p.number === 90) iso = `Aunque carece de isótopos estables, el ²³²Th primordial se encuentra de forma natural en la corteza terrestre y la IUPAC CIAAW le asigna un peso atómico estándar de ${p.mass}.`;
    else if (p.number === 91) iso = `Aunque no posee isótopos estables, el ²³¹Pa natural aparece en las cadenas de desintegración del ²³⁵U y la IUPAC CIAAW le asigna un peso atómico estándar de ${p.mass}.`;
    else if (p.number === 92) iso = `Aunque carece de isótopos estables, el ²³⁸U y el ²³⁵U primordiales, junto con el ²³⁴U radiogénico, se encuentran de forma natural en la corteza terrestre y la IUPAC CIAAW le asigna un peso atómico estándar de ${p.mass}.`;
    else if (p.synthetic && p.number >= 95) iso = `Es un elemento sintético sin isótopos estables; la CIAAW no le asigna peso atómico estándar y ${p.mass} es un número másico de referencia.`;
    else if (p.synthetic) iso = `Todos los isótopos ${esDel(p.name)} son radiactivos; la CIAAW no le asigna peso atómico estándar y ${p.mass} indica un número másico de referencia.`;
    else if (p.mononuclidic) iso = `Su peso atómico estándar de ${p.mass} procede de su único isótopo estable natural, ${p.symbol}-${p.massNumber}.`;
    else iso = `Su peso atómico estándar de ${p.mass} refleja la mezcla isotópica natural terrestre.`;
    return `${disc} ${iso}`;
  },
  syntheticWeightNote: (mass) => `${mass} (número másico de referencia, sin peso CIAAW)`,
  predictedPhaseLabel: (label) => `${label} (predicho)`,
  countElectrons: (n) => (n === 1 ? "1 electrón" : `${n} electrones`),
  discoveredFactValue: (year, by) => (by ? `${year} (${by})` : String(year)),
  citationTitles: {
    pubchem: (name) => `${name}: propiedades atómicas y físicas`,
    rsc: (name, sym) => `${name} (${sym}): ficha visual de la tabla periódica`,
    nist: "Niveles fundamentales y energías de ionización de átomos neutros",
    ciaaw: "Pesos atómicos estándar de los elementos",
  },
  sourceNote: "Los valores de tendencia corresponden a la electronegatividad de Pauling, la primera energía de ionización del NIST, el radio covalente de Cordero et al. y las densidades de referencia de CRC/PubChem. Los pesos atómicos estándar proceden de la IUPAC CIAAW. Cuando falta un dato en este conjunto, la tabla indica «Sin establecer».",
});

export const FR_PACK = defineLocalePack({
  code: "fr",
  categories: {
    "alkali metal": "Métal alcalin",
    "alkaline earth metal": "Métal alcalino-terreux",
    "transition metal": "Métal de transition",
    "post-transition metal": "Métal pauvre",
    metalloid: "Métalloïde",
    nonmetal: "Non-métal réactif",
    halogen: "Halogène",
    "noble gas": "Gaz noble",
    lanthanide: "Lanthanide",
    actinide: "Actinide",
  },
  phases: { solid: "Solide", liquid: "Liquide", gas: "Gaz" },
  ui: {
    siteTitle: "ElementaLearn : tableau périodique et exercices de chimie",
    siteDescription: "Explorez un tableau périodique interactif des 118 éléments chimiques : couches et orbitales, comparaisons, quiz et fiches d’exercices imprimables.",
    skipToContent: "Aller au contenu principal",
    primaryNavLabel: "Navigation principale",
    navAllElements: "Tous les éléments",
    navCompare: "Comparer",
    navPracticeQuizzes: "Quiz d’entraînement",
    navStudyLab: "Labo d’étude",
    langSwitcherLabel: "Langue",
    footerCreditPrefix: "© 2025 Smolk Apps.",
    footerBuiltBy: "Conçu par",
    footerSourcesLabel: "Sources de référence :",
    footerAnd: "et",
    footerSourceCode: "Code source",
    footerLicenseSuffix: "sous licence MIT.",
    footerNavLabel: "À propos d’ElementaLearn",
    footerAbout: "À propos",
    footerPrivacy: "Confidentialité",
    footerTerms: "Conditions",
    breadcrumbLabel: "Fil d’Ariane",
    breadcrumbHome: "Accueil",
    breadcrumbElements: "Éléments",
    homeHeroTitle: "Comprenez les éléments, puis testez vos connaissances.",
    homeHeroLead: "Explorez les 118 éléments chimiques, visualisez leurs couches et orbitales électroniques, comparez leurs propriétés et entraînez-vous. Votre liste de révision, vos notes et vos résultats de quiz restent enregistrés sur votre appareil. Aucun compte n’est requis.",
    homeExploreLabLabel: "Explorer le labo d’étude",
    homeCtaQuiz: "Lancer un quiz de cinq questions",
    homeCtaAtom: "Explorer un atome",
    homeCtaCompare: "Comparer des éléments",
    homeFeaturesLabel: "Méthodes pour apprendre la chimie",
    homeFeature1Title: "Visualiser la structure atomique",
    homeFeature1Desc: "Passez des couches électroniques simplifiées aux orbitales de chaque sous-couche.",
    homeFeature2Title: "Apprendre par la pratique",
    homeFeature2Desc: "Lisez l’explication de chaque réponse, revenez sur vos erreurs et imprimez des fiches d’exercices.",
    homeFeature3Title: "Créer votre liste de révision",
    homeFeature3Desc: "Enregistrez vos éléments et vos notes, puis exportez une sauvegarde JSON de votre progression.",
    videoEyebrow: "Les éléments en mouvement",
    videoTitle: "Un tableau périodique à voir et à écouter",
    videoLead: "La démonstration de Google DeepMind associe un tableau périodique 3D à des animations d’électrons et à des spectres lumineux.",
    videoCreditPrefix: "Vidéo :",
    videoCreditLink: "Google DeepMind sur X",
    videoCreditMiddle: "",
    videoCreditSong: "Chanson : « The Elements » de Tom Lehrer.",
    videoPlayLabel: "Lire la vidéo",
    videoDurationMeta: "88 secondes · Google DeepMind",
    videoAriaLabel: "Vidéo du tableau périodique en 3D de Google DeepMind",
    videoFallbackPrefix: "Votre navigateur ne peut pas lire cette vidéo.",
    videoWatchOnX: "Voir l’original sur X",
    videoStatusIdle: "Regardez ici la vidéo de 88 secondes.",
    videoStatusLoading: "Chargement de la vidéo…",
    videoStatusPlaying: "Lecture de la vidéo de 88 secondes de Google DeepMind.",
    videoStatusFailed: "La vidéo intégrée n’a pas pu être chargée. Vous pouvez consulter la publication originale sur X.",
    videoRetryLabel: "Réessayer le chargement",
    homeLookupHeading: "Rechercher un élément",
    searchLabel: "Filtrer les éléments",
    searchPlaceholder: "Filtrer par nom, symbole, numéro ou catégorie…",
    searchNoMatches: "Aucun élément ne correspond à « {query} ». Appuyez sur Échap pour effacer la recherche.",
    searchShownCount: "Éléments affichés : {shown} sur {total}",
    periodicTableAria: "Tableau périodique des éléments",
    cellAriaTemplate: "{name}, symbole {symbol}, numéro atomique {number}. Ouvrir la fiche.",
    legendAria: "Légende des catégories",
    panelDefaultTitle: "Élément",
    panelElementSub: "Élément {number}",
    panelShareAria: "Partager cet élément",
    panelShareLabel: "Partager",
    panelShowMoreAria: "Voir la fiche complète de l’élément",
    panelShowMoreLabel: "Voir la fiche",
    panelCloseAria: "Fermer le panneau",
    panelPlaceholder: "Sélectionnez un élément pour afficher son aperçu.",
    panelLoading: "Chargement de l’aperçu…",
    panelUnavailable: "Aperçu indisponible. Ouvrez la fiche complète.",
    panelLoadError: "Impossible de charger l’aperçu ici. Utilisez « Voir la fiche » pour ouvrir la page complète.",
    shareToastShared: "Partagé.",
    shareToastCopied: "Lien copié dans le presse-papiers.",
    shareToastUnavailable: "Partage indisponible : copiez l’URL depuis la barre d’adresse.",
    elementsMetaTitle: "Tous les éléments",
    elementsMetaDesc: "Répertoire complet des 118 éléments chimiques classés par catégorie : métaux alcalins, gaz nobles, métaux de transition, lanthanides, actinides, etc.",
    elementsHeading: "Les 118 éléments chimiques",
    elementsLead: "Tous les éléments, classés par catégorie. Chaque nom mène à une fiche dédiée : propriétés, configuration électronique et données de référence.",
    elementsItemListName: "Tous les éléments chimiques par catégorie",
    compareMetaTitle: "Comparer des éléments",
    compareMetaDescTemplate: "Comparez les éléments chimiques côte à côte : masse atomique, catégorie, groupe, période, configuration électronique, masse volumique et découverte. Par défaut : {names}.",
    compareHeading: "Comparer des éléments",
    compareLead: "Placez deux ou trois éléments côte à côte pour comparer leur masse atomique, leur catégorie, leur groupe, leur période, leur configuration électronique, leur masse volumique et leur découverte. La valeur la plus élevée de chaque ligne numérique est mise en évidence.",
    compareFormAria: "Choisir les éléments à comparer",
    compareSlotLabel: "Élément {n}",
    compareOptionalSuffix: " (facultatif)",
    compareNoneOption: "Aucun",
    compareNoscriptTemplate: "La sélection personnalisée nécessite JavaScript. Le tableau ci-dessous affiche la sélection par défaut ({names}) ; activez JavaScript pour choisir n’importe lequel des 118 éléments et obtenir un lien partageable.",
    compareHintTwoDifferent: "Choisissez deux éléments différents à comparer.",
    compareHintAtLeastTwo: "Choisissez au moins deux éléments à comparer.",
    compareBackTable: "Retour au tableau",
    compareBrowseElements: "Parcourir tous les éléments",
    elementGroupPeriodMeta: "{category} · {group} · {period}",
    elementGroupNumber: "Groupe {group}",
    elementPeriodNumber: "Période {period}",
    elementFBlockLabel: "Bloc f",
    elementShareButton: "Partager",
    elementShareAria: "Partager la fiche : {name}",
    elementShareTextTemplate: "{name} : élément {number}, {category}, masse atomique {mass}.",
    elementCompareNeighbours: "Comparer aux éléments voisins",
    elementExploreShells: "Voir les couches et orbitales",
    elementQuizOn: "Quiz : {name}",
    elementBackToTable: "Retour au tableau",
    elementFactsCaption: "Propriétés clés : {name}",
    elementSourcesHeading: "Sources",
    elementOxygenSulfurLink: "Pourquoi l’oxygène et le soufre ont-ils des propriétés similaires ?",
    elementOtherInGroup: "Autres éléments du groupe {group}",
    elementOtherLanthanides: "Autres lanthanides",
    elementOtherActinides: "Autres actinides",
    elementNavAria: "Navigation entre les éléments",
    elementOgImageAltTemplate: "{name} ({symbol}), élément {number} : case du tableau périodique et données clés",
    oxsBreadcrumb: "Oxygène et soufre",
    oxsTitle: "Pourquoi l’oxygène et le soufre ont-ils des propriétés similaires ?",
    oxsShortAnswerLabel: "Réponse courte.",
    oxsAnswer: "L’oxygène et le soufre présentent des propriétés chimiques similaires, car ils appartiennent tous deux au groupe 16 et possèdent six électrons sur leur couche externe occupée.",
    oxsIntroBeforeO: "Ces électrons périphériques contribuent à expliquer leurs analogies de liaison et de réactivité. Comme l’oxygène et le soufre partagent la même structure électronique externe, ils se trouvent dans la même colonne du tableau périodique, mais sur des lignes différentes, car ils n’ont pas le même nombre de couches occupées. La ",
    oxsRscOxygen: "fiche de l’oxygène de la Royal Society of Chemistry",
    oxsIntroBetween: " et la ",
    oxsRscSulfur: "fiche du soufre",
    oxsIntroAfterS: " précisent leur groupe, leur période et leur configuration à l’état fondamental.",
    oxsConfigHeading: "Que montre la comparaison de leurs configurations électroniques ?",
    oxsConfigLead: "Un atome neutre d’oxygène compte huit électrons, contre seize pour le soufre. Pour trouver les électrons externes, comptez ceux de la couche dont le numéro est le plus élevé : 2s² 2p⁴ pour l’oxygène et 3s² 3p⁴ pour le soufre, soit six électrons dans les deux cas.",
    oxsTableCaption: "Atomes neutres à l’état fondamental",
    oxsColProperty: "Propriété",
    oxsRowShells: "Électrons par couche",
    oxsTrendsPara: "Quand on descend dans le groupe 16, l’électronégativité de Pauling passe de {oEn} pour l’oxygène à {sEn} pour le soufre ; la première énergie d’ionisation baisse, de {oIe} à {sIe}, tandis que le rayon covalent augmente, de {oRad} à {sRad}. Il s’agit des mêmes valeurs de référence que sur les fiches d’éléments (électronégativité de Pauling, première énergie d’ionisation du NIST et rayon covalent de Cordero et al.). Comme ils ont tous deux six électrons externes, l’oxygène et le soufre forment des liaisons de façon analogue ; c’est leur nombre différent de couches qui explique l’écart entre ces valeurs.",
    oxsBracketPara: "Les symboles entre crochets désignent les couches internes saturées : [He] représente deux électrons et [Ne] dix. L’ajout des six électrons restants donne le nombre total d’électrons de chaque atome neutre. Cette répartition par couches résume la structure électronique ; elle ne représente ni des trajectoires d’électrons ni la forme des orbitales.",
    oxsIdenticalHeading: "Deux éléments d’un même groupe ont-ils des propriétés identiques ?",
    oxsIdenticalPara: "Non. L’appartenance à un même groupe permet de prévoir des analogies chimiques, mais ne rend pas deux éléments interchangeables. À 20 °C, l’oxygène est gazeux tandis que le soufre est solide. La RSC relève aussi des degrés d’oxydation courants différents : −1 et −2 pour l’oxygène, contre −2, +2, +4 et +6 pour le soufre. Le nombre d’électrons externes qu’ils ont en commun n’est qu’un point de départ pour comprendre leur chimie.",
    oxsTryHeading: "À vous de comparer",
    oxsTryCompareLink: "Comparez l’oxygène et le soufre côte à côte",
    oxsTryBetween1: ", puis ouvrez les ",
    oxsTryOxygenViews: "schémas de couches et d’orbitales de l’oxygène",
    oxsTryBetween2: " et les ",
    oxsTrySulfurViews: "mêmes schémas pour le soufre",
    oxsTryAfter: ". Vérifiez que le nombre total d’électrons de chaque atome neutre correspond à son numéro atomique, puis repérez les six électrons externes dans chaque configuration.",
    oxsShareButton: "Partager cette explication",
    oxsSourcePrefix: "Sources : Royal Society of Chemistry, ",
    oxsSourceAnd: " et ",
    oxsSourceSuffix: ". Données vérifiées le 3 novembre 2026.",
    aboutTitle: "À propos d’ElementaLearn",
    aboutMetaDesc: "Découvrez les outils d’ElementaLearn, l’origine de ses données de référence et le moyen de contacter son auteur.",
    aboutIntroHtml: "ElementaLearn est un outil gratuit de référence et d’apprentissage de la chimie créé par <a href=\"https://www.smolkin.org\">Michael Smolkin</a> chez Smolk Apps. Explorez <a href=\"{elementsHref}\">les 118 éléments</a>, <a href=\"{compareHref}\">comparez leurs propriétés</a> et utilisez le <a href=\"{studyHref}\">labo d’étude</a> (interface en anglais) pour accéder aux schémas atomiques simplifiés, aux quiz, aux fiches d’exercices imprimables, à vos notes et à vos éléments enregistrés. Aucun compte n’est requis.",
    aboutModelsHeading: "Utilisation des modèles et des valeurs de référence",
    aboutModelsPara1Html: "Les schémas de couches électroniques et d’orbitales sont des modèles pédagogiques : ils ne représentent ni des atomes à l’échelle ni les trajectoires suivies par les électrons. Les fiches d’éléments renvoient vers des sources de référence qui permettent de vérifier ou d’approfondir chaque valeur, notamment la <a href=\"https://ciaaw.org/atomic-weights.htm\">CIAAW de l’IUPAC</a>, le <a href=\"https://www.nist.gov/pml/atomic-spectra-database\">NIST</a>, <a href=\"https://pubchem.ncbi.nlm.nih.gov/periodic-table/\">PubChem</a> et la <a href=\"https://periodic-table.rsc.org/\">Royal Society of Chemistry</a>.",
    aboutModelsPara2: "Vérifiez toujours les valeurs importantes dans les références citées et dans vos supports de cours. ElementaLearn n’est ni un guide de sécurité en laboratoire ni une ressource officielle d’examen, et ne remplace pas un enseignant. La mention d’organismes de référence n’implique aucune approbation de ce site de leur part.",
    aboutProgressHeading: "Votre progression",
    aboutProgressParaHtml: "Vos notes, votre historique de quiz et vos éléments enregistrés restent stockés localement dans ce navigateur, sur votre appareil. La <a href=\"{savedHref}\">page « Saved »</a> (éléments enregistrés) permet d’exporter une sauvegarde JSON et de la réimporter. Consultez la <a href=\"{privacyHref}\">politique de confidentialité</a> pour comprendre la différence entre les données d’étude locales et la mesure d’audience du site.",
    aboutSourceHeading: "Code source et suggestions",
    aboutSourceParaHtml: "Le <a href=\"https://github.com/smolkapps/periodic-table-seo-element-pages\">code source</a> est publié sous licence MIT. Pour signaler une erreur ou proposer une amélioration, écrivez à <a href=\"mailto:michael@smolkin.org\">michael@smolkin.org</a> en indiquant la page ou l’élément concerné ainsi que, pour toute correction factuelle, la référence utilisée.",
    legalGoverningBannerHtml: 'Cette traduction est fournie à titre informatif. En cas de divergence, la <a href="{englishHref}">version anglaise originale</a> fait foi.',
    privacyTitle: "Politique de confidentialité",
    privacyMetaDesc: "Comment ElementaLearn conserve vos données d’étude dans votre navigateur, mesure l’audience du site et gère la vidéo facultative et les liens externes.",
    privacyUpdated: "Dernière mise à jour : 11 novembre 2026.",
    privacyLocalHeading: "Données d’étude stockées sur votre appareil",
    privacyLocalPara1: "ElementaLearn ne demande ni compte élève, ni nom, ni adresse e-mail, ni date de naissance, ni établissement scolaire. Vos éléments enregistrés, vos indicateurs de maîtrise, vos notes et votre historique de quiz restent stockés dans ce navigateur, sur votre appareil. L’application d’étude n’envoie pas cette progression vers un profil en ligne. La mesure d’audience du site est distincte de vos données d’étude.",
    privacyLocalPara2Html: "Utilisez <a href=\"{savedHref}\">« Export JSON » sur la page « Saved »</a> (éléments enregistrés) pour conserver une copie de sauvegarde ou transférer votre progression vers un autre navigateur. L’importation d’une sauvegarde n’a lieu qu’à votre initiative. Vous pouvez supprimer des éléments enregistrés un par un dans l’application, ou effacer les données de ce site dans les paramètres de votre navigateur pour supprimer la progression locale. Smolk Apps ne peut pas récupérer les données effacées de votre navigateur.",
    privacyAnalyticsHeading: "Mesure d’audience et diffusion",
    privacyAnalyticsPara1: "Les pages de référence du site utilisent Umami pour mesurer les visites, les sites référents et certaines actions, comme l’ouverture d’un élément ou le lancement d’un exercice. Le site est diffusé via Cloudflare, qui assure également la sécurité et la mesure des performances. Ces services reçoivent les informations techniques nécessaires aux requêtes web, notamment l’URL demandée, l’adresse IP et les informations du navigateur. Ce site ne doit donc pas être considéré comme exempt de mesure d’audience ou de requêtes vers des tiers.",
    privacyAnalyticsPara2Html: "Vos notes d’étude, vos éléments enregistrés et vos réponses aux quiz ne sont pas inclus dans les événements de mesure d’audience configurés sur le site. Pour en savoir plus sur ces services, consultez les informations de confidentialité d’<a href=\"https://umami.is/privacy\">Umami</a> et la politique de confidentialité de <a href=\"https://www.cloudflare.com/privacypolicy/\">Cloudflare</a>.",
    privacyExternalHeading: "Vidéo facultative et liens externes",
    privacyExternalPara: "La lecture de la vidéo présentée sur la page d’accueil charge le média depuis X/Twitter, qui reçoit les requêtes correspondantes et applique ses propres politiques. Cette vidéo n’est pas nécessaire pour utiliser ElementaLearn. Les liens vers les références scientifiques, le code source ou le site de l’auteur vous dirigent vers des sites tiers disposant de leur propre politique de confidentialité.",
    privacyClassroomHeading: "Usage scolaire et questions",
    privacyClassroomParaHtml: "Enseignants et élèves peuvent utiliser les outils publics sans créer de compte. Cette page ne revendique aucune certification au titre d’une norme de confidentialité scolaire ; vérifiez les exigences de votre établissement avant toute utilisation en classe. Pour toute question, écrivez à <a href=\"mailto:michael@smolkin.org\">michael@smolkin.org</a>.",
    termsTitle: "Conditions d’utilisation",
    termsMetaDesc: "Cadre pédagogique, limites des modèles atomiques, sauvegardes locales et licence MIT du code source.",
    termsUpdated: "Dernière mise à jour : 11 novembre 2026.",
    termsEduHeading: "Usage pédagogique",
    termsEduPara: "ElementaLearn est un support gratuit d’apprentissage du tableau périodique. Il ne remplace ni un manuel, ni un guide de travaux pratiques, ni un enseignant, ni des documents officiels d’examen. Vérifiez auprès d’une source primaire toute valeur déterminante pour un devoir, une expérience ou une décision de sécurité.",
    termsDataHeading: "Données de référence et modèles pédagogiques",
    termsDataPara: "Les fiches d’éléments rassemblent des données de référence publiées et renvoient vers leurs sources. Ces valeurs constituent des données de référence et non des mesures certifiées ; certaines propriétés, absentes des sources ou non établies expérimentalement, peuvent être indisponibles. Les schémas simplifiés de couches et de sous-couches ne représentent ni les trajectoires des électrons ni des atomes à l’échelle. Le score d’un quiz ne reflète que la série d’entraînement concernée ; il ne constitue ni une qualification ni une évaluation indépendante de la maîtrise d’un cours.",
    termsBackupsHeading: "Progression et sauvegardes",
    termsBackupsParaHtml: "Votre progression d’étude est stockée dans votre navigateur, sur votre appareil. Utilisez <a href=\"{savedHref}\">« Export JSON » sur la page « Saved »</a> (éléments enregistrés) avant d’effacer les données de navigation ou de changer d’appareil. Smolk Apps ne peut pas récupérer une progression effacée ou perdue sur votre appareil.",
    termsSourceHeading: "Code source et attribution",
    termsSourceParaHtml: "Le <a href=\"https://github.com/smolkapps/periodic-table-seo-element-pages\">code source d’ElementaLearn</a> est distribué sous <a href=\"https://github.com/smolkapps/periodic-table-seo-element-pages/blob/main/LICENSE\">licence MIT</a>, qui régit la réutilisation du code. Les ressources de référence accessibles par lien ainsi que la vidéo tierce créditée restent soumises aux conditions de leurs titulaires respectifs. Ne laissez pas entendre qu’un organisme de référence ou un autre titulaire de droits vous apporte son soutien ou son approbation.",
    termsWarrantyHeading: "Absence de garantie",
    termsWarrantyPara: "ElementaLearn est fourni « en l’état », sans garantie d’exhaustivité, d’absence d’erreur ou d’adéquation à un usage particulier. La licence du code source précise les clauses applicables en matière de garantie et de responsabilité.",
    termsContactHeading: "Contact",
    termsContactParaHtml: "Pour toute question ou correction, écrivez à <a href=\"mailto:michael@smolkin.org\">michael@smolkin.org</a>. Consultez également la <a href=\"{privacyHref}\">politique de confidentialité</a> pour en savoir plus sur les données et la mesure d’audience.",
    notFoundTitle: "Élément introuvable",
    notFoundMetaDesc: "Cette page n’existe pas. Retournez au tableau périodique.",
    notFoundHeading: "404 : hors du tableau",
    notFoundBody: "Cet élément ou cette page n’existe pas. Peut-être n’a-t-il pas encore été synthétisé.",
    llmsOverview: "ElementaLearn (https://elementalearn.com/, aussi appelé Elementa) est un tableau périodique interactif libre et gratuit, créé par Michael Smolkin chez Smolk Apps et accompagné d’un labo d’étude utilisable hors ligne dans le navigateur. Il propose des fiches statiques, vérifiées à partir de sources, pour les 118 éléments reconnus par l’IUPAC, en 23 langues, ainsi que des modèles de couches de Bohr et d’orbitales, des comparaisons de tendances périodiques, des quiz adaptatifs, des cartes mémoire, des fiches d’exercices imprimables et des sauvegardes locales en JSON. Aucun compte n’est requis.",
    llmsCoreHeading: "Sections principales et outils interactifs",
    llmsSectionTableDesc: "Filtrer les 118 éléments par nom, symbole, numéro atomique ou catégorie.",
    llmsSectionElementsDesc: "Index complet des 118 éléments classés par catégorie.",
    llmsSectionCompareDesc: "Comparaison côte à côte de la configuration électronique, de l’électronégativité, du rayon covalent, de l’énergie d’ionisation et de la masse volumique.",
    llmsSectionStudyDesc: "Visualiseur de couches de Bohr et d’orbitales, quiz sur les tendances périodiques, cartes mémoire et fiches d’exercices imprimables.",
    llmsSectionQuizDesc: "Série de 5 questions sur les tendances périodiques, accessible immédiatement et sans compte.",
    llmsSectionOxsDesc: "Étude comparée de l’oxygène (O, Z=8) et du soufre (S, Z=16) dans le groupe 16.",
    llmsSectionAboutDesc: "Méthodologie et sources primaires (IUPAC CIAAW, NIST, PubChem et RSC).",
    llmsFaqHeading: "Questions fréquentes de chimie traitées par Elementa",
    llmsFaqQ1: "Comment les tendances périodiques évoluent-elles le long d’une période et de haut en bas d’un groupe ?",
    llmsFaqA1: "De gauche à droite le long d’une période, l’augmentation de la charge nucléaire effective contracte la couche de valence (rayon atomique plus petit, première énergie d’ionisation et électronégativité généralement plus élevées). Quand on descend dans un groupe, l’ajout de couches électroniques augmente le rayon atomique et renforce l’effet d’écran subi par les électrons de valence.",
    llmsFaqQ2: "Pourquoi le chrome (Z=24) et le cuivre (Z=29) ont-ils des configurations électroniques atypiques ?",
    llmsFaqA2: "Le chrome (`[Ar] 3d5 4s1`) et le cuivre (`[Ar] 3d10 4s1`) transfèrent un électron 4s vers la sous-couche 3d afin de bénéficier de la stabilisation énergétique d’une sous-couche à demi remplie (`d5`) ou saturée (`d10`).",
    llmsFaqQ3: "Quels éléments n’ont pas de masse atomique standard attribuée par la CIAAW ?",
    llmsFaqA3: "Le technétium (Z=43), le prométhium (Z=61) et tous les éléments à partir du polonium (Z=84), hormis le thorium (Z=90), le protactinium (Z=91) et l’uranium (Z=92), n’ont pas de masse atomique standard ; on indique à la place le nombre de masse d’un radio-isotope caractéristique.",
    llmsElementsHeading: "Les 118 fiches de référence par catégorie",
  },
  factLabels: {
    atomicNumber: "Numéro atomique",
    symbol: "Symbole",
    standardAtomicWeight: "Masse atomique standard",
    atomicMass: "Masse atomique",
    category: "Catégorie",
    group: "Groupe",
    period: "Période",
    electronConfiguration: "Configuration électronique",
    highestOccupiedShell: "Couche externe occupée",
    phaseAtStp: "État physique (CNTP)",
    densityAtStp: "Masse volumique (CNTP)",
    paulingElectronegativity: "Électronégativité de Pauling",
    firstIonizationEnergy: "Première énergie d’ionisation",
    covalentRadius: "Rayon covalent",
    discovered: "Découverte",
    notability: "Particularité",
  },
  notEstablished: "Valeur non établie",
  antiquity: "Antiquité",
  sectionHeadings: [
    "Place dans le tableau périodique",
    "Configuration électronique et tendances",
    "Découverte et isotopes",
  ],
  pageTitle: (name, sym) => `${name} (${sym})\u00a0: configuration électronique, propriétés et quiz`,
  metaEnPart: (v) => `électronégativité ${v}`,
  metaIePart: (v) => `première énergie d’ionisation ${v}`,
  metaFull: ({ name, symbol, cfg, enPart, iePart }) =>
    `${[`${name} (${symbol})\u00a0: configuration ${cfg}`, enPart, iePart].filter(Boolean).join(", ")}.`,
  metaShort: (name, sym, cfg) => `${name} (${sym})\u00a0: configuration ${cfg}.`,
  summary: (name, hl) => `${frLe(name, true)} est ${hl}.`,
  placeBody: (p) => {
    const phaseMap = { solid: "un solide", liquid: "un liquide", gas: "un gaz" } as const;
    const phaseAdj = { solid: "solide", liquid: "liquide", gas: "gazeux" } as const;
    const phaseSent = p.isPredictedPhase
      ? `Le tableau indique un état ${phaseAdj[p.phase]}. Il s’agit d’une prédiction fondée sur la position dans le tableau périodique\u00a0: à partir du numéro atomique 104, seuls quelques atomes sont produits à la fois.`
      : `Dans les conditions normales de température et de pression, c’est ${phaseMap[p.phase]}.`;
    const neigh =
      p.prev && p.next
        ? `Il suit ${frLe(p.prev.name)} (${p.prev.symbol}) et précède ${frLe(p.next.name)} (${p.next.symbol}) par ordre de numéro atomique croissant.`
        : p.next
          ? `C’est le premier élément du tableau, immédiatement suivi par ${frLe(p.next.name)} (${p.next.symbol}).`
          : p.prev
            ? `Il suit ${frLe(p.prev.name)} (${p.prev.symbol}) et demeure l’élément le plus lourd synthétisé à ce jour.`
            : "";
    return p.group !== null
      ? `${frLe(p.name, true)} est un ${p.categoryLower} du groupe ${p.group} et de la période ${p.period}. ${phaseSent} ${neigh}`
      : `${frLe(p.name, true)} est un ${p.categoryLower} de la période ${p.period}. Il appartient au bloc f, dépourvu de numéro de groupe dans le tableau à 18 colonnes. ${phaseSent} ${neigh}`;
  },
  structureBody: (p) => {
    const pCnt = p.number === 1 ? "1 proton" : `${p.number} protons`;
    const eCnt = p.number === 1 ? "1 électron" : `${p.number} électrons`;
    const outCnt = p.outerElectrons === 1 ? "1 électron" : `${p.outerElectrons} électrons`;
    const trends = [
      p.electronegativity !== null ? `électronégativité de Pauling ${p.electronegativity}` : "électronégativité de Pauling non établie",
      p.ionizationEnergy !== null ? `première énergie d’ionisation ${p.ionizationEnergy}` : "première énergie d’ionisation non mesurée",
      p.covalentRadius !== null ? `rayon covalent ${p.covalentRadius}` : "rayon covalent non établi",
    ].join("\u00a0; ");
    return [
      `Un atome neutre ${frDe(p.name)} possède ${pCnt} et ${eCnt}. Sa configuration électronique à l’état fondamental est ${p.electronConfig} et sa couche externe occupée compte ${outCnt}.`,
      p.aufbauNote,
      `Valeurs de référence\u00a0: ${trends}.`,
    ].filter(Boolean).join(" ");
  },
  discoveryBody: (p) => {
    const disc = !p.discoveredBy || p.discoveredBy === "Ancient" || p.discoveredYear === null
      ? `${frLe(p.name, true)} est connu depuis l’Antiquité.`
      : `${frLe(p.name, true)} a été découvert en ${p.discoveredYear} par ${frFormatDiscoverers(p.discoveredBy)}.`;
    let iso: string;
    if (p.number === 83) iso = `Bien qu’il ne possède aucun isotope stable, le ²⁰⁹Bi primordial est présent dans la croûte terrestre et la CIAAW (IUPAC) lui attribue une masse atomique standard de ${p.mass}.`;
    else if (p.number === 90) iso = `Bien qu’il ne possède aucun isotope stable, le ²³²Th primordial est présent dans la croûte terrestre et la CIAAW (IUPAC) lui attribue une masse atomique standard de ${p.mass}.`;
    else if (p.number === 91) iso = `Bien qu’il ne possède aucun isotope stable, le ²³¹Pa naturel issu de la chaîne de désintégration de l’²³⁵U permet à la CIAAW (IUPAC) d’établir une masse atomique standard de ${p.mass}.`;
    else if (p.number === 92) iso = `Bien qu’il ne possède aucun isotope stable, les isotopes primordiaux ²³⁸U et ²³⁵U, ainsi que le ²³⁴U radiogénique, sont présents dans la croûte terrestre et la CIAAW (IUPAC) lui attribue une masse atomique standard de ${p.mass}.`;
    else if (p.synthetic && p.number >= 95) iso = `C’est un élément synthétique sans isotope stable. La CIAAW ne lui attribue pas de masse atomique standard\u00a0; ${p.mass} est un nombre de masse de référence.`;
    else if (p.synthetic) iso = `Tous les isotopes ${frDu(p.name)} sont radioactifs. La CIAAW ne lui attribue pas de masse atomique standard\u00a0; ${p.mass} est un nombre de masse de référence.`;
    else if (p.mononuclidic) iso = `Sa masse atomique standard de ${p.mass} est celle de son unique isotope naturel stable, ${supDigits(p.massNumber)}${p.symbol}.`;
    else iso = `Sa masse atomique standard de ${p.mass} reflète l’abondance isotopique naturelle sur Terre.`;
    return `${disc} ${iso}`;
  },
  syntheticWeightNote: (mass) => `${mass} (nombre de masse de référence, sans valeur CIAAW)`,
  predictedPhaseLabel: (label) => `${label} (prédit)`,
  countElectrons: (n) => (n === 1 ? "1 électron" : `${n} électrons`),
  discoveredFactValue: (year, by) => (by ? `${year} (${frFormatFactDiscoverers(by)})` : String(year)),
  citationTitles: {
    pubchem: (name) => `${name} – propriétés atomiques et physiques`,
    rsc: (name, sym) => `${name} (${sym}) – fiche Visual Elements`,
    nist: "Niveaux fondamentaux et énergies d’ionisation des atomes neutres",
    ciaaw: "Masses atomiques standard des éléments",
  },
  sourceNote: "Les données de tendances périodiques regroupent les électronégativités de Pauling, les premières énergies d’ionisation du NIST, les rayons covalents de Cordero et al. et les masses volumiques de référence (CRC/PubChem). Les masses atomiques standard sont celles de la CIAAW (IUPAC). Lorsqu’une valeur fait défaut dans ces références, le tableau indique « Valeur non établie ».",
});

export const IT_PACK = defineLocalePack({
  code: "it",
  categories: {
    "alkali metal": "Metallo alcalino",
    "alkaline earth metal": "Metallo alcalino-terroso",
    "transition metal": "Metallo di transizione",
    "post-transition metal": "Metallo del blocco p",
    metalloid: "Metalloide",
    nonmetal: "Non metallo reattivo",
    halogen: "Alogeno",
    "noble gas": "Gas nobile",
    lanthanide: "Lantanoide",
    actinide: "Attinoide",
  },
  phases: { solid: "Solido", liquid: "Liquido", gas: "Gas" },
  ui: {
    siteTitle: "ElementaLearn: tavola periodica ed esercizi di chimica",
    siteDescription: "Esplora una tavola periodica interattiva con tutti i 118 elementi chimici, configurazioni elettroniche, confronti, gusci e orbitali, quiz e schede stampabili.",
    skipToContent: "Vai al contenuto principale",
    primaryNavLabel: "Navigazione principale",
    navAllElements: "Tutti gli elementi",
    navCompare: "Confronta",
    navPracticeQuizzes: "Quiz ed esercizi",
    navStudyLab: "Laboratorio di studio",
    langSwitcherLabel: "Lingua",
    footerCreditPrefix: "© 2025 Smolk Apps.",
    footerBuiltBy: "Realizzato da",
    footerSourcesLabel: "Fonti di riferimento:",
    footerAnd: "e",
    footerSourceCode: "Codice sorgente",
    footerLicenseSuffix: "con licenza MIT.",
    footerNavLabel: "Informazioni su ElementaLearn",
    footerAbout: "Informazioni",
    footerPrivacy: "Privacy",
    footerTerms: "Termini",
    breadcrumbLabel: "Percorso di navigazione",
    breadcrumbHome: "Home",
    breadcrumbElements: "Elementi",
    homeHeroTitle: "Comprendi gli elementi. Mettiti alla prova.",
    homeHeroLead: "Esplora tutti i 118 elementi chimici, osserva gusci elettronici e orbitali, confronta le proprietà ed esercitati con i quiz. Elementi salvati, appunti e progressi restano sul tuo dispositivo, senza bisogno di account.",
    homeExploreLabLabel: "Esplora il laboratorio di studio",
    homeCtaQuiz: "Inizia un quiz da 5 domande",
    homeCtaAtom: "Esplora un atomo",
    homeCtaCompare: "Confronta elementi",
    homeFeaturesLabel: "Modi per studiare chimica",
    homeFeature1Title: "Osserva la struttura atomica",
    homeFeature1Desc: "Passa dai gusci elettronici semplificati agli orbitali dei sottolivelli.",
    homeFeature2Title: "Impara con la pratica",
    homeFeature2Desc: "Leggi le spiegazioni delle risposte, ripassa gli errori e stampa schede di esercizi.",
    homeFeature3Title: "Crea la tua raccolta di studio",
    homeFeature3Desc: "Salva elementi e appunti ed esporta un backup in JSON dei progressi.",
    videoEyebrow: "Gli elementi in movimento",
    videoTitle: "Una tavola periodica da vedere e ascoltare",
    videoLead: "La demo di Google DeepMind abbina una tavola periodica 3D ad animazioni degli elettroni e spettri luminosi.",
    videoCreditPrefix: "Video:",
    videoCreditLink: "Google DeepMind su X",
    videoCreditMiddle: "",
    videoCreditSong: "Brano: «The Elements» di Tom Lehrer.",
    videoPlayLabel: "Riproduci video",
    videoDurationMeta: "88 secondi · Google DeepMind",
    videoAriaLabel: "Video della tavola periodica 3D di Google DeepMind",
    videoFallbackPrefix: "Il browser non supporta la riproduzione di questo video.",
    videoWatchOnX: "Guarda l’originale su X",
    videoStatusIdle: "Riproduci qui il video di 88 secondi.",
    videoStatusLoading: "Caricamento video…",
    videoStatusPlaying: "Riproduzione del video di 88 secondi di Google DeepMind.",
    videoStatusFailed: "Impossibile caricare il video incorporato. Puoi aprire il post originale su X.",
    videoRetryLabel: "Riprova a caricare il video",
    homeLookupHeading: "Cerca qualsiasi elemento",
    searchLabel: "Filtra elementi",
    searchPlaceholder: "Filtra per nome, simbolo, numero atomico o categoria…",
    searchNoMatches: "Nessun elemento corrisponde a «{query}». Premi Esc per cancellare.",
    searchShownCount: "Elementi mostrati: {shown} su {total}",
    periodicTableAria: "Tavola periodica degli elementi",
    cellAriaTemplate: "{name}, simbolo {symbol}, numero atomico {number}. Apri i dettagli.",
    legendAria: "Legenda delle categorie",
    panelDefaultTitle: "Elemento",
    panelElementSub: "Elemento {number}",
    panelShareAria: "Condividi questo elemento",
    panelShareLabel: "Condividi",
    panelShowMoreAria: "Apri la pagina completa dell’elemento",
    panelShowMoreLabel: "Scheda completa",
    panelCloseAria: "Chiudi pannello",
    panelPlaceholder: "Seleziona un elemento per caricarne la scheda.",
    panelLoading: "Caricamento scheda…",
    panelUnavailable: "Scheda non disponibile. Apri la pagina completa.",
    panelLoadError: "Impossibile caricare la scheda qui. Seleziona «Scheda completa» per aprire la pagina.",
    shareToastShared: "Condiviso.",
    shareToastCopied: "Link copiato negli appunti.",
    shareToastUnavailable: "Condivisione non disponibile: copia l’URL dalla barra degli indirizzi.",
    elementsMetaTitle: "Tutti gli elementi",
    elementsMetaDesc: "Indice completo dei 118 elementi chimici raggruppati per categoria: metalli alcalini, gas nobili, metalli di transizione, lantanoidi, attinoidi e altri.",
    elementsHeading: "Tutti i 118 elementi",
    elementsLead: "Tutti gli elementi raggruppati per categoria chimica, ciascuno con collegamento alla scheda dedicata di proprietà e configurazione elettronica.",
    elementsItemListName: "Tutti gli elementi chimici per categoria",
    compareMetaTitle: "Confronta elementi",
    compareMetaDescTemplate: "Confronta elementi chimici: massa atomica, categoria, gruppo, periodo, configurazione elettronica, densità e scoperta. Predefiniti: {names}.",
    compareHeading: "Confronta elementi",
    compareLead: "Affianca due o tre elementi per confrontare massa atomica, categoria, gruppo, periodo, configurazione elettronica, densità e anno di scoperta. Il valore più alto di ogni riga numerica è evidenziato.",
    compareFormAria: "Scegli gli elementi da confrontare",
    compareSlotLabel: "Elemento {n}",
    compareOptionalSuffix: " (facoltativo)",
    compareNoneOption: "Nessuno",
    compareNoscriptTemplate: "La selezione interattiva richiede JavaScript. La tabella seguente mostra il confronto predefinito ({names}); attiva JavaScript per confrontare qualsiasi elemento tra i 118 disponibili e ottenere un link condivisibile.",
    compareHintTwoDifferent: "Scegli due elementi diversi da confrontare.",
    compareHintAtLeastTwo: "Scegli almeno due elementi da confrontare.",
    compareBackTable: "Torna alla tavola",
    compareBrowseElements: "Sfoglia tutti gli elementi",
    elementGroupPeriodMeta: "{category} · {group} · {period}",
    elementGroupNumber: "Gruppo {group}",
    elementPeriodNumber: "Periodo {period}",
    elementFBlockLabel: "Blocco f",
    elementShareButton: "Condividi",
    elementShareAria: "Condividi {name}",
    elementShareTextTemplate: "{name}: elemento {number}, {category}, massa atomica {mass}.",
    elementCompareNeighbours: "Confronta elementi adiacenti",
    elementExploreShells: "Esplora gusci e orbitali",
    elementQuizOn: "Quiz su {name}",
    elementBackToTable: "Torna alla tavola",
    elementFactsCaption: "Proprietà principali: {name}",
    elementSourcesHeading: "Fonti",
    elementOxygenSulfurLink: "Perché ossigeno e zolfo hanno proprietà simili?",
    elementOtherInGroup: "Altri elementi del gruppo {group}",
    elementOtherLanthanides: "Altri lantanoidi",
    elementOtherActinides: "Altri attinoidi",
    elementNavAria: "Navigazione tra gli elementi",
    elementOgImageAltTemplate: "{name} ({symbol}), elemento {number}: riquadro della tavola periodica con i dati principali",
    oxsBreadcrumb: "Ossigeno e zolfo",
    oxsTitle: "Perché ossigeno e zolfo hanno proprietà simili?",
    oxsShortAnswerLabel: "Risposta breve.",
    oxsAnswer: "L’ossigeno e lo zolfo presentano proprietà chimiche simili perché appartengono entrambi al gruppo 16 e possiedono sei elettroni nel guscio occupato più esterno.",
    oxsIntroBeforeO: "Questi elettroni esterni spiegano schemi di legame e reattività analoghi. Condividendo la configurazione di valenza stanno nella stessa colonna, ma occupano periodi diversi. La ",
    oxsRscOxygen: "scheda sull’ossigeno della Royal Society of Chemistry",
    oxsIntroBetween: " e la ",
    oxsRscSulfur: "scheda sullo zolfo",
    oxsIntroAfterS: " riportano gruppo, periodo e configurazione nello stato fondamentale.",
    oxsConfigHeading: "Confronto tra le configurazioni elettroniche",
    oxsConfigLead: "Un atomo neutro di ossigeno ha otto elettroni, uno di zolfo sedici. Sia 2s² 2p⁴ nell’ossigeno sia 3s² 3p⁴ nello zolfo contengono sei elettroni esterni.",
    oxsTableCaption: "Atomi neutri nello stato fondamentale",
    oxsColProperty: "Proprietà",
    oxsRowShells: "Elettroni per guscio",
    oxsTrendsPara: "Scendendo lungo il gruppo 16, l’elettronegatività di Pauling passa da {oEn} (ossigeno) a {sEn} (zolfo), l’energia di prima ionizzazione scende da {oIe} a {sIe} e il raggio covalente cresce da {oRad} a {sRad}.",
    oxsBracketPara: "I simboli tra parentesi quadre indicano i gusci interni completi: [He] corrisponde a due elettroni e [Ne] a dieci.",
    oxsIdenticalHeading: "Lo stesso gruppo comporta proprietà identiche?",
    oxsIdenticalPara: "No. A 20 °C l’ossigeno è un gas mentre lo zolfo è un solido; inoltre gli stati di ossidazione comuni sono −1 e −2 per l’ossigeno contro −2, +2, +4 e +6 per lo zolfo.",
    oxsTryHeading: "Prova il confronto",
    oxsTryCompareLink: "Confronta direttamente ossigeno e zolfo",
    oxsTryBetween1: ", poi apri la ",
    oxsTryOxygenViews: "visualizzazione di gusci e orbitali dell’ossigeno",
    oxsTryBetween2: " e la ",
    oxsTrySulfurViews: "visualizzazione dello zolfo",
    oxsTryAfter: " per verificare i sei elettroni esterni.",
    oxsShareButton: "Condividi questa spiegazione",
    oxsSourcePrefix: "Fonti: Royal Society of Chemistry, ",
    oxsSourceAnd: " e ",
    oxsSourceSuffix: ". Dati verificati il 3 novembre 2026.",
    aboutTitle: "Informazioni su ElementaLearn",
    aboutMetaDesc: "Scopri cosa offre ElementaLearn, da quali fonti scientifiche provengono i dati e come contattare l’autore.",
    aboutIntroHtml: "ElementaLearn è uno strumento gratuito di consultazione e studio della chimica creato da <a href=\"https://www.smolkin.org\">Michael Smolkin</a> (Smolk Apps). Esplora <a href=\"{elementsHref}\">tutti i 118 elementi</a>, <a href=\"{compareHref}\">confronta le proprietà</a> e usa il <a href=\"{studyHref}\">laboratorio di studio</a> senza registrazione.",
    aboutModelsHeading: "Modelli didattici e valori di riferimento",
    aboutModelsPara1Html: "I diagrammi di gusci elettronici e orbitali sono modelli didattici: non rappresentano atomi in scala né le traiettorie reali degli elettroni. Le schede rimandano a fonti primarie tra cui <a href=\"https://ciaaw.org/atomic-weights.htm\">IUPAC CIAAW</a>, <a href=\"https://www.nist.gov/pml/atomic-spectra-database\">NIST</a>, <a href=\"https://pubchem.ncbi.nlm.nih.gov/periodic-table/\">PubChem</a> e la <a href=\"https://periodic-table.rsc.org/\">Royal Society of Chemistry</a>.",
    aboutModelsPara2: "Verifica sempre i valori importanti sulle fonti citate e sui materiali del corso. ElementaLearn non è un manuale di sicurezza di laboratorio, una risorsa ufficiale d’esame né un sostituto del docente. Gli enti di riferimento citati non sponsorizzano né approvano questo sito.",
    aboutProgressHeading: "I tuoi progressi di studio",
    aboutProgressParaHtml: "Appunti, cronologia dei quiz ed elementi salvati restano in questo browser, sul dispositivo in uso. Dalla <a href=\"{savedHref}\">pagina Salvati</a> puoi esportare una copia di backup in JSON e reimportarla in seguito. Leggi l’<a href=\"{privacyHref}\">informativa sulla privacy</a> per conoscere la differenza tra i dati di studio locali e le statistiche di utilizzo del sito.",
    aboutSourceHeading: "Codice sorgente e segnalazioni",
    aboutSourceParaHtml: "Il <a href=\"https://github.com/smolkapps/periodic-table-seo-element-pages\">codice sorgente</a> è rilasciato con licenza MIT. Per segnalare un errore o proporre una modifica scrivi a <a href=\"mailto:michael@smolkin.org\">michael@smolkin.org</a>, indicando la pagina o l’elemento e, in caso di correzione scientifica, la fonte di riferimento.",
    legalGoverningBannerHtml: 'Questa traduzione è fornita per comodità di consultazione. In caso di discrepanza fa fede la <a href="{englishHref}">versione originale in inglese</a>.',
    privacyTitle: "Informativa sulla privacy",
    privacyMetaDesc: "Come ElementaLearn conserva i dati di studio nel browser, misura l’uso del sito e gestisce i collegamenti esterni.",
    privacyUpdated: "Ultimo aggiornamento: 11 novembre 2026.",
    privacyLocalHeading: "Dati di studio memorizzati sul dispositivo",
    privacyLocalPara1: "ElementaLearn non richiede account studente, nome, indirizzo e-mail, data di nascita né istituto scolastico. Elementi salvati, indicatori di padronanza, appunti e cronologia dei quiz restano memorizzati localmente in questo browser, sul dispositivo in uso. L’app di studio non carica questi progressi su alcun profilo cloud. Le statistiche del sito sono separate dai tuoi dati di studio.",
    privacyLocalPara2Html: "Usa <a href=\"{savedHref}\">Esporta JSON nella pagina Salvati</a> per conservare una copia di backup o trasferire i progressi in un altro browser. L’importazione di un backup è sempre una scelta manuale. Puoi rimuovere i singoli elementi salvati nell’app oppure cancellare i dati di questo sito dalle impostazioni del browser per eliminare i progressi locali. Smolk Apps non può recuperare i dati cancellati dal browser.",
    privacyAnalyticsHeading: "Statistiche web e distribuzione",
    privacyAnalyticsPara1: "Il sito di consultazione utilizza Umami per misurare visite alle pagine, provenienze e azioni come l’apertura di un elemento o l’avvio di un esercizio. La distribuzione avviene tramite Cloudflare, che fornisce anche protezione e monitoraggio delle prestazioni. Questi servizi ricevono le informazioni tecniche necessarie alle richieste web, come URL richiesto, indirizzo IP e dati del browser. Questo sito non va quindi considerato privo di strumenti di analisi o di richieste verso terze parti.",
    privacyAnalyticsPara2Html: "Appunti personali, raccolte salvate e risposte ai quiz non sono inclusi negli eventi di analisi configurati sul sito. Per ulteriori dettagli consulta le informative di <a href=\"https://umami.is/privacy\">Umami</a> e <a href=\"https://www.cloudflare.com/privacypolicy/\">Cloudflare</a>.",
    privacyExternalHeading: "Video facoltativo e link esterni",
    privacyExternalPara: "La riproduzione del video presente in home page carica contenuti multimediali da X/Twitter, che riceve le relative richieste e applica le proprie informative. Il video è facoltativo e non è necessario per usare ElementaLearn. I collegamenti a fonti scientifiche, codice sorgente o sito dell’autore portano a siti esterni soggetti alle rispettive informative sulla privacy.",
    privacyClassroomHeading: "Uso didattico e contatti",
    privacyClassroomParaHtml: "Docenti e studenti possono usare gli strumenti pubblici senza creare un account. Questa informativa non dichiara alcuna certificazione rispetto a specifici standard scolastici sulla privacy: verifica i requisiti del tuo istituto prima dell’uso in classe. Per domande scrivi a <a href=\"mailto:michael@smolkin.org\">michael@smolkin.org</a>.",
    termsTitle: "Termini d’uso",
    termsMetaDesc: "Indicazioni per l’uso didattico, limiti dei modelli chimici, backup locali e licenza MIT del codice sorgente.",
    termsUpdated: "Ultimo aggiornamento: 11 novembre 2026.",
    termsEduHeading: "Uso didattico",
    termsEduPara: "ElementaLearn è uno strumento gratuito per lo studio della tavola periodica e non sostituisce libri di testo, manuali di laboratorio, docenti o materiali d’esame ufficiali. Verifica sempre su una fonte primaria i valori rilevanti per un compito, un esperimento o una scelta legata alla sicurezza.",
    termsDataHeading: "Dati di riferimento e modelli didattici",
    termsDataPara: "Le pagine degli elementi raccolgono dati di riferimento pubblicati e rimandano alle relative fonti. I valori hanno scopo consultivo e non costituiscono misure certificate; le proprietà mancanti o non stabilite sperimentalmente potrebbero non essere disponibili. I diagrammi semplificati di gusci e sottolivelli non rappresentano le traiettorie degli elettroni né atomi in scala. Il punteggio di un quiz riflette unicamente quella sessione di esercizio e non costituisce una certificazione né una valutazione ufficiale della preparazione.",
    termsBackupsHeading: "Progressi e backup",
    termsBackupsParaHtml: "I progressi di studio sono salvati localmente nel browser sul dispositivo in uso. Usa <a href=\"{savedHref}\">Esporta JSON nella pagina Salvati</a> prima di cancellare i dati del browser o cambiare dispositivo. Smolk Apps non può recuperare progressi cancellati o persi dal dispositivo.",
    termsSourceHeading: "Codice sorgente e attribuzioni",
    termsSourceParaHtml: "Il <a href=\"https://github.com/smolkapps/periodic-table-seo-element-pages\">codice sorgente di ElementaLearn</a> è distribuito con <a href=\"https://github.com/smolkapps/periodic-table-seo-element-pages/blob/main/LICENSE\">licenza MIT</a>, che ne regola il riutilizzo. I materiali di riferimento collegati e il video di terze parti citato restano soggetti ai termini dei rispettivi titolari; non va sottintesa alcuna approvazione da parte degli enti citati o di altri aventi diritto.",
    termsWarrantyHeading: "Esclusione di garanzia",
    termsWarrantyPara: "ElementaLearn è fornito «così com’è», senza garanzie di completezza, assenza di errori o idoneità a uno scopo specifico. La licenza del codice sorgente include le relative clausole di garanzia e limitazione di responsabilità.",
    termsContactHeading: "Contatti",
    termsContactParaHtml: 'Per domande o correzioni scrivi a <a href="mailto:michael@smolkin.org">michael@smolkin.org</a>. Consulta anche l’<a href="{privacyHref}">informativa sulla privacy</a>.',
    notFoundTitle: "Elemento non trovato",
    notFoundMetaDesc: "Questa pagina non esiste. Torna alla tavola periodica.",
    notFoundHeading: "404: fuori dalla tavola",
    notFoundBody: "Questo elemento o questa pagina non esiste: forse non è stato ancora sintetizzato.",
    llmsOverview: "ElementaLearn (https://elementalearn.com/, noto anche come Elementa) è una tavola periodica interattiva gratuita e open source con schede verificate per tutti i 118 elementi IUPAC e un laboratorio di studio offline.",
    llmsCoreHeading: "Sezioni principali e strumenti interattivi",
    llmsSectionTableDesc: "Filtra i 118 elementi per nome, simbolo, numero atomico o categoria chimica.",
    llmsSectionElementsDesc: "Indice completo dei 118 elementi raggruppati per categoria.",
    llmsSectionCompareDesc: "Confronto affiancato di configurazione elettronica, elettronegatività, raggio covalente, energia di ionizzazione e densità.",
    llmsSectionStudyDesc: "Visualizzatore di gusci di Bohr e orbitali, quiz sugli andamenti periodici, flashcard e schede di esercizi stampabili.",
    llmsSectionQuizDesc: "Quiz immediato da 5 domande sugli andamenti periodici senza registrazione.",
    llmsSectionOxsDesc: "Confronto didattico tra ossigeno (O, Z=8) e zolfo (S, Z=16) nel gruppo 16.",
    llmsSectionAboutDesc: "Metodologia e fonti scientifiche primarie (IUPAC CIAAW, NIST, PubChem e RSC).",
    llmsFaqHeading: "Domande frequenti di chimica su Elementa",
    llmsFaqQ1: "Come variano le proprietà periodiche lungo un periodo e scendendo in un gruppo?",
    llmsFaqA1: "Da sinistra a destra lungo un periodo, l’aumento della carica nucleare efficace attrae verso l’interno il guscio di valenza (raggio atomico minore, energia di prima ionizzazione ed elettronegatività di Pauling generalmente maggiori). Scendendo in un gruppo, i nuovi gusci quantici principali aumentano il raggio atomico e schermano gli elettroni di valenza.",
    llmsFaqQ2: "Perché cromo (Z=24) e rame (Z=29) hanno configurazioni elettroniche anomale?",
    llmsFaqA2: "Il cromo (`[Ar] 3d5 4s1`) e il rame (`[Ar] 3d10 4s1`) promuovono un elettrone 4s nel sottolivello 3d per ottenere la stabilizzazione di una configurazione semiriempita (`d5`) o completa (`d10`).",
    llmsFaqQ3: "Quali elementi non hanno un peso atomico standard CIAAW?",
    llmsFaqA3: "Il tecnezio (Z=43), il promezio (Z=61) e tutti gli elementi dal polonio (Z=84) in su, eccetto torio (Z=90), protoattinio (Z=91) e uranio (Z=92), riportano il numero di massa di un isotopo di riferimento.",
    llmsElementsHeading: "Tutte le 118 schede degli elementi per categoria",
  },
  factLabels: {
    atomicNumber: "Numero atomico",
    symbol: "Simbolo",
    standardAtomicWeight: "Peso atomico standard",
    atomicMass: "Massa atomica",
    category: "Categoria",
    group: "Gruppo",
    period: "Periodo",
    electronConfiguration: "Configurazione elettronica",
    highestOccupiedShell: "Guscio occupato più esterno",
    phaseAtStp: "Stato fisico (STP)",
    densityAtStp: "Densità (STP)",
    paulingElectronegativity: "Elettronegatività di Pauling",
    firstIonizationEnergy: "Energia di prima ionizzazione",
    covalentRadius: "Raggio covalente",
    discovered: "Scoperta",
    notability: "In sintesi",
  },
  notEstablished: "Dato non stabilito",
  antiquity: "Antichità",
  sectionHeadings: ["Posizione nella tavola periodica","Configurazione elettronica e andamenti periodici","Scoperta e isotopi"],
  pageTitle: (name, sym) => `${name} (${sym}): configurazione elettronica, proprietà e quiz`,
  metaEnPart: (v) => `elettronegatività ${v}`,
  metaIePart: (v) => `prima ionizzazione ${v}`,
  metaFull: ({ name, symbol, cfg, enPart, iePart }) =>
    `${[`${name} (${symbol}): configurazione ${cfg}`, enPart, iePart].filter(Boolean).join(", ")}.`,
  metaShort: (name, sym, cfg) => `${name} (${sym}): configurazione ${cfg}.`,
  summary: (name, hl) => `${itDefArtCap(name)} è ${hl}.`,
  placeBody: (p) => {
    const phaseMap = { solid: "un solido", liquid: "un liquido", gas: "un gas" } as const;
    const phaseSent = p.isPredictedPhase
      ? `La tavola riporta lo stato ${p.phaseLabel.toLowerCase()}. Dal numero atomico 104 in poi tale stato è una previsione basata sulla posizione periodica, poiché si sintetizzano pochi atomi alla volta.`
      : `A temperatura e pressione standard si presenta come ${phaseMap[p.phase]}.`;
    const neigh =
      p.prev && p.next
        ? `In ordine di numero atomico segue ${itDefArt(p.prev.name)} (${p.prev.symbol}) e precede ${itDefArt(p.next.name)} (${p.next.symbol}).`
        : p.next
          ? `È il primo elemento della tavola, seguito immediatamente ${itDa(p.next.name)} (${p.next.symbol}).`
          : p.prev
            ? `Segue ${itDefArt(p.prev.name)} (${p.prev.symbol}) ed è l’elemento più pesante finora prodotto.`
            : "";
    return p.group !== null
      ? `${itDefArtCap(p.name)} è un ${p.categoryLower} del gruppo ${p.group}, periodo ${p.period}. ${phaseSent} ${neigh}`
      : `${itDefArtCap(p.name)} è un ${p.categoryLower} del periodo ${p.period} e appartiene al blocco f, che non ha numero di gruppo nella tavola a 18 colonne. ${phaseSent} ${neigh}`;
  },
  structureBody: (p) => {
    const pCnt = p.number === 1 ? "1 protone" : `${p.number} protoni`;
    const eCnt = p.number === 1 ? "1 elettrone" : `${p.number} elettroni`;
    const outCnt = p.outerElectrons === 1 ? "1 elettrone" : `${p.outerElectrons} elettroni`;
    const trends = [
      p.electronegativity !== null ? `elettronegatività di Pauling ${p.electronegativity}` : "elettronegatività di Pauling non stabilita",
      p.ionizationEnergy !== null ? `energia di prima ionizzazione ${p.ionizationEnergy}` : "energia di prima ionizzazione non misurata",
      p.covalentRadius !== null ? `raggio covalente ${p.covalentRadius}` : "raggio covalente non stabilito",
    ].join("; ");
    return [
      `Un atomo neutro di ${p.name.toLowerCase()} possiede ${pCnt} e ${eCnt}. La configurazione elettronica nello stato fondamentale è ${p.electronConfig} e il guscio occupato più esterno ospita ${outCnt}.`,
      p.aufbauNote,
      `Proprietà periodiche registrate: ${trends}.`,
    ].filter(Boolean).join(" ");
  },
  discoveryBody: (p) => {
    const disc = !p.discoveredBy || p.discoveredBy === "Ancient" || p.discoveredYear === null
      ? `${itDefArtCap(p.name)} è noto fin dall’antichità.`
      : `${itDefArtCap(p.name)} fu scoperto nel ${p.discoveredYear} da ${joinLast(p.discoveredBy, " e ")}.`;
    let iso: string;
    if (p.number === 83) iso = `Pur non avendo isotopi stabili, il ²⁰⁹Bi primordiale è presente nella crosta terrestre e la IUPAC CIAAW assegna un peso atomico standard di ${p.mass}.`;
    else if (p.number === 90) iso = `Pur non avendo isotopi stabili, il ²³²Th primordiale è presente nella crosta terrestre con peso atomico standard CIAAW pari a ${p.mass}.`;
    else if (p.number === 91) iso = `Pur non avendo isotopi stabili, il ²³¹Pa naturale nelle catene di decadimento del ²³⁵U consente alla IUPAC CIAAW di assegnare un peso atomico standard di ${p.mass}.`;
    else if (p.number === 92) iso = `Pur non avendo isotopi stabili, il ²³⁸U, il ²³⁵U e il ²³⁴U radiogenico sono presenti in natura con peso atomico standard CIAAW di ${p.mass}.`;
    else if (p.synthetic && p.number >= 95) iso = `È un elemento sintetico privo di isotopi stabili; la CIAAW non assegna un peso atomico standard e ${p.mass} indica il numero di massa di riferimento.`;
    else if (p.synthetic) iso = `Tutti gli isotopi ${itDi(p.name)} sono radioattivi; la CIAAW non assegna un peso atomico standard e ${p.mass} è un numero di massa di riferimento.`;
    else if (p.mononuclidic) iso = `Il peso atomico standard di ${p.mass} deriva dal suo unico isotopo stabile naturale, ${p.symbol}-${p.massNumber}.`;
    else iso = `Il peso atomico standard di ${p.mass} riflette la miscela isotopica naturale terrestre.`;
    return `${disc} ${iso}`;
  },
  syntheticWeightNote: (mass) => `${mass} (numero di massa di riferimento, nessun peso atomico CIAAW)`,
  predictedPhaseLabel: (label) => `${label} (previsto)`,
  countElectrons: (n) => (n === 1 ? "1 elettrone" : `${n} elettroni`),
  discoveredFactValue: (year, by) => (by ? `${year} (${by})` : String(year)),
  citationTitles: {
    pubchem: (name) => `${name}: proprietà atomiche e fisiche`,
    rsc: (name, sym) => `${name} (${sym}): scheda Visual Elements`,
    nist: "Livelli fondamentali ed energie di ionizzazione degli atomi neutri",
    ciaaw: "Pesi atomici standard degli elementi",
  },
  sourceNote: "I valori degli andamenti periodici comprendono l’elettronegatività di Pauling, le energie di prima ionizzazione del NIST, i raggi covalenti di Cordero et al. e le densità CRC/PubChem. I pesi atomici standard seguono le raccomandazioni IUPAC CIAAW; i dati assenti in queste fonti sono indicati come «Dato non stabilito».",
});
