import { defineLocalePack } from "./builder";

function slavicPlural(n: number, one: string, few: string, many: string): string {
  const abs = Math.abs(n);
  const mod100 = abs % 100;
  const mod10 = abs % 10;
  if (mod100 >= 11 && mod100 <= 19) return `${n} ${many}`;
  if (mod10 === 1) return `${n} ${one}`;
  if (mod10 >= 2 && mod10 <= 4) return `${n} ${few}`;
  return `${n} ${many}`;
}

function polishPlural(n: number, one: string, few: string, many: string): string {
  const abs = Math.abs(n);
  if (abs === 1) return `${n} ${one}`;
  const mod100 = abs % 100;
  const mod10 = abs % 10;
  if (mod10 >= 2 && mod10 <= 4 && !(mod100 >= 12 && mod100 <= 14)) return `${n} ${few}`;
  return `${n} ${many}`;
}

const RU_FEM = new Set(["S", "Cu", "Sb", "Pt", "Hg"]);
const RU_NEUT = new Set(["Fe", "Ag", "Sn", "Au"]);

function declineRuElement(name: string, kase: "gen" | "dat" | "ins"): string {
  const low = name.toLocaleLowerCase("ru");
  if (low === "марганец") return kase === "gen" ? "марганца" : kase === "dat" ? "марганцу" : "марганцем";
  if (low === "свинец") return kase === "gen" ? "свинца" : kase === "dat" ? "свинцу" : "свинцом";
  if (low === "никель") return kase === "gen" ? "никеля" : kase === "dat" ? "никелю" : "никелем";
  if (low.endsWith("ий")) {
    const stem = low.slice(0, -1);
    return kase === "gen" ? `${stem}я` : kase === "dat" ? `${stem}ю` : `${stem}ем`;
  }
  if (low.endsWith("ь")) {
    const stem = low.slice(0, -1);
    return kase === "ins" ? `${low}ю` : `${stem}и`;
  }
  if (low.endsWith("а")) {
    const stem = low.slice(0, -1);
    return kase === "gen" ? `${stem}ы` : kase === "dat" ? `${stem}е` : `${stem}ой`;
  }
  if (low.endsWith("о")) {
    const stem = low.slice(0, -1);
    return kase === "gen" ? `${stem}а` : kase === "dat" ? `${stem}у` : `${stem}ом`;
  }
  return kase === "gen" ? `${low}а` : kase === "dat" ? `${low}у` : `${low}ом`;
}

const UK_FEM = new Set(["S", "Cu", "Pt", "Hg"]);
const UK_NEUT = new Set(["Fe", "Ag", "Sn", "Au"]);
const PL_FEM = new Set(["S", "Cu", "Sn", "Pt", "Hg"]);
const PL_NEUT = new Set(["Fe", "Ag", "Au"]);

const PL_CAT_GEN_PL: Record<string, string> = {
  litowiec: "litowców",
  berylowiec: "berylowców",
  "metal przejściowy": "metali przejściowych",
  "metal bloku p": "metali bloku p",
  półmetal: "półmetali",
  "niemetal reaktywny": "niemetali reaktywnych",
  fluorowiec: "fluorowców",
  "gaz szlachetny": "gazów szlachetnych",
  lantanowiec: "lantanowców",
  aktynowiec: "aktynowców",
};

const TR_CAT_PRED: Record<string, string> = {
  "alkali metal": "bir alkali metaldir",
  "toprak alkali metal": "bir toprak alkali metaldir",
  "geçiş metali": "bir geçiş metalidir",
  "geçiş sonrası metal": "bir geçiş sonrası metaldir",
  "yarı metal": "bir yarı metaldir",
  "reaktif ametal": "bir reaktif ametaldir",
  halojen: "bir halojendir",
  "soy gaz": "bir soy gazdır",
  lantanit: "bir lantanittir",
  aktinit: "bir aktinittir",
};

function formatListTr(s: string): string {
  const idx = s.lastIndexOf(", ");
  return idx === -1 ? s : `${s.slice(0, idx)} ve ${s.slice(idx + 2)}`;
}

const RU_PLURAL_RULES = new Intl.PluralRules("ru");

function ruPlural(n: number, one: string, few: string, many: string, other = few): string {
  const cat = RU_PLURAL_RULES.select(n);
  const word = cat === "one" ? one : cat === "few" ? few : cat === "many" ? many : other;
  return `${n} ${word}`;
}

function ruFormatDiscoverers(s: string): string {
  const etAl = / et al\.$/.test(s);
  const rawParts = s.replace(/ et al\.$/, "").split(", ");
  const parts = rawParts.map((part) => {
    switch (part) {
      case "Joint Institute for Nuclear Research":
        return "ОИЯИ";
      case "Lawrence Berkeley National Laboratory":
        return "Национальная лаборатория им. Лоуренса в Беркли";
      case "LLNL":
        return "Ливерморская национальная лаборатория (LLNL)";
      case "ORNL":
        return "Ок-Риджская национальная лаборатория (ORNL)";
      case "Gesellschaft für Schwerionenforschung":
        return "Центр по изучению тяжёлых ионов (GSI)";
      case "RIKEN":
        return "институт RIKEN";
      default:
        return part;
    }
  });
  return parts.join(", ") + (etAl ? " и соавт." : "");
}

export const RU_PACK = defineLocalePack({
  code: "ru",
  categories: {
    "alkali metal": "Щелочной металл",
    "alkaline earth metal": "Щелочноземельный металл",
    "transition metal": "Переходный металл",
    "post-transition metal": "Постпереходный металл",
    metalloid: "Полуметалл",
    nonmetal: "Неметалл",
    halogen: "Галоген",
    "noble gas": "Благородный газ",
    lanthanide: "Лантаноид",
    actinide: "Актиноид",
  },
  phases: { solid: "Твёрдое вещество", liquid: "Жидкость", gas: "Газ" },
  ui: {
    siteTitle: "ElementaLearn: периодическая таблица и тренажёр по химии",
    siteDescription: "Интерактивная периодическая таблица всех 118 химических элементов: электронные конфигурации, сравнение свойств, оболочки и орбитали, тесты и задания для печати.",
    skipToContent: "К основному содержанию",
    primaryNavLabel: "Основная навигация",
    navAllElements: "Все элементы",
    navCompare: "Сравнение",
    navPracticeQuizzes: "Тесты",
    navStudyLab: "Учебная лаборатория",
    langSwitcherLabel: "Язык",
    footerCreditPrefix: "© 2025 Smolk Apps.",
    footerBuiltBy: "Автор:",
    footerSourcesLabel: "Источники:",
    footerAnd: "и",
    footerSourceCode: "Исходный код",
    footerLicenseSuffix: "под лицензией MIT.",
    footerNavLabel: "О проекте ElementaLearn",
    footerAbout: "О проекте",
    footerPrivacy: "Конфиденциальность",
    footerTerms: "Условия использования",
    breadcrumbLabel: "Путь к текущей странице",
    breadcrumbHome: "Главная",
    breadcrumbElements: "Элементы",
    homeHeroTitle: "Изучайте элементы и проверяйте себя",
    homeHeroLead: "Изучайте все 118 химических элементов, рассматривайте электронные оболочки и орбитали, сравнивайте свойства и проверяйте свои знания в тестах. Карточки, заметки и результаты сохраняются в этом браузере. Регистрация не нужна.",
    homeExploreLabLabel: "Учебная лаборатория",
    homeCtaQuiz: "Пройти тест из 5 вопросов",
    homeCtaAtom: "Изучить атом",
    homeCtaCompare: "Сравнить элементы",
    homeFeaturesLabel: "Инструменты для изучения химии",
    homeFeature1Title: "Строение атома наглядно",
    homeFeature1Desc: "Переключайтесь между схемой электронных оболочек и изображениями орбиталей.",
    homeFeature2Title: "Тесты и задания",
    homeFeature2Desc: "Смотрите объяснения к ответам, повторяйте темы, в которых ошиблись, и печатайте задания.",
    homeFeature3Title: "Карточки и заметки",
    homeFeature3Desc: "Сохраняйте карточки элементов и заметки, скачивайте резервную копию прогресса в формате JSON.",
    videoEyebrow: "Элементы в движении",
    videoTitle: "Периодическая таблица, которую можно увидеть и услышать",
    videoLead: "Демонстрация Google DeepMind объединяет трёхмерную периодическую таблицу с анимацией электронов и спектрами излучения.",
    videoCreditPrefix: "Видео:",
    videoCreditLink: "Google DeepMind в X",
    videoCreditMiddle: "",
    videoCreditSong: "Песня: «The Elements» Тома Лерера.",
    videoPlayLabel: "Смотреть видео",
    videoDurationMeta: "88 секунд · Google DeepMind",
    videoAriaLabel: "Видео с трёхмерной периодической таблицей от Google DeepMind",
    videoFallbackPrefix: "Ваш браузер не поддерживает воспроизведение этого видео.",
    videoWatchOnX: "Смотреть оригинал в X",
    videoStatusIdle: "Нажмите «Смотреть видео», чтобы запустить ролик на 88 секунд.",
    videoStatusLoading: "Загрузка видео…",
    videoStatusPlaying: "Идёт воспроизведение видео Google DeepMind (88 секунд).",
    videoStatusFailed: "Не удалось загрузить встроенное видео. Откройте исходную публикацию в X.",
    videoRetryLabel: "Повторить загрузку видео",
    homeLookupHeading: "Найдите любой элемент",
    searchLabel: "Поиск элементов",
    searchPlaceholder: "Название, символ, атомный номер или категория…",
    searchNoMatches: "По запросу «{query}» ничего не найдено. Нажмите Esc, чтобы очистить поле.",
    searchShownCount: "Показано элементов: {shown} из {total}",
    periodicTableAria: "Периодическая таблица химических элементов",
    cellAriaTemplate: "{name}, символ {symbol}, атомный номер {number}. Открыть сведения об элементе.",
    legendAria: "Обозначения категорий элементов",
    panelDefaultTitle: "Элемент",
    panelElementSub: "Атомный номер {number}",
    panelShareAria: "Поделиться ссылкой на элемент",
    panelShareLabel: "Поделиться",
    panelShowMoreAria: "Открыть полную страницу элемента",
    panelShowMoreLabel: "Подробнее",
    panelCloseAria: "Закрыть панель",
    panelPlaceholder: "Выберите элемент, чтобы открыть статью.",
    panelLoading: "Загрузка статьи…",
    panelUnavailable: "Статья здесь недоступна. Нажмите «Подробнее», чтобы открыть страницу элемента.",
    panelLoadError: "Не удалось загрузить статью. Нажмите «Подробнее», чтобы открыть страницу элемента.",
    shareToastShared: "Отправлено.",
    shareToastCopied: "Ссылка скопирована в буфер обмена.",
    shareToastUnavailable: "Не удалось поделиться ссылкой. Скопируйте её из адресной строки браузера.",
    elementsMetaTitle: "Все элементы",
    elementsMetaDesc: "Каталог 118 химических элементов по категориям: щелочные металлы, благородные газы, переходные металлы, лантаноиды, актиноиды и другие.",
    elementsHeading: "Все 118 элементов",
    elementsLead: "Элементы сгруппированы по категориям. Нажмите на название, чтобы узнать свойства элемента и посмотреть его электронную конфигурацию.",
    elementsItemListName: "Все химические элементы по категориям",
    compareMetaTitle: "Сравнение элементов",
    compareMetaDescTemplate: "Сравните атомную массу, категорию, группу, период, электронную конфигурацию, плотность и год открытия. По умолчанию: {names}.",
    compareHeading: "Сравнение элементов",
    compareLead: "Выберите два или три элемента, чтобы сопоставить их атомные массы, категории, группы, периоды, электронные конфигурации, плотности и годы открытия. В строках с числами выделены наибольшие значения.",
    compareFormAria: "Выбор элементов для сравнения",
    compareSlotLabel: "Элемент {n}",
    compareOptionalSuffix: " (необязательно)",
    compareNoneOption: "Без третьего элемента",
    compareNoscriptTemplate: "Для выбора элементов нужен JavaScript. Пока показаны элементы по умолчанию: {names}.",
    compareHintTwoDifferent: "Выберите два разных элемента для сравнения.",
    compareHintAtLeastTwo: "Выберите не менее двух элементов для сравнения.",
    compareBackTable: "К таблице",
    compareBrowseElements: "Каталог всех элементов",
    elementGroupPeriodMeta: "{category} · {group} · {period}",
    elementGroupNumber: "Группа {group}",
    elementPeriodNumber: "Период {period}",
    elementFBlockLabel: "f-блок",
    elementShareButton: "Поделиться",
    elementShareAria: "Поделиться ссылкой: {name}",
    elementShareTextTemplate: "{name} (атомный номер {number}). Категория: {category}. Атомная масса: {mass}.",
    elementCompareNeighbours: "Сравнить соседние элементы",
    elementExploreShells: "Оболочки и орбитали",
    elementQuizOn: "Тест: {name}",
    elementBackToTable: "К таблице",
    elementFactsCaption: "Основные свойства: {name}",
    elementSourcesHeading: "Источники",
    elementOxygenSulfurLink: "Почему у кислорода и серы сходные свойства?",
    elementOtherInGroup: "Другие элементы {group}-й группы",
    elementOtherLanthanides: "Другие лантаноиды",
    elementOtherActinides: "Другие актиноиды",
    elementNavAria: "Навигация по элементам",
    elementOgImageAltTemplate: "Карточка периодической таблицы: {name} ({symbol}), атомный номер {number}, основные свойства",
    oxsBreadcrumb: "Кислород и сера",
    oxsTitle: "Почему у кислорода и серы сходные свойства?",
    oxsShortAnswerLabel: "Краткий ответ:",
    oxsAnswer: "Кислород и сера относятся к 16-й группе и имеют по шесть электронов на внешней оболочке. Поэтому некоторые их химические свойства схожи.",
    oxsIntroBeforeO: "Электроны внешней оболочки влияют на образование химических связей и реакционную способность. У кислорода и серы на внешней оболочке одинаковое число электронов, но всего оболочек у них разное число. Поэтому элементы находятся в одном столбце таблицы, но в разных периодах. В ",
    oxsRscOxygen: "справке Королевского химического общества о кислороде",
    oxsIntroBetween: " и ",
    oxsRscSulfur: "справке о сере",
    oxsIntroAfterS: " указаны группа, периоды и электронные конфигурации обоих элементов в основном состоянии.",
    oxsConfigHeading: "Чем похожи электронные конфигурации кислорода и серы?",
    oxsConfigLead: "У нейтрального атома кислорода 8 электронов, у атома серы – 16. На внешней оболочке по шесть электронов: 2s² 2p⁴ у кислорода и 3s² 3p⁴ у серы.",
    oxsTableCaption: "Нейтральные атомы в основном состоянии",
    oxsColProperty: "Свойство",
    oxsRowShells: "Электроны по слоям",
    oxsTrendsPara: "От кислорода к сере вниз по 16-й группе электроотрицательность по Полингу уменьшается с {oEn} до {sEn}, первая энергия ионизации – с {oIe} до {sIe}, а ковалентный радиус увеличивается с {oRad} до {sRad}. Те же значения приведены на страницах элементов. Данные об энергии ионизации взяты из NIST, о ковалентных радиусах – из работы Кордеро и соавторов. Шесть электронов на внешней оболочке помогают объяснить сходство связей, а разное число оболочек – различия в этих величинах.",
    oxsBracketPara: "Символы в квадратных скобках обозначают заполненные внутренние оболочки: [He] соответствует двум электронам, а [Ne] – десяти. Вместе с шестью внешними электронами они дают общее число электронов нейтрального атома. Схема слоёв лишь кратко описывает их состав и не показывает траектории электронов или форму орбиталей.",
    oxsIdenticalHeading: "Всегда ли у элементов одной группы одинаковые свойства?",
    oxsIdenticalPara: "Нет. У элементов одной группы часто сходная химия, но свойства различаются. При 20 °C кислород – газ, а сера – твёрдое вещество. По данным Королевского химического общества типичные степени окисления кислорода – −1 и −2, серы – −2, +2, +4 и +6. Число электронов на внешней оболочке объясняет лишь часть свойств.",
    oxsTryHeading: "Сравните кислород и серу",
    oxsTryCompareLink: "Откройте таблицу сравнения кислорода и серы",
    oxsTryBetween1: ", а затем откройте ",
    oxsTryOxygenViews: "оболочки и орбитали кислорода",
    oxsTryBetween2: " и ",
    oxsTrySulfurViews: "оболочки и орбитали серы",
    oxsTryAfter: ". Для каждого нейтрального атома проверьте, что общее число электронов равно атомному номеру, и найдите шесть электронов внешней оболочки.",
    oxsShareButton: "Поделиться разбором",
    oxsSourcePrefix: "Источники: Royal Society of Chemistry, ",
    oxsSourceAnd: " и ",
    oxsSourceSuffix: ". Таблицы проверены 3 ноября 2026 г.",
    aboutTitle: "О проекте ElementaLearn",
    aboutMetaDesc: "Что предлагает ElementaLearn, на какие научные источники опираются данные и как связаться с автором.",
    aboutIntroHtml: "ElementaLearn – бесплатный справочник и тренажёр по химии, который создал <a href=\"https://www.smolkin.org\">Майкл Смолкин</a> (Smolk Apps). Изучайте <a href=\"{elementsHref}\">все 118 элементов</a>, <a href=\"{compareHref}\">сравнивайте их свойства</a> и пользуйтесь <a href=\"{studyHref}\">учебной лабораторией</a> со схемами атомов, тестами, заданиями для печати, заметками и карточками. Интерфейс лаборатории на английском. Регистрация не нужна.",
    aboutModelsHeading: "Учебные модели и справочные данные",
    aboutModelsPara1Html: "Схемы электронных оболочек и орбиталей – это учебные модели: они не передают реальный масштаб атома и траектории электронов. На страницах элементов даны ссылки на первоисточники, чтобы вы могли проверить данные или изучить тему глубже: <a href=\"https://ciaaw.org/atomic-weights.htm\">IUPAC CIAAW</a>, <a href=\"https://www.nist.gov/pml/atomic-spectra-database\">NIST</a>, <a href=\"https://pubchem.ncbi.nlm.nih.gov/periodic-table/\">PubChem</a> и <a href=\"https://periodic-table.rsc.org/\">Royal Society of Chemistry</a>.",
    aboutModelsPara2: "Сверяйте важные значения с указанными источниками и учебными материалами. ElementaLearn не заменяет преподавателя, руководство по технике безопасности в лаборатории или официальные экзаменационные материалы. Ссылки на научные источники не означают, что эти организации одобряют или поддерживают сайт.",
    aboutProgressHeading: "Ваш учебный прогресс",
    aboutProgressParaHtml: "Заметки, история тестов и сохранённые элементы хранятся только в этом браузере на вашем устройстве. На <a href=\"{savedHref}\">странице «Saved» («Сохранённое»)</a> можно скачать резервную копию в формате JSON кнопкой «Export JSON» и загрузить её кнопкой «Import JSON». О хранении данных и веб-аналитике читайте в <a href=\"{privacyHref}\">политике конфиденциальности</a>.",
    aboutSourceHeading: "Исходный код и обратная связь",
    aboutSourceParaHtml: "<a href=\"https://github.com/smolkapps/periodic-table-seo-element-pages\">Исходный код</a> опубликован под лицензией MIT. Чтобы сообщить об ошибке или предложить улучшение, напишите на <a href=\"mailto:michael@smolkin.org\">michael@smolkin.org</a>. Укажите страницу или элемент. Если исправляете справочные данные, приложите ссылку на источник.",
    legalGoverningBannerHtml: "Перевод подготовлен для удобства чтения. При расхождениях действует <a href=\"{englishHref}\">английский оригинал</a>.",
    privacyTitle: "Политика конфиденциальности",
    privacyMetaDesc: "Где ElementaLearn хранит учебные данные, как учитывает посещения и что происходит при запуске видео или переходе по внешним ссылкам.",
    privacyUpdated: "Последнее обновление: 11 ноября 2026 г.",
    privacyLocalHeading: "Учебные данные на вашем устройстве",
    privacyLocalPara1: "ElementaLearn не требует учётной записи, имени, адреса электронной почты, даты рождения или сведений о школе. Сохранённые элементы, отметки об изучении, заметки и история тестов остаются в этом браузере на вашем устройстве. Лаборатория не отправляет этот прогресс в облачный профиль. Веб-аналитика работает отдельно от учебных записей.",
    privacyLocalPara2Html: "Откройте <a href=\"{savedHref}\">страницу «Saved» («Сохранённое»)</a> и нажмите «Export JSON», чтобы скачать резервную копию или перенести прогресс в другой браузер. Загрузить копию можно вручную кнопкой «Import JSON». Отдельные элементы можно удалить в лаборатории. Чтобы полностью стереть прогресс, очистите данные этого сайта в настройках браузера. Smolk Apps не может восстановить удалённые данные.",
    privacyAnalyticsHeading: "Веб-аналитика и доставка контента",
    privacyAnalyticsPara1: "Сайт использует Umami для учёта посещений, источников переходов и действий на сайте, например открытия карточки элемента или запуска теста. Cloudflare доставляет страницы, защищает сайт и измеряет его производительность. Эти сервисы получают технические данные веб-запросов, в том числе запрошенный URL, IP-адрес и сведения о браузере. Сайт использует веб-аналитику и обращается к сторонним сервисам.",
    privacyAnalyticsPara2Html: "Веб-аналитика сайта не получает учебные заметки, сохранённые карточки и ответы на вопросы тестов. Подробнее об этих сервисах читайте в <a href=\"https://umami.is/privacy\">документе Umami о конфиденциальности</a> и <a href=\"https://www.cloudflare.com/privacypolicy/\">политике конфиденциальности Cloudflare</a>.",
    privacyExternalHeading: "Встроенное видео и внешние ссылки",
    privacyExternalPara: "Когда вы запускаете видео на главной странице, браузер запрашивает файл с серверов X/Twitter. Платформа получает этот запрос и применяет свои правила. Смотреть видео для работы с ElementaLearn не обязательно. На внешних сайтах, на которые ведут ссылки на научные справочники, исходный код и сайт автора, действуют их собственные правила конфиденциальности.",
    privacyClassroomHeading: "Использование в обучении и контакты",
    privacyClassroomParaHtml: "Преподаватели и учащиеся могут пользоваться общедоступными инструментами сайта без учётной записи. Заявлений о сертификации по школьным стандартам защиты данных здесь нет. Перед использованием на занятиях проверьте требования своего учебного заведения. Вопросы можно отправить на <a href=\"mailto:michael@smolkin.org\">michael@smolkin.org</a>.",
    termsTitle: "Условия использования",
    termsMetaDesc: "Правила учебного использования, ограничения атомных моделей, локальные копии данных и лицензия MIT.",
    termsUpdated: "Последнее обновление: 11 ноября 2026 г.",
    termsEduHeading: "Использование в учебных целях",
    termsEduPara: "ElementaLearn – бесплатный учебный помощник для изучения периодической системы. Он не заменяет учебник, лабораторный практикум, преподавателя или официальные экзаменационные материалы. Значения, важные для учебных заданий, опытов или решений по технике безопасности, обязательно перепроверяйте по первоисточникам.",
    termsDataHeading: "Справочные данные и модели",
    termsDataPara: "Страницы элементов собраны на основе опубликованных справочных данных и содержат ссылки на источники. Значения приведены для справки и не являются сертифицированными измерениями. Для некоторых свойств данных нет, в том числе когда свойство ещё не удалось измерить. Схемы оболочек и подуровней не показывают траектории электронов и не передают масштаб атомов. Результат теста относится только к пройденной попытке и не служит официальной оценкой знаний или подтверждением квалификации.",
    termsBackupsHeading: "Прогресс и резервные копии",
    termsBackupsParaHtml: "Учебный прогресс хранится в браузере на вашем устройстве. Перед очисткой данных браузера или сменой устройства откройте <a href=\"{savedHref}\">страницу «Saved» («Сохранённое»)</a> и скачайте резервную копию кнопкой «Export JSON». Smolk Apps не может восстановить данные, удалённые или потерянные на вашем устройстве.",
    termsSourceHeading: "Исходный код и авторство",
    termsSourceParaHtml: "<a href=\"https://github.com/smolkapps/periodic-table-seo-element-pages\">Исходный код ElementaLearn</a> доступен по <a href=\"https://github.com/smolkapps/periodic-table-seo-element-pages/blob/main/LICENSE\">лицензии MIT</a>. Она определяет условия повторного использования кода. На сторонние справочные материалы и видео распространяются условия их правообладателей. Не заявляйте, что проект одобрен организациями, на чьи материалы он ссылается, или другими правообладателями.",
    termsWarrantyHeading: "Отказ от гарантий",
    termsWarrantyPara: "ElementaLearn предоставляется «как есть», без гарантий полноты, отсутствия ошибок или пригодности для конкретной цели. Условия об отказе от гарантий и ограничении ответственности также изложены в лицензии на исходный код.",
    termsContactHeading: "Контакты",
    termsContactParaHtml: "Вопросы и сообщения об ошибках отправляйте на <a href=\"mailto:michael@smolkin.org\">michael@smolkin.org</a>. О данных и аналитике читайте в <a href=\"{privacyHref}\">политике конфиденциальности</a>.",
    notFoundTitle: "Страница не найдена",
    notFoundMetaDesc: "Такой страницы не существует. Вернитесь к периодической таблице.",
    notFoundHeading: "404: Страница не найдена",
    notFoundBody: "Не удалось найти эту страницу. Найдите нужный элемент в периодической таблице.",
    llmsOverview: "ElementaLearn (https://elementalearn.com/, также Elementa) – бесплатная интерактивная периодическая таблица с открытым исходным кодом, справкой по всем 118 элементам, признанным ИЮПАК, и учебной лабораторией, которая работает без интернета.",
    llmsCoreHeading: "Основные разделы и интерактивные инструменты",
    llmsSectionTableDesc: "Поиск среди всех 118 элементов по названию, символу, атомному номеру или категории.",
    llmsSectionElementsDesc: "Полный указатель всех 118 элементов по категориям.",
    llmsSectionCompareDesc: "Сравнение электронных конфигураций, электроотрицательности, ковалентных радиусов, энергий ионизации и плотностей.",
    llmsSectionStudyDesc: "Схемы электронных оболочек по модели Бора и изображения орбиталей, тесты по периодическим закономерностям, карточки и задания для печати.",
    llmsSectionQuizDesc: "Быстрый тест из 5 вопросов по периодическим свойствам без регистрации.",
    llmsSectionOxsDesc: "Сравнительный разбор кислорода (O, Z=8) и серы (S, Z=16) в 16-й группе.",
    llmsSectionAboutDesc: "Как устроены учебные модели, откуда взяты данные (IUPAC CIAAW, NIST, PubChem и RSC).",
    llmsFaqHeading: "Частые вопросы по химии в ElementaLearn",
    llmsFaqQ1: "Как меняются свойства элементов в периоде и в группе?",
    llmsFaqA1: "Слева направо в пределах периода эффективный заряд ядра растёт, поэтому атомный радиус обычно уменьшается, а электроотрицательность и энергия ионизации обычно растут. Сверху вниз в группе добавляются электронные оболочки, поэтому атомный радиус обычно увеличивается, а внутренние электроны сильнее экранируют заряд ядра.",
    llmsFaqQ2: "Почему у хрома (Z=24) и меди (Z=29) наблюдается проскок электрона?",
    llmsFaqA2: "У хрома (`[Ar] 3d5 4s1`) и меди (`[Ar] 3d10 4s1`) в основном состоянии на 4s-подуровне по одному электрону, а 3d-подуровень заполнен наполовину (`d5`) или полностью (`d10`) соответственно. Такие конфигурации энергетически выгоднее тех, которые предсказывает простое правило заполнения.",
    llmsFaqQ3: "Для каких элементов CIAAW не указывает стандартную атомную массу?",
    llmsFaqA3: "CIAAW не указывает стандартную атомную массу для технеция (Z=43), прометия (Z=61) и элементов начиная с полония (Z=84), за исключением тория (Z=90), протактиния (Z=91) и урана (Z=92). В таблице вместо неё приводится массовое число одного из радиоактивных изотопов.",
    llmsElementsHeading: "Справочные страницы всех 118 элементов по категориям",
  },
  factLabels: {
    atomicNumber: "Атомный номер",
    symbol: "Химический символ",
    standardAtomicWeight: "Стандартная атомная масса",
    atomicMass: "Атомная масса",
    category: "Категория",
    group: "Группа",
    period: "Период",
    electronConfiguration: "Электронная конфигурация",
    highestOccupiedShell: "Электронов на внешней оболочке",
    phaseAtStp: "Агрегатное состояние (н. у.)",
    densityAtStp: "Плотность (н. у.)",
    paulingElectronegativity: "Электроотрицательность по Полингу",
    firstIonizationEnergy: "Первая энергия ионизации",
    covalentRadius: "Ковалентный радиус",
    discovered: "Открытие",
    notability: "Особенности",
  },
  notEstablished: "Не установлено",
  antiquity: "В древности",
  sectionHeadings: ["Положение в периодической системе","Электронная конфигурация и свойства атома","История открытия и изотопы"],
  pageTitle: (name, sym) => `${name} (${sym}): электронная конфигурация, свойства и тест`,
  metaEnPart: (v) => `электроотрицательность ${v}`,
  metaIePart: (v) => `первая энергия ионизации ${v}`,
  metaFull: ({ name, symbol, cfg, enPart, iePart }) =>
    `${[`${name} (${symbol}): конфигурация ${cfg}`, enPart, iePart].filter(Boolean).join(", ")}.`,
  metaShort: (name, sym, cfg) => `${name} (${sym}): конфигурация ${cfg}.`,
  summary: (name, hl) => `${name} – это ${hl}.`,
  placeBody: (p) => {
    const phaseMap = { solid: "твёрдое вещество", liquid: "жидкость", gas: "газ" } as const;
    const catText =
      p.isPredictedPhase && p.categoryLower === "благородный газ"
        ? "элемент группы благородных газов"
        : p.isPredictedPhase && p.categoryLower === "галоген"
          ? "элемент группы галогенов"
          : p.categoryLower;
    const phaseSent = p.isPredictedPhase
      ? `Предполагаемое агрегатное состояние: ${phaseMap[p.phase]}. Для элементов с атомным номером 104 и выше это прогноз: такие элементы получают отдельными атомами, поэтому свойства образца не измерены.`
      : `При нормальных условиях представляет собой ${phaseMap[p.phase]}.`;
    const neigh =
      p.prev && p.next
        ? `По возрастанию атомного номера следует за ${declineRuElement(p.prev.name, "ins")} (${p.prev.symbol}) и предшествует ${declineRuElement(p.next.name, "dat")} (${p.next.symbol}).`
        : p.next
          ? `Это первый элемент таблицы, за которым непосредственно следует ${p.next.name.toLocaleLowerCase("ru")} (${p.next.symbol}).`
          : p.prev
            ? `Следует за ${declineRuElement(p.prev.name, "ins")} (${p.prev.symbol}) и является самым тяжёлым из синтезированных на сегодня элементов.`
            : "";
    return p.group !== null
      ? `${p.name} – ${catText} (${p.group}-я группа, ${p.period}-й период). ${phaseSent} ${neigh}`
      : `${p.name} – ${catText} ${p.period}-го периода. В 18-колоночной таблице у этого элемента f-блока нет номера группы. ${phaseSent} ${neigh}`;
  },
  structureBody: (p) => {
    const pCnt = ruPlural(p.number, "протон", "протона", "протонов");
    const eCnt = ruPlural(p.number, "электрон", "электрона", "электронов");
    const outCnt = ruPlural(p.outerElectrons, "электрон", "электрона", "электронов");
    const trends = [
      p.electronegativity !== null ? `электроотрицательность по Полингу ${p.electronegativity}` : "электроотрицательность по Полингу не установлена",
      p.ionizationEnergy !== null ? `первая энергия ионизации ${p.ionizationEnergy}` : "данных о первой энергии ионизации нет",
      p.covalentRadius !== null ? `ковалентный радиус ${p.covalentRadius}` : "ковалентный радиус не установлен",
    ].join("; ");
    return [
      `Нейтральный атом ${declineRuElement(p.name, "gen")} содержит ${pCnt} и ${eCnt}. Электронная конфигурация основного состояния: ${p.electronConfig}. На внешней оболочке ${outCnt}.`,
      p.aufbauNote,
      `Справочные значения: ${trends}.`,
    ].filter(Boolean).join(" ");
  },
  discoveryBody: (p) => {
    const known = RU_FEM.has(p.symbol) ? "известна" : RU_NEUT.has(p.symbol) ? "известно" : "известен";
    const discovered = RU_FEM.has(p.symbol) ? "была открыта" : RU_NEUT.has(p.symbol) ? "было открыто" : "был открыт";
    let disc: string;
    if (p.discoveredBy === "Ancient") {
      disc = `${p.name} ${known} человечеству с глубокой древности.`;
    } else if (p.discoveredYear === null) {
      disc = "Год открытия не установлен.";
    } else if (!p.discoveredBy) {
      disc = `${p.name} ${discovered} в ${p.discoveredYear} году.`;
    } else {
      const byRu = ruFormatDiscoverers(p.discoveredBy);
      const multi = /, | и соавт\.|ОИЯИ|лаборатория|Центр|институт/.test(byRu);
      const end = byRu.endsWith(".") ? "" : ".";
      disc = `${p.name} ${discovered} в ${p.discoveredYear} году; ${multi ? "первооткрыватели" : "первооткрыватель"}: ${byRu}${end}`;
    }
    let iso: string;
    if (p.number === 83) iso = `У висмута нет стабильных изотопов. Его стандартная атомная масса по данным IUPAC CIAAW составляет ${p.mass} и определяется природным радиоизотопом ²⁰⁹Bi.`;
    else if (p.number === 90) iso = `У тория нет стабильных изотопов. Его стандартная атомная масса по данным CIAAW составляет ${p.mass}, а основной вклад в неё вносит природный ²³²Th.`;
    else if (p.number === 91) iso = `В ряду распада ²³⁵U образуется ²³¹Pa. Он определяет стандартную атомную массу протактиния по данным IUPAC CIAAW: ${p.mass}.`;
    else if (p.number === 92) iso = `Все изотопы урана радиоактивны. Стандартная атомная масса по данным CIAAW составляет ${p.mass} и учитывает природное соотношение ²³⁸U, ²³⁵U и ²³⁴U.`;
    else if (p.synthetic && p.number >= 95) iso = `Это искусственный элемент без стабильных изотопов. Стандартная атомная масса CIAAW не установлена; в таблице указано массовое число одного из изотопов: ${p.mass}.`;
    else if (p.synthetic) iso = `Все изотопы этого элемента радиоактивны. Стандартная атомная масса CIAAW не установлена; в таблице указано массовое число одного из изотопов: ${p.mass}.`;
    else if (p.mononuclidic) iso = `Стандартная атомная масса ${p.mass} определяется единственным природным стабильным изотопом ${p.symbol}-${p.massNumber}.`;
    else iso = `Стандартная атомная масса ${p.mass} отражает природное соотношение стабильных изотопов на Земле.`;
    return `${disc} ${iso}`;
  },
  syntheticWeightNote: (mass) => `${mass} (массовое число изотопа, стандартная атомная масса CIAAW не установлена)`,
  predictedPhaseLabel: (label) => `Предположительно: ${label.toLocaleLowerCase("ru")}`,
  countElectrons: (n) => ruPlural(n, "электрон", "электрона", "электронов"),
  discoveredFactValue: (year, by) => by ? `${year} (${ruFormatDiscoverers(by)})` : String(year),
  citationTitles: {
    pubchem: (name) => `${name}: атомные и физические свойства`,
    rsc: (name, sym) => `${name} (${sym}) – справочник Visual Elements`,
    nist: "Основные состояния и энергии ионизации нейтральных атомов",
    ciaaw: "Стандартные атомные массы химических элементов",
  },
  sourceNote: "В таблице приведены электроотрицательность по Полингу, первые энергии ионизации по данным NIST, ковалентные радиусы по работе Кордеро и соавторов и плотности по данным CRC/PubChem. Стандартные атомные массы взяты из справочника IUPAC CIAAW. Если в указанных источниках данных нет, в таблице стоит «Не установлено».",
});

export const UK_PACK = defineLocalePack({
  code: "uk",
  categories: {
    "alkali metal": "Лужний метал",
    "alkaline earth metal": "Лужноземельний метал",
    "transition metal": "Перехідний метал",
    "post-transition metal": "Постперехідний метал",
    metalloid: "Напівметал",
    nonmetal: "Активний неметал",
    halogen: "Галоген",
    "noble gas": "Благородний газ",
    lanthanide: "Лантаноїд",
    actinide: "Актиноїд",
  },
  phases: { solid: "Тверде тіло", liquid: "Рідина", gas: "Газ" },
  ui: {
    siteTitle: "ElementaLearn: Періодична система та практика з хімії",
    siteDescription: "Інтерактивна періодична система всіх 118 хімічних елементів: електронні конфігурації, порівняння властивостей, оболонки й орбіталі, тести та робочі аркуші.",
    skipToContent: "Перейти до основного вмісту",
    primaryNavLabel: "Головна навігація",
    navAllElements: "Усі елементи",
    navCompare: "Порівняння",
    navPracticeQuizzes: "Тести",
    navStudyLab: "Навчальна лабораторія",
    langSwitcherLabel: "Мова",
    footerCreditPrefix: "© 2025 Smolk Apps.",
    footerBuiltBy: "Автор:",
    footerSourcesLabel: "Довідкові джерела:",
    footerAnd: "та",
    footerSourceCode: "Початковий код",
    footerLicenseSuffix: "за ліцензією MIT.",
    footerNavLabel: "Про ElementaLearn",
    footerAbout: "Про сайт",
    footerPrivacy: "Конфіденційність",
    footerTerms: "Умови",
    breadcrumbLabel: "Навігаційний шлях",
    breadcrumbHome: "Головна",
    breadcrumbElements: "Елементи",
    homeHeroTitle: "Зрозумійте елементи. Перевірте себе на практиці.",
    homeHeroLead: "Досліджуйте всі 118 хімічних елементів, переглядайте електронні оболонки й орбіталі, порівнюйте властивості та закріплюйте знання в тестах. Ваша колода карток, нотатки й прогрес зберігаються локально на пристрої. Обліковий запис не потрібен.",
    homeExploreLabLabel: "Відкрити навчальну лабораторію",
    homeCtaQuiz: "Почати тест із п’яти запитань",
    homeCtaAtom: "Дослідити атом",
    homeCtaCompare: "Порівняти елементи",
    homeFeaturesLabel: "Способи вивчати хімію",
    homeFeature1Title: "Роздивіться будову атома",
    homeFeature1Desc: "Перемикайтеся між спрощеними електронними оболонками та орбіталями підрівнів.",
    homeFeature2Title: "Навчайтеся через практику",
    homeFeature2Desc: "Отримуйте пояснення відповідей, працюйте над помилками та друкуйте робочі аркуші.",
    homeFeature3Title: "Створіть колоду карток",
    homeFeature3Desc: "Зберігайте елементи й нотатки та експортуйте резервну копію прогресу в JSON.",
    videoEyebrow: "Елементи в русі",
    videoTitle: "Періодична таблиця, яку можна побачити й почути",
    videoLead: "Демонстрація Google DeepMind поєднує тривимірну періодичну систему з анімацією електронів і спектрами світла.",
    videoCreditPrefix: "Відео:",
    videoCreditLink: "Google DeepMind в X",
    videoCreditMiddle: "",
    videoCreditSong: "Пісня: «The Elements» Тома Лерера.",
    videoPlayLabel: "Відтворити відео",
    videoDurationMeta: "88 секунд · Google DeepMind",
    videoAriaLabel: "Відео тривимірної періодичної таблиці від Google DeepMind",
    videoFallbackPrefix: "Ваш браузер не може відтворити це відео.",
    videoWatchOnX: "Дивитися оригінал в X",
    videoStatusIdle: "Відтворіть 88-секундне відео тут.",
    videoStatusLoading: "Завантаження відео…",
    videoStatusPlaying: "Відтворюється 88-секундне відео Google DeepMind.",
    videoStatusFailed: "Не вдалося завантажити вбудоване відео. Ви можете переглянути оригінальний допис в X.",
    videoRetryLabel: "Спробувати ще раз",
    homeLookupHeading: "Знайдіть будь-який елемент",
    searchLabel: "Фільтр елементів",
    searchPlaceholder: "Фільтрувати за назвою, символом, номером або категорією…",
    searchNoMatches: "За запитом «{query}» елементів не знайдено. Натисніть Escape, щоб очистити.",
    searchShownCount: "Показано {shown} із {total} елементів",
    periodicTableAria: "Періодична система хімічних елементів",
    cellAriaTemplate: "{name}, символ {symbol}, атомний номер {number}. Відкрити подробиці.",
    legendAria: "Легенда категорій",
    panelDefaultTitle: "Елемент",
    panelElementSub: "Елемент {number}",
    panelShareAria: "Поділитися цим елементом",
    panelShareLabel: "Поділитися",
    panelShowMoreAria: "Відкрити повну сторінку елемента",
    panelShowMoreLabel: "Докладніше",
    panelCloseAria: "Закрити панель",
    panelPlaceholder: "Виберіть елемент, щоб завантажити статтю.",
    panelLoading: "Завантаження статті…",
    panelUnavailable: "Стаття недоступна. Відкрийте повну сторінку.",
    panelLoadError: "Не вдалося завантажити статтю тут. Скористайтеся кнопкою «Докладніше».",
    shareToastShared: "Поширено.",
    shareToastCopied: "Посилання скопійовано до буфера обміну.",
    shareToastUnavailable: "Поширення недоступне – скопіюйте URL з адресного рядка.",
    elementsMetaTitle: "Усі елементи",
    elementsMetaDesc: "Повний покажчик усіх 118 хімічних елементів за родинами: лужні метали, благородні гази, перехідні метали, лантаноїди, актиноїди та інші.",
    elementsHeading: "Усі 118 елементів",
    elementsLead: "Усі хімічні елементи згруповано за категоріями. Кожна назва веде на окрему сторінку зі статтею, властивостями та електронною конфігурацією.",
    elementsItemListName: "Усі хімічні елементи за категоріями",
    compareMetaTitle: "Порівняння елементів",
    compareMetaDescTemplate: "Порівняйте хімічні елементи поруч: атомна маса, категорія, група, період, електронна конфігурація, густина та відкриття. Типово: {names}.",
    compareHeading: "Порівняння елементів",
    compareLead: "Поставте два або три елементи поруч, щоб зіставити атомну масу, категорію, групу й період, електронну конфігурацію, густину та рік відкриття. Найбільше значення в кожному числовому рядку підсвічується.",
    compareFormAria: "Виберіть елементи для порівняння",
    compareSlotLabel: "Елемент {n}",
    compareOptionalSuffix: " (необов’язково)",
    compareNoneOption: "Немає",
    compareNoscriptTemplate: "Для вибору власних елементів потрібен JavaScript. Нижче наведено типове порівняння ({names}); увімкніть JavaScript, щоб вибрати будь-які зі 118 елементів.",
    compareHintTwoDifferent: "Виберіть два різні елементи для порівняння.",
    compareHintAtLeastTwo: "Виберіть щонайменше два елементи для порівняння.",
    compareBackTable: "Назад до таблиці",
    compareBrowseElements: "Усі елементи",
    elementGroupPeriodMeta: "{category} · {group} · {period}",
    elementGroupNumber: "Група {group}",
    elementPeriodNumber: "Період {period}",
    elementFBlockLabel: "f-блок",
    elementShareButton: "Поділитися",
    elementShareAria: "Поділитися: {name}",
    elementShareTextTemplate: "{name}: елемент {number}, {category}, атомна маса {mass}.",
    elementCompareNeighbours: "Порівняти із сусідами",
    elementExploreShells: "Оболонки й орбіталі",
    elementQuizOn: "Тест: {name}",
    elementBackToTable: "До таблиці",
    elementFactsCaption: "Основні властивості: {name}",
    elementSourcesHeading: "Джерела",
    elementOxygenSulfurLink: "Чому кисень і сірка мають подібні властивості?",
    elementOtherInGroup: "Інші елементи групи {group}",
    elementOtherLanthanides: "Інші лантаноїди",
    elementOtherActinides: "Інші актиноїди",
    elementNavAria: "Навігація між елементами",
    elementOgImageAltTemplate: "{name} ({symbol}), елемент {number}: комірка періодичної таблиці з ключовими даними",
    oxsBreadcrumb: "Кисень і сірка",
    oxsTitle: "Чому кисень і сірка мають подібні властивості?",
    oxsShortAnswerLabel: "Коротка відповідь.",
    oxsAnswer: "Кисень і сірка мають подібні хімічні властивості, оскільки обидва належать до 16-ї групи й містять по шість електронів на зовнішньому зайнятому рівні.",
    oxsIntroBeforeO: "Ці зовнішні електрони пояснюють особливості хімічних зв’язків і реакційної здатності. Обидва елементи мають однакову будову зовнішнього рівня, тому розташовані в одному стовпці таблиці, але в різних періодах, оскільки відрізняються кількістю електронних оболонок. ",
    oxsRscOxygen: "Довідка Королівського хімічного товариства про кисень",
    oxsIntroBetween: " та ",
    oxsRscSulfur: "довідка про сірку",
    oxsIntroAfterS: " містять дані про їхню групу, період і електронну конфігурацію в основному стані.",
    oxsConfigHeading: "Як співвідносяться їхні електронні конфігурації?",
    oxsConfigLead: "Нейтральний атом кисню має 8 електронів, а сірки – 16. Зовнішні підрівні 2s² 2p⁴ у кисню та 3s² 3p⁴ у сірки містять по шість електронів.",
    oxsTableCaption: "Нейтральні атоми в основному стані",
    oxsColProperty: "Властивість",
    oxsRowShells: "Електрони за шарами",
    oxsTrendsPara: "Униз за 16-ю групою електронегативність за Полінгом зменшується з {oEn} у кисню до {sEn} у сірки, перша енергія іонізації знижується з {oIe} до {sIe}, а ковалентний радіус зростає з {oRad} до {sRad}. Це ті самі довідкові значення, що й на сторінках елементів (електронегативність за Полінгом, перша енергія іонізації NIST, ковалентний радіус за Cordero et al.). Однакова кількість зовнішніх електронів (шість) пояснює подібність хімічних зв’язків, а різна кількість оболонок – відмінність числових значень.",
    oxsBracketPara: "Символи у квадратних дужках позначають заповнені внутрішні оболонки: [He] відповідає двом електронам, а [Ne] – десяти. Додавши ще шість зовнішніх, отримуємо повну кількість електронів нейтрального атома. Числа за шарами лише узагальнюють цей розподіл і не показують траєкторій руху електронів чи форми орбіталей.",
    oxsIdenticalHeading: "Чи означає одна група однакові властивості?",
    oxsIdenticalPara: "Ні. Належність до однієї групи підказує корисні хімічні подібності, але не робить елементи взаємозамінними. За 20 °C кисень є газом, а сірка – твердою речовиною. За даними RSC, типові ступені окиснення кисню становлять −1 і −2, а в сірки це −2, +2, +4 і +6. Однакове число зовнішніх електронів – лише відправна точка для розуміння їхньої хімії.",
    oxsTryHeading: "Спробуйте порівняти",
    oxsTryCompareLink: "Порівняти кисень і сірку поруч",
    oxsTryBetween1: ", а потім відкрийте ",
    oxsTryOxygenViews: "оболонки й орбіталі кисню",
    oxsTryBetween2: " та ",
    oxsTrySulfurViews: "моделі сірки",
    oxsTryAfter: ", переконайтеся, що загальна кількість електронів дорівнює атомному номеру, і знайдіть шість зовнішніх електронів у кожній конфігурації.",
    oxsShareButton: "Поділитися поясненням",
    oxsSourcePrefix: "Джерела: Royal Society of Chemistry, ",
    oxsSourceAnd: " та ",
    oxsSourceSuffix: ". Дані перевірено 3 листопада 2026 р.",
    aboutTitle: "Про ElementaLearn",
    aboutMetaDesc: "Дізнайтеся про можливості ElementaLearn, наукові першоджерела даних і контакти автора.",
    aboutIntroHtml: "ElementaLearn – безкоштовний довідник і навчальний інструмент із хімії від <a href=\"https://www.smolkin.org\">Майкла Смолкіна</a> (Smolk Apps). Переглядайте <a href=\"{elementsHref}\">усі 118 елементів</a>, <a href=\"{compareHref}\">порівнюйте їхні властивості</a> та користуйтеся <a href=\"{studyHref}\">навчальною лабораторією</a> зі спрощеними моделями атомів, тестами, друкованими робочими аркушами, нотатками й збереженою колодою елементів. Обліковий запис не потрібен.",
    aboutModelsHeading: "Моделі та довідкові величини",
    aboutModelsPara1Html: "Схеми електронних оболонок та орбіталей є навчальними моделями: вони не відображають атоми в реальному масштабі й не показують траєкторій руху електронів. Сторінки елементів містять посилання на першоджерела, щоб ви могли перевірити значення або дослідити тему глибше: <a href=\"https://ciaaw.org/atomic-weights.htm\">IUPAC CIAAW</a>, <a href=\"https://www.nist.gov/pml/atomic-spectra-database\">NIST</a>, <a href=\"https://pubchem.ncbi.nlm.nih.gov/periodic-table/\">PubChem</a> і <a href=\"https://periodic-table.rsc.org/\">Royal Society of Chemistry</a>.",
    aboutModelsPara2: "Завжди звіряйте важливі значення з наведеними першоджерелами та навчальними матеріалами курсу. ElementaLearn не є посібником із лабораторної безпеки, офіційним екзаменаційним ресурсом чи заміною викладача. Зазначені наукові організації не схвалюють і не підтримують цей вебсайт.",
    aboutProgressHeading: "Ваш навчальний прогрес",
    aboutProgressParaHtml: "Нотатки, історія тестів і збережені елементи залишаються локально в цьому браузері на вашому пристрої. На <a href=\"{savedHref}\">сторінці «Збережене»</a> можна експортувати резервну копію JSON та імпортувати її знову. Ознайомтеся з <a href=\"{privacyHref}\">політикою конфіденційності</a>, щоб дізнатися про різницю між локальними навчальними даними й аналітикою відвідуваності сайту.",
    aboutSourceHeading: "Початковий код і відгуки",
    aboutSourceParaHtml: "<a href=\"https://github.com/smolkapps/periodic-table-seo-element-pages\">Початковий код</a> відкритий за ліцензією MIT. Щоб повідомити про помилку або запропонувати зміни, напишіть на <a href=\"mailto:michael@smolkin.org\">michael@smolkin.org</a>. Укажіть сторінку чи елемент, а для фактичних виправлень – джерело, на яке ви посилаєтеся.",
    legalGoverningBannerHtml: 'Цей переклад надано для зручності. У разі розбіжностей переважну силу має <a href="{englishHref}">оригінальна англійська версія</a>.',
    privacyTitle: "Політика конфіденційності",
    privacyMetaDesc: "Як ElementaLearn зберігає навчальні дані в браузері, вимірює відвідуваність сайту й обробляє додаткове зовнішнє відео та довідкові посилання.",
    privacyUpdated: "Останнє оновлення: 11 листопада 2026 р.",
    privacyLocalHeading: "Навчальні дані на вашому пристрої",
    privacyLocalPara1: "ElementaLearn не вимагає учнівського облікового запису, імені, електронної адреси, дати народження чи назви закладу освіти. Ваші збережені елементи, позначки засвоєння, нотатки й історія тестів зберігаються лише в цьому браузері на вашому пристрої. Навчальний застосунок не завантажує цей прогрес у хмарний профіль. Вебаналітика сайту відокремлена від ваших навчальних записів.",
    privacyLocalPara2Html: "Скористайтеся функцією <a href=\"{savedHref}\">експорту JSON на сторінці «Збережене»</a>, щоб зберегти резервну копію або перенести прогрес до іншого браузера. Імпорт резервної копії виконується лише за вашою ініціативою. Ви можете вилучити окремі збережені елементи в застосунку або очистити дані цього сайту в налаштуваннях браузера, щоб видалити локальний прогрес. Smolk Apps не може відновити очищені дані браузера.",
    privacyAnalyticsHeading: "Вебаналітика та доставка контенту",
    privacyAnalyticsPara1: "Довідковий сайт використовує Umami для обліку відвідувань сторінок, джерел переходів і дій на кшталт відкриття елемента чи початку тесту. Доставку контенту, захист і вимірювання швидкодії забезпечує Cloudflare. Ці сервіси отримують технічні відомості, необхідні для вебзапитів, зокрема запитуваний URL, IP-адресу та дані браузера. Отже, цей сайт не слід розглядати як ресурс без аналітики чи сторонніх запитів.",
    privacyAnalyticsPara2Html: "Навчальні нотатки, збережені колоди та записи відповідей на тести не включаються до налаштованих подій аналітики сайту. Докладніше про ці сервіси читайте в <a href=\"https://umami.is/privacy\">інформації про конфіденційність Umami</a> та <a href=\"https://www.cloudflare.com/privacypolicy/\">політиці конфіденційності Cloudflare</a>.",
    privacyExternalHeading: "Додаткове відео та зовнішні посилання",
    privacyExternalPara: "Відтворення відео на головній сторінці завантажує медіафайли з X/Twitter. Цей постачальник отримує запити на завантаження медіа та застосовує власну політику. Перегляд відео не є обов’язковим для користування ElementaLearn. Перехід за посиланнями на наукові джерела, початковий код або сайт автора веде на сторонні вебсайти з власними політиками конфіденційності.",
    privacyClassroomHeading: "Використання в класі та запитання",
    privacyClassroomParaHtml: "Учителі й учні можуть користуватися загальнодоступними інструментами без створення облікових записів. Ця сторінка не заявляє про сертифікацію за жодним шкільним стандартом конфіденційності; перед використанням у навчальному закладі перевірте відповідні вимоги вашої школи. Із запитаннями звертайтеся на <a href=\"mailto:michael@smolkin.org\">michael@smolkin.org</a>.",
    termsTitle: "Умови використання",
    termsMetaDesc: "Навчальне використання, обмеження хімічних моделей, локальні резервні копії та ліцензія MIT.",
    termsUpdated: "Останнє оновлення: 11 листопада 2026 р.",
    termsEduHeading: "Освітнє призначення",
    termsEduPara: "ElementaLearn є безкоштовним навчальним помічником для вивчення періодичної системи. Він не замінює підручник, лабораторний практикум, викладача чи офіційні екзаменаційні матеріали. Звіряйте значення, важливі для завдання, досліду або рішень щодо безпеки, за першоджерелами.",
    termsDataHeading: "Довідкові дані та моделі",
    termsDataPara: "Сторінки елементів узагальнюють опубліковану довідкову інформацію та містять посилання на джерела. Наведені величини є довідковими даними, а не сертифікованими вимірюваннями; відсутні або експериментально не встановлені властивості можуть бути недоступними. Спрощені схеми оболонок і підрівнів не показують траєкторій електронів чи атомів у реальному масштабі. Результат тесту відображає лише конкретне тренування й не є кваліфікацією або незалежним оцінюванням засвоєння курсу.",
    termsBackupsHeading: "Прогрес і резервні копії",
    termsBackupsParaHtml: "Навчальний прогрес зберігається в браузері на вашому пристрої. Скористайтеся функцією <a href=\"{savedHref}\">експорту JSON на сторінці «Збережене»</a> перед очищенням даних браузера або зміною пристрою. Smolk Apps не може відновити прогрес, який було видалено або втрачено на вашому пристрої.",
    termsSourceHeading: "Початковий код і авторство",
    termsSourceParaHtml: "<a href=\"https://github.com/smolkapps/periodic-table-seo-element-pages\">Початковий код ElementaLearn</a> доступний за <a href=\"https://github.com/smolkapps/periodic-table-seo-element-pages/blob/main/LICENSE\">ліцензією MIT</a>, яка регулює його повторне використання. На довідкові матеріали за посиланнями та стороннє відео поширюються умови їхніх правовласників. Не припускайте схвалення з боку довідкових організацій чи інших правовласників.",
    termsWarrantyHeading: "Відмова від гарантій",
    termsWarrantyPara: "ElementaLearn надається «як є», без гарантій повноти, безпомилковості чи придатності для конкретної мети. Умови щодо гарантій і відповідальності також містяться в ліцензії на початковий код.",
    termsContactHeading: "Контакти",
    termsContactParaHtml: 'Запитання та виправлення надсилайте на <a href="mailto:michael@smolkin.org">michael@smolkin.org</a>. Див. також <a href="{privacyHref}">політику конфіденційності</a>.',
    notFoundTitle: "Елемент не знайдено",
    notFoundMetaDesc: "Цієї сторінки не існує. Поверніться до періодичної таблиці.",
    notFoundHeading: "404: Поза таблицею",
    notFoundBody: "Цього елемента або сторінки не існує – можливо, його ще не синтезовано.",
    llmsOverview: "ElementaLearn (https://elementalearn.com/, також Elementa) – безкоштовна інтерактивна періодична система з відкритим кодом, перевіреними довідковими сторінками для всіх 118 елементів IUPAC та браузерною навчальною лабораторією з підтримкою офлайн-роботи.",
    llmsCoreHeading: "Основні розділи та інтерактивні інструменти",
    llmsSectionTableDesc: "Фільтрування всіх 118 елементів за назвою, символом, атомним номером або родиною.",
    llmsSectionElementsDesc: "Повний покажчик усіх 118 елементів за категоріями.",
    llmsSectionCompareDesc: "Порівняння електронної конфігурації, електронегативності, радіуса, енергії іонізації та густини.",
    llmsSectionStudyDesc: "Візуалізатор оболонок Бора й орбіталей, тести з періодичних закономірностей, картки та друковані аркуші.",
    llmsSectionQuizDesc: "Миттєвий тест на 5 запитань із періодичних закономірностей без реєстрації.",
    llmsSectionOxsDesc: "Порівняльний посібник із кисню (O, Z=8) та сірки (S, Z=16) у 16-й групі.",
    llmsSectionAboutDesc: "Методологія та першоджерела (IUPAC CIAAW, NIST, PubChem і RSC).",
    llmsFaqHeading: "Поширені запитання з хімії на Elementa",
    llmsFaqQ1: "Як змінюються періодичні властивості вздовж періоду та згори донизу в групі?",
    llmsFaqA1: "Зліва направо в періоді зростання ефективного заряду ядра стягує валентну оболонку до ядра (зменшується атомний радіус, зазвичай зростають перша енергія іонізації та електронегативність за Полінгом). Униз за групою додавання нових електронних шарів збільшує атомний радіус і посилює екранування валентних електронів.",
    llmsFaqQ2: "Чому хром (Z=24) і мідь (Z=29) мають аномальні електронні конфігурації?",
    llmsFaqA2: "Хром (`[Ar] 3d5 4s1`) і мідь (`[Ar] 3d10 4s1`) переносять один 4s-електрон на 3d-підрівень задля обмінної стабілізації наполовину (`d5`) або повністю (`d10`) заповненого підрівня.",
    llmsFaqQ3: "Які елементи не мають стандартної атомної маси CIAAW?",
    llmsFaqA3: "Технецій (Z=43), прометій (Z=61) та всі елементи від полонію (Z=84) і вище, окрім торію (Z=90), протактинію (Z=91) й урану (Z=92), не мають стандартної земної атомної маси й подаються за масовим числом характерного радіоізотопу.",
    llmsElementsHeading: "Усі 118 довідкових сторінок елементів за категоріями",
  },
  factLabels: {
    atomicNumber: "Атомний номер",
    symbol: "Хімічний символ",
    standardAtomicWeight: "Стандартна атомна маса",
    atomicMass: "Атомна маса",
    category: "Категорія",
    group: "Група",
    period: "Період",
    electronConfiguration: "Електронна конфігурація",
    highestOccupiedShell: "Зовнішній зайнятий рівень",
    phaseAtStp: "Агрегатний стан (станд. умови)",
    densityAtStp: "Густина (станд. умови)",
    paulingElectronegativity: "Електронегативність за Полінгом",
    firstIonizationEnergy: "Перша енергія іонізації",
    covalentRadius: "Ковалентний радіус",
    discovered: "Відкриття",
    notability: "Особливості",
  },
  notEstablished: "Не встановлено",
  antiquity: "Давні часи",
  sectionHeadings: [
    "Місце в періодичній системі",
    "Електронна конфігурація та закономірності",
    "Історія відкриття та ізотопи",
  ],
  pageTitle: (name, sym) => `${name} (${sym}): електронна конфігурація, властивості й тест`,
  metaEnPart: (v) => `електронегативність ${v}`,
  metaIePart: (v) => `енергія іонізації ${v}`,
  metaFull: ({ name, symbol, cfg, enPart, iePart }) =>
    `${[`${name} (${symbol}): конфігурація ${cfg}`, enPart, iePart].filter(Boolean).join(", ")}.`,
  metaShort: (name, sym, cfg) => `${name} (${sym}): конфігурація ${cfg}.`,
  summary: (name, hl) => `${name} – це ${hl}.`,
  placeBody: (p) => {
    const phaseMap = { solid: "тверда речовина", liquid: "рідина", gas: "газ" } as const;
    const placed = UK_FEM.has(p.symbol) ? "розташована" : UK_NEUT.has(p.symbol) ? "розташоване" : "розташований";
    const placedCap = UK_FEM.has(p.symbol) ? "Розташована" : UK_NEUT.has(p.symbol) ? "Розташоване" : "Розташований";
    const phaseSent = p.isPredictedPhase
      ? `У таблиці зазначено стан: ${p.phaseLabel.toLocaleLowerCase("uk")}. Для елементів з атомним номером 104 і вище це теоретичний прогноз, оскільки їх отримують лише по кілька атомів.`
      : `За стандартних умов це ${phaseMap[p.phase]}.`;
    const neigh =
      p.prev && p.next
        ? `За зростанням атомного номера ${placed} після елемента ${p.prev.name.toLocaleLowerCase("uk")} (${p.prev.symbol}) і перед елементом ${p.next.name.toLocaleLowerCase("uk")} (${p.next.symbol}).`
        : p.next
          ? `Це перший елемент таблиці, за яким одразу йде ${p.next.name.toLocaleLowerCase("uk")} (${p.next.symbol}).`
          : p.prev
            ? `${placedCap} після елемента ${p.prev.name.toLocaleLowerCase("uk")} (${p.prev.symbol}) і є найважчим із синтезованих нині елементів.`
            : "";
    return p.group !== null
      ? `${p.name} – ${p.categoryLower} ${p.group}-ї групи, ${p.period}-го періоду. ${phaseSent} ${neigh}`
      : `${p.name} – ${p.categoryLower} ${p.period}-го періоду; належить до f-блоку без номера групи у 18-стовпцевій таблиці. ${phaseSent} ${neigh}`;
  },
  structureBody: (p) => {
    const pCnt = slavicPlural(p.number, "протон", "протони", "протонів");
    const eCnt = slavicPlural(p.number, "електрон", "електрони", "електронів");
    const outCnt = slavicPlural(p.outerElectrons, "електрон", "електрони", "електронів");
    const trends = [
      p.electronegativity !== null ? `електронегативність за Полінгом ${p.electronegativity}` : "електронегативність за Полінгом не встановлена",
      p.ionizationEnergy !== null ? `перша енергія іонізації ${p.ionizationEnergy}` : "перша енергія іонізації не виміряна",
      p.covalentRadius !== null ? `ковалентний радіус ${p.covalentRadius}` : "ковалентний радіус не встановлений",
    ].join("; ");
    return [
      `Нейтральний атом елемента ${p.name.toLocaleLowerCase("uk")} містить ${pCnt} та ${eCnt}. Електронна конфігурація основного стану – ${p.electronConfig}, а зовнішній зайнятий рівень налічує ${outCnt}.`,
      p.aufbauNote,
      `Довідкові періодичні величини: ${trends}.`,
    ].filter(Boolean).join(" ");
  },
  discoveryBody: (p) => {
    const known = UK_FEM.has(p.symbol) ? "відома" : UK_NEUT.has(p.symbol) ? "відоме" : "відомий";
    const disc = p.discoveredBy === "Ancient" || p.discoveredYear === null
      ? `${p.name} ${known} людству з давніх часів.`
      : `${p.symbol === "Pt" ? "Платину" : p.name} відкрито ${p.discoveredYear} року (${p.discoveredBy}).`;
    let iso: string;
    if (p.number === 83) iso = `Хоча стабільних ізотопів немає, первинний ²⁰⁹Bi трапляється в земній корі, і IUPAC CIAAW визначає стандартну атомну масу ${p.mass}.`;
    else if (p.number === 90) iso = `Попри відсутність стабільних ізотопів, первинний ²³²Th поширений у земній корі зі стандартною атомною масою CIAAW ${p.mass}.`;
    else if (p.number === 91) iso = `Стабільних ізотопів немає, але природний ²³¹Pa у ланцюгах розпаду ²³⁵U дає стандартну атомну масу CIAAW ${p.mass}.`;
    else if (p.number === 92) iso = `Попри радіоактивність усіх ізотопів, природні ²³⁸U, ²³⁵U та ²³⁴U формують стандартну атомну масу CIAAW ${p.mass}.`;
    else if (p.synthetic && p.number >= 95) iso = `${p.name} – штучний елемент без стабільних ізотопів; CIAAW не встановлює стандартної атомної маси, а ${p.mass} є опорним масовим числом.`;
    else if (p.synthetic) iso = `Усі ізотопи цього елемента радіоактивні; стандартну атомну масу CIAAW не встановлено, а ${p.mass} вказує опорне масове число.`;
    else if (p.mononuclidic) iso = `Стандартна атомна маса ${p.mass} походить від єдиного природного стабільного ізотопу ${p.symbol}-${p.massNumber}.`;
    else iso = `Стандартна атомна маса ${p.mass} відображає природну суміш ізотопів на Землі.`;
    return `${disc} ${iso}`;
  },
  syntheticWeightNote: (mass) => `${mass} (опорне масове число, без маси CIAAW)`,
  predictedPhaseLabel: (label) => `${label} (прогноз)`,
  countElectrons: (n) => slavicPlural(n, "електрон", "електрони", "електронів"),
  discoveredFactValue: (year, by) => by ? `${year} (${by})` : String(year),
  citationTitles: {
    pubchem: (name) => `${name}: атомні та фізичні властивості`,
    rsc: (name, sym) => `${name} (${sym}) – довідник Visual Elements`,
    nist: "Основні рівні та енергії іонізації нейтральних атомів",
    ciaaw: "Стандартні атомні маси хімічних елементів",
  },
  sourceNote: "Періодичні величини охоплюють електронегативність за Полінгом, перші енергії іонізації NIST, ковалентні радіуси Cordero et al. та густини CRC/PubChem. Стандартні атомні маси подано за IUPAC CIAAW. Якщо величина відсутня в цих даних, у таблиці зазначено «Не встановлено».",
});

export const PL_PACK = defineLocalePack({
  code: "pl",
  categories: {
    "alkali metal": "Litowiec",
    "alkaline earth metal": "Berylowiec",
    "transition metal": "Metal przejściowy",
    "post-transition metal": "Metal bloku p",
    metalloid: "Półmetal",
    nonmetal: "Niemetal reaktywny",
    halogen: "Fluorowiec",
    "noble gas": "Gaz szlachetny",
    lanthanide: "Lantanowiec",
    actinide: "Aktynowiec",
  },
  phases: { solid: "Ciało stałe", liquid: "Ciecz", gas: "Gaz" },
  ui: {
    siteTitle: "ElementaLearn: układ okresowy i ćwiczenia z chemii",
    siteDescription: "Interaktywny układ okresowy wszystkich 118 pierwiastków chemicznych: konfiguracje elektronowe, porównania, powłoki i orbitale, quizy oraz karty pracy do druku.",
    skipToContent: "Przejdź do treści",
    primaryNavLabel: "Nawigacja główna",
    navAllElements: "Wszystkie pierwiastki",
    navCompare: "Porównaj",
    navPracticeQuizzes: "Quizy",
    navStudyLab: "Strefa nauki",
    langSwitcherLabel: "Język",
    footerCreditPrefix: "© 2025 Smolk Apps.",
    footerBuiltBy: "Autor:",
    footerSourcesLabel: "Źródła danych:",
    footerAnd: "oraz",
    footerSourceCode: "Kod źródłowy",
    footerLicenseSuffix: "na licencji MIT.",
    footerNavLabel: "O serwisie ElementaLearn",
    footerAbout: "O serwisie",
    footerPrivacy: "Prywatność",
    footerTerms: "Warunki",
    breadcrumbLabel: "Ścieżka nawigacji",
    breadcrumbHome: "Strona główna",
    breadcrumbElements: "Pierwiastki",
    homeHeroTitle: "Zrozum pierwiastki. Sprawdź swoją wiedzę.",
    homeHeroLead: "Poznaj wszystkie 118 pierwiastków chemicznych, zobacz powłoki elektronowe i orbitale, porównuj właściwości i ćwicz w quizach. Zapisane pierwiastki, notatki i postępy zostają lokalnie na Twoim urządzeniu – bez zakładania konta.",
    homeExploreLabLabel: "Otwórz strefę nauki",
    homeCtaQuiz: "Rozpocznij quiz (5 pytań)",
    homeCtaAtom: "Zbadaj model atomu",
    homeCtaCompare: "Porównaj pierwiastki",
    homeFeaturesLabel: "Sposoby nauki chemii",
    homeFeature1Title: "Zobacz budowę atomu",
    homeFeature1Desc: "Przełączaj widok między uproszczonymi powłokami elektronowymi a orbitalami podpowłok.",
    homeFeature2Title: "Ucz się przez praktykę",
    homeFeature2Desc: "Sprawdzaj wyjaśnienia odpowiedzi, utrwalaj pomylone pierwiastki i drukuj karty pracy.",
    homeFeature3Title: "Zbuduj talię fiszek",
    homeFeature3Desc: "Zapisuj pierwiastki i notatki oraz eksportuj kopię zapasową JSON.",
    videoEyebrow: "Pierwiastki w ruchu",
    videoTitle: "Układ okresowy, który zobaczysz i usłyszysz",
    videoLead: "Prezentacja Google DeepMind łączy trójwymiarowy układ okresowy z animacjami elektronów i widmami świetlnymi.",
    videoCreditPrefix: "Wideo:",
    videoCreditLink: "Google DeepMind w serwisie X",
    videoCreditMiddle: "",
    videoCreditSong: "Utwór: „The Elements” Toma Lehrera.",
    videoPlayLabel: "Odtwórz wideo",
    videoDurationMeta: "88 sekund · Google DeepMind",
    videoAriaLabel: "Wideo z trójwymiarowym układem okresowym od Google DeepMind",
    videoFallbackPrefix: "Twoja przeglądarka nie obsługuje tego wideo.",
    videoWatchOnX: "Obejrzyj oryginał na X",
    videoStatusIdle: "Odtwórz 88-sekundowe wideo na tej stronie.",
    videoStatusLoading: "Ładowanie wideo…",
    videoStatusPlaying: "Odtwarzanie 88-sekundowego wideo Google DeepMind.",
    videoStatusFailed: "Nie udało się załadować osadzonego wideo. Możesz otworzyć oryginalny wpis na X.",
    videoRetryLabel: "Spróbuj ponownie",
    homeLookupHeading: "Wyszukaj dowolny pierwiastek",
    searchLabel: "Filtruj pierwiastki",
    searchPlaceholder: "Filtruj według nazwy, symbolu, liczby atomowej lub kategorii…",
    searchNoMatches: "Brak pierwiastków pasujących do „{query}”. Naciśnij Escape, aby wyczyścić.",
    searchShownCount: "Wyświetlono {shown} z {total} pierwiastków",
    periodicTableAria: "Układ okresowy pierwiastków",
    cellAriaTemplate: "{name}, symbol {symbol}, liczba atomowa {number}. Otwórz szczegóły.",
    legendAria: "Legenda kategorii",
    panelDefaultTitle: "Pierwiastek",
    panelElementSub: "Pierwiastek nr {number}",
    panelShareAria: "Udostępnij ten pierwiastek",
    panelShareLabel: "Udostępnij",
    panelShowMoreAria: "Otwórz pełną kartę pierwiastka",
    panelShowMoreLabel: "Pełna karta",
    panelCloseAria: "Zamknij panel",
    panelPlaceholder: "Wybierz pierwiastek, aby wczytać opis.",
    panelLoading: "Wczytywanie opisu…",
    panelUnavailable: "Opis niedostępny. Otwórz pełną kartę.",
    panelLoadError: "Nie udało się wczytać opisu w panelu. Użyj przycisku „Pełna karta”.",
    shareToastShared: "Udostępniono.",
    shareToastCopied: "Skopiowano link do schowka.",
    shareToastUnavailable: "Udostępnianie niedostępne – skopiuj adres z paska przeglądarki.",
    elementsMetaTitle: "Wszystkie pierwiastki",
    elementsMetaDesc: "Kompletny spis wszystkich 118 pierwiastków chemicznych pogrupowanych według kategorii: litowce, gazy szlachetne, metale przejściowe, lantanowce, aktynowce i inne.",
    elementsHeading: "Wszystkie 118 pierwiastków",
    elementsLead: "Wszystkie pierwiastki pogrupowane według kategorii – każda nazwa prowadzi do osobnej karty z właściwościami i konfiguracją elektronową.",
    elementsItemListName: "Wszystkie pierwiastki chemiczne według kategorii",
    compareMetaTitle: "Porównaj pierwiastki",
    compareMetaDescTemplate: "Porównaj pierwiastki chemiczne: masa atomowa, kategoria, grupa, okres, konfiguracja elektronowa, gęstość i rok odkrycia. Domyślnie: {names}.",
    compareHeading: "Porównaj pierwiastki",
    compareLead: "Zestaw dwa lub trzy pierwiastki i porównaj masę atomową, kategorię, grupę i okres, konfigurację elektronową, gęstość oraz rok odkrycia. Największa wartość w każdym wierszu liczbowym jest wyróżniona.",
    compareFormAria: "Wybierz pierwiastki do porównania",
    compareSlotLabel: "Pierwiastek {n}",
    compareOptionalSuffix: " (opcjonalnie)",
    compareNoneOption: "Brak",
    compareNoscriptTemplate: "Własny wybór wymaga obsługi JavaScript. Poniżej widoczne jest zestawienie domyślne ({names}).",
    compareHintTwoDifferent: "Wybierz dwa różne pierwiastki do porównania.",
    compareHintAtLeastTwo: "Wybierz co najmniej dwa pierwiastki do porównania.",
    compareBackTable: "Powrót do układu",
    compareBrowseElements: "Przeglądaj wszystkie pierwiastki",
    elementGroupPeriodMeta: "{category} · {group} · {period}",
    elementGroupNumber: "Grupa {group}",
    elementPeriodNumber: "Okres {period}",
    elementFBlockLabel: "Blok f",
    elementShareButton: "Udostępnij",
    elementShareAria: "Udostępnij: {name}",
    elementShareTextTemplate: "{name}: pierwiastek nr {number}, {category}, masa atomowa {mass}.",
    elementCompareNeighbours: "Porównaj z sąsiadami",
    elementExploreShells: "Powłoki i orbitale",
    elementQuizOn: "Quiz: {name}",
    elementBackToTable: "Powrót do układu",
    elementFactsCaption: "Kluczowe właściwości: {name}",
    elementSourcesHeading: "Źródła",
    elementOxygenSulfurLink: "Dlaczego tlen i siarka mają podobne właściwości?",
    elementOtherInGroup: "Inne pierwiastki w grupie {group}",
    elementOtherLanthanides: "Inne lantanowce",
    elementOtherActinides: "Inne aktynowce",
    elementNavAria: "Nawigacja po pierwiastkach",
    elementOgImageAltTemplate: "{name} ({symbol}), pierwiastek nr {number}: kafelek układu okresowego z najważniejszymi danymi",
    oxsBreadcrumb: "Tlen i siarka",
    oxsTitle: "Dlaczego tlen i siarka mają podobne właściwości?",
    oxsShortAnswerLabel: "Krótka odpowiedź.",
    oxsAnswer: "Tlen i siarka wykazują zbliżone właściwości chemiczne, ponieważ oba pierwiastki leżą w 16. grupie i mają po sześć elektronów na ostatniej obsadzonej powłoce.",
    oxsIntroBeforeO: "Te elektrony walencyjne tłumaczą podobieństwa w tworzeniu wiązań i reaktywności. Oba pierwiastki zajmują tę samą kolumnę, lecz różnią się liczbą powłok. ",
    oxsRscOxygen: "Opracowanie Royal Society of Chemistry o tlenie",
    oxsIntroBetween: " oraz ",
    oxsRscSulfur: "opracowanie o siarce",
    oxsIntroAfterS: " podają ich grupę, okres i konfigurację elektronową w stanie podstawowym.",
    oxsConfigHeading: "Jak porównać ich konfiguracje elektronowe?",
    oxsConfigLead: "Obojętny atom tlenu ma 8 elektronów, a siarki – 16. Zarówno 2s² 2p⁴ tlenu, jak i 3s² 3p⁴ siarki zawierają po sześć elektronów zewnętrznych.",
    oxsTableCaption: "Atomy obojętne w stanie podstawowym",
    oxsColProperty: "Właściwość",
    oxsRowShells: "Elektrony na powłokach",
    oxsTrendsPara: "W dół 16. grupy elektroujemność Paulinga maleje z {oEn} do {sEn}, pierwsza energia jonizacji spada z {oIe} do {sIe}, natomiast promień kowalencyjny rośnie z {oRad} do {sRad}.",
    oxsBracketPara: "Symbole w nawiasach kwadratowych oznaczają zamknięte powłoki wewnętrzne: [He] to dwa elektrony, a [Ne] – dziesięć.",
    oxsIdenticalHeading: "Czy ta sama grupa oznacza identyczne właściwości?",
    oxsIdenticalPara: "Nie. W temperaturze 20 °C tlen jest gazem, a siarka – ciałem stałym. Typowe stopnie utlenienia tlenu wynoszą −1 i −2, podczas gdy u siarki są to −2, +2, +4 i +6.",
    oxsTryHeading: "Wypróbuj porównanie",
    oxsTryCompareLink: "Porównaj tlen i siarkę obok siebie",
    oxsTryBetween1: ", a następnie otwórz ",
    oxsTryOxygenViews: "widok powłok i orbitali tlenu",
    oxsTryBetween2: " oraz ",
    oxsTrySulfurViews: "widok siarki",
    oxsTryAfter: ", aby odnaleźć sześć elektronów walencyjnych.",
    oxsShareButton: "Udostępnij wyjaśnienie",
    oxsSourcePrefix: "Źródła: Royal Society of Chemistry, ",
    oxsSourceAnd: " i ",
    oxsSourceSuffix: ". Tabele sprawdzono 3 listopada 2026 r.",
    aboutTitle: "O serwisie ElementaLearn",
    aboutMetaDesc: "Dowiedz się, co oferuje ElementaLearn, skąd pochodzą dane referencyjne i jak skontaktować się z autorem.",
    aboutIntroHtml: "ElementaLearn to bezpłatne kompendium i narzędzie do nauki chemii stworzone przez <a href=\"https://www.smolkin.org\">Michaela Smolkina</a> (Smolk Apps). Przeglądaj <a href=\"{elementsHref}\">wszystkie 118 pierwiastków</a>, <a href=\"{compareHref}\">porównuj właściwości</a> i korzystaj ze <a href=\"{studyHref}\">strefy nauki</a> z uproszczonymi schematami atomów, quizami, kartami pracy do druku, notatkami oraz zapisaną talią fiszek – bez zakładania konta.",
    aboutModelsHeading: "Modele dydaktyczne i wartości referencyjne",
    aboutModelsPara1Html: "Schematy powłok elektronowych i orbitali są modelami dydaktycznymi – nie odwzorowują rzeczywistej skali atomów ani torów ruchu elektronów. Karty pierwiastków odsyłają do źródeł pierwotnych: <a href=\"https://ciaaw.org/atomic-weights.htm\">IUPAC CIAAW</a>, <a href=\"https://www.nist.gov/pml/atomic-spectra-database\">NIST</a>, <a href=\"https://pubchem.ncbi.nlm.nih.gov/periodic-table/\">PubChem</a> i <a href=\"https://periodic-table.rsc.org/\">Royal Society of Chemistry</a>.",
    aboutModelsPara2: "Kluczowe wartości weryfikuj w cytowanych źródłach i materiałach dydaktycznych. ElementaLearn nie jest poradnikiem BHP w laboratorium, oficjalnym materiałem egzaminacyjnym ani zamiennikiem nauczyciela. Wymienione instytucje naukowe nie firmują tej witryny.",
    aboutProgressHeading: "Twoje postępy w nauce",
    aboutProgressParaHtml: "Notatki, historia quizów i zapisane pierwiastki pozostają lokalnie w tej przeglądarce na Twoim urządzeniu. Na <a href=\"{savedHref}\">stronie „Zapisane”</a> możesz wyeksportować i ponownie zaimportować kopię zapasową JSON. Szczegóły na temat różnicy między lokalnymi danymi nauki a statystykami witryny znajdziesz w <a href=\"{privacyHref}\">polityce prywatności</a>.",
    aboutSourceHeading: "Kod źródłowy i uwagi",
    aboutSourceParaHtml: "<a href=\"https://github.com/smolkapps/periodic-table-seo-element-pages\">Kod źródłowy</a> jest dostępny na licencji MIT. Błędy i propozycje zmian zgłaszaj na adres <a href=\"mailto:michael@smolkin.org\">michael@smolkin.org</a>, podając stronę lub pierwiastek oraz źródło przy poprawkach merytorycznych.",
    legalGoverningBannerHtml: 'To tłumaczenie udostępniono dla wygody użytkowników. W razie rozbieżności wiążąca jest <a href="{englishHref}">oryginalna wersja angielska</a>.',
    privacyTitle: "Polityka prywatności",
    privacyMetaDesc: "Jak ElementaLearn przechowuje dane nauki w przeglądarce, mierzy ruch na stronie i obsługuje linki zewnętrzne.",
    privacyUpdated: "Ostatnia aktualizacja: 11 listopada 2026 r.",
    privacyLocalHeading: "Dane nauki na Twoim urządzeniu",
    privacyLocalPara1: "ElementaLearn nie wymaga konta ucznia, imienia, adresu e-mail, daty urodzenia ani nazwy szkoły. Zapisane pierwiastki, oznaczenia opanowania materiału, notatki i historia quizów są przechowywane wyłącznie lokalnie w tej przeglądarce na Twoim urządzeniu i nie są wysyłane do żadnego profilu w chmurze. Analityka witryny jest oddzielona od Twoich danych z nauki.",
    privacyLocalPara2Html: "Użyj opcji <a href=\"{savedHref}\">Eksportuj JSON na stronie „Zapisane”</a>, aby zachować kopię zapasową lub przenieść postępy do innej przeglądarki. Import kopii odbywa się wyłącznie na Twoje żądanie. Pojedyncze pozycje usuniesz w aplikacji, a wszystkie lokalne postępy – czyszcząc dane tej witryny w ustawieniach przeglądarki. Smolk Apps nie może odzyskać wyczyszczonych danych przeglądarki.",
    privacyAnalyticsHeading: "Analityka i dostarczanie treści",
    privacyAnalyticsPara1: "Witryna korzysta z Umami do pomiaru odwiedzin, źródeł ruchu i zdarzeń (takich jak otwarcie pierwiastka czy rozpoczęcie ćwiczeń) oraz z Cloudflare do dostarczania treści, ochrony i pomiaru wydajności. Usługi te otrzymują dane techniczne niezbędne do obsługi żądań sieciowych, m.in. adres URL, adres IP i informacje o przeglądarce. Nie należy więc traktować tej witryny jako strony całkowicie pozbawionej analityki lub zapytań do podmiotów trzecich.",
    privacyAnalyticsPara2Html: "Notatki z nauki, zapisane talie fiszek ani odpowiedzi z quizów nie trafiają do zdarzeń analitycznych witryny. Więcej informacji znajdziesz w politykach prywatności <a href=\"https://umami.is/privacy\">Umami</a> i <a href=\"https://www.cloudflare.com/privacypolicy/\">Cloudflare</a>.",
    privacyExternalHeading: "Opcjonalne wideo i linki zewnętrzne",
    privacyExternalPara: "Odtworzenie wideo na stronie głównej pobiera multimedia z serwisu X/Twitter, który przetwarza te żądania według własnych zasad. Wideo nie jest wymagane do korzystania z ElementaLearn. Kliknięcie linków do źródeł naukowych, kodu źródłowego lub strony autora przenosi na zewnętrzne witryny z własnymi politykami prywatności.",
    privacyClassroomHeading: "Użytek szkolny i pytania",
    privacyClassroomParaHtml: "Nauczyciele i uczniowie mogą korzystać z ogólnodostępnych narzędzi bez zakładania kont. Niniejsza strona nie oznacza certyfikacji w zakresie szkolnych standardów prywatności – przed użyciem na zajęciach sprawdź wymagania swojej szkoły. Pytania kieruj na adres <a href=\"mailto:michael@smolkin.org\">michael@smolkin.org</a>.",
    termsTitle: "Warunki korzystania",
    termsMetaDesc: "Zasady użytku edukacyjnego, ograniczenia modeli chemicznych, lokalne kopie zapasowe i licencja MIT.",
    termsUpdated: "Ostatnia aktualizacja: 11 listopada 2026 r.",
    termsEduHeading: "Użytek edukacyjny",
    termsEduPara: "ElementaLearn to bezpłatna pomoc do nauki układu okresowego. Nie zastępuje podręcznika, instrukcji laboratoryjnej, nauczyciela ani oficjalnych materiałów egzaminacyjnych. Wartości istotne dla zadania, doświadczenia lub decyzji związanych z bezpieczeństwem zawsze weryfikuj w źródłach pierwotnych.",
    termsDataHeading: "Dane referencyjne i modele",
    termsDataPara: "Karty pierwiastków gromadzą opublikowane dane referencyjne i odsyłają do źródeł – wartości te nie stanowią certyfikowanych pomiarów, a właściwości nieustalone eksperymentalnie mogą być niedostępne. Uproszczone schematy powłok i podpowłok nie przedstawiają torów elektronów ani rzeczywistej skali atomów. Wynik quizu dotyczy wyłącznie danej sesji ćwiczeń i nie stanowi certyfikatu ani niezależnej oceny opanowania materiału.",
    termsBackupsHeading: "Postępy i kopie zapasowe",
    termsBackupsParaHtml: "Postępy w nauce są zapisywane lokalnie w przeglądarce na Twoim urządzeniu. Przed wyczyszczeniem danych przeglądarki lub zmianą urządzenia skorzystaj z opcji <a href=\"{savedHref}\">Eksportuj JSON na stronie „Zapisane”</a>. Smolk Apps nie może odzyskać postępów usuniętych lub utraconych z Twojego urządzenia.",
    termsSourceHeading: "Kod źródłowy i autorstwo",
    termsSourceParaHtml: "<a href=\"https://github.com/smolkapps/periodic-table-seo-element-pages\">Kod źródłowy ElementaLearn</a> jest dostępny na <a href=\"https://github.com/smolkapps/periodic-table-seo-element-pages/blob/main/LICENSE\">licencji MIT</a>, która reguluje jego ponowne wykorzystanie. Podlinkowane materiały źródłowe oraz wideo podmiotów trzecich podlegają warunkom ich właścicieli. Nie sugeruj poparcia ze strony instytucji źródłowych ani innych uprawnionych podmiotów.",
    termsWarrantyHeading: "Brak gwarancji",
    termsWarrantyPara: "ElementaLearn jest udostępniany w stanie „tak jak jest”, bez gwarancji kompletności, bezbłędności ani przydatności do określonego celu. Warunki dotyczące gwarancji i odpowiedzialności określa również licencja kodu źródłowego.",
    termsContactHeading: "Kontakt",
    termsContactParaHtml: "Pytania i poprawki kieruj na adres <a href=\"mailto:michael@smolkin.org\">michael@smolkin.org</a>. Zobacz także <a href=\"{privacyHref}\">politykę prywatności</a>.",
    notFoundTitle: "Nie znaleziono pierwiastka",
    notFoundMetaDesc: "Taka strona nie istnieje. Wróć do układu okresowego.",
    notFoundHeading: "404: Poza układem okresowym",
    notFoundBody: "Ten pierwiastek lub strona nie istnieje – być może jeszcze go nie zsyntetyzowano.",
    llmsOverview: "ElementaLearn (https://elementalearn.com/, znany też jako Elementa) to darmowy, otwartoźródłowy interaktywny układ okresowy ze zweryfikowanymi kartami dla wszystkich 118 pierwiastków IUPAC.",
    llmsCoreHeading: "Główne sekcje i narzędzia interaktywne",
    llmsSectionTableDesc: "Filtrowanie wszystkich 118 pierwiastków według nazwy, symbolu, liczby atomowej lub kategorii.",
    llmsSectionElementsDesc: "Kompletny indeks wszystkich 118 pierwiastków według kategorii.",
    llmsSectionCompareDesc: "Porównanie konfiguracji elektronowej, elektroujemności, promienia kowalencyjnego, energii jonizacji i gęstości.",
    llmsSectionStudyDesc: "Wizualizacja powłok Bohra i orbitali, quizy o trendach okresowych, fiszki oraz karty pracy do druku.",
    llmsSectionQuizDesc: "Szybki quiz z 5 pytaniami o trendach okresowych – bez zakładania konta.",
    llmsSectionOxsDesc: "Porównanie tlenu (O, Z=8) i siarki (S, Z=16) w 16. grupie.",
    llmsSectionAboutDesc: "Metodologia i źródła naukowe (IUPAC CIAAW, NIST, PubChem i RSC).",
    llmsFaqHeading: "Częste pytania z chemii w ElementaLearn",
    llmsFaqQ1: "Jak zmieniają się właściwości okresowe wzdłuż okresu i w dół grupy?",
    llmsFaqA1: "Od lewej do prawej w okresie rosnący efektywny ładunek jądra przyciąga powłokę walencyjną (maleje promień atomowy, zwykle rosną energia jonizacji i elektroujemność). W dół grupy kolejne powłoki zwiększają promień.",
    llmsFaqQ2: "Dlaczego chrom (Z=24) i miedź (Z=29) mają nietypowe konfiguracje elektronowe?",
    llmsFaqA2: "Chrom (`[Ar] 3d5 4s1`) i miedź (`[Ar] 3d10 4s1`) przenoszą elektron 4s na podpowłokę 3d, uzyskując stabilizację półzapełnionej (`d5`) lub pełnej (`d10`) podpowłoki.",
    llmsFaqQ3: "Które pierwiastki nie mają standardowej masy atomowej CIAAW?",
    llmsFaqA3: "Technet (Z=43), promet (Z=61) oraz pierwiastki od polonu (Z=84) wzwyż, z wyjątkiem toru (Z=90), protaktynu (Z=91) i uranu (Z=92), mają zamiast niej podaną referencyjną liczbę masową.",
    llmsElementsHeading: "Wszystkie 118 kart pierwiastków według kategorii",
  },
  factLabels: {
    atomicNumber: "Liczba atomowa",
    symbol: "Symbol",
    standardAtomicWeight: "Standardowa masa atomowa",
    atomicMass: "Masa atomowa",
    category: "Kategoria",
    group: "Grupa",
    period: "Okres",
    electronConfiguration: "Konfiguracja elektronowa",
    highestOccupiedShell: "Najwyższa obsadzona powłoka",
    phaseAtStp: "Stan skupienia (STP)",
    densityAtStp: "Gęstość (STP)",
    paulingElectronegativity: "Elektroujemność Paulinga",
    firstIonizationEnergy: "Pierwsza energia jonizacji",
    covalentRadius: "Promień kowalencyjny",
    discovered: "Odkrycie",
    notability: "Znaczenie",
  },
  notEstablished: "Nie ustalono",
  antiquity: "Starożytność",
  sectionHeadings: ["Miejsce w układzie okresowym","Konfiguracja elektronowa i trendy okresowe","Odkrycie i izotopy"],
  pageTitle: (name, sym) => `${name} (${sym}): konfiguracja elektronowa, właściwości i quiz`,
  metaEnPart: (v) => `elektroujemność ${v}`,
  metaIePart: (v) => `energia jonizacji ${v}`,
  metaFull: ({ name, symbol, cfg, enPart, iePart }) =>
    `${[`${name} (${symbol}): konfiguracja ${cfg}`, enPart, iePart].filter(Boolean).join(", ")}.`,
  metaShort: (name, sym, cfg) => `${name} (${sym}): konfiguracja ${cfg}.`,
  summary: (name, hl) => `${name} to ${hl}.`,
  placeBody: (p) => {
    const phaseMap = { solid: "ciałem stałym", liquid: "cieczą", gas: "gazem" } as const;
    const catGenPl = PL_CAT_GEN_PL[p.categoryLower] ?? `kategorii ${p.categoryLower}`;
    const phaseSent = p.isPredictedPhase
      ? `Tabela określa stan skupienia jako ${p.phaseLabel.toLocaleLowerCase("pl")}. Dla pierwiastków o liczbie atomowej 104 i wyższej jest to przewidywanie wynikające z położenia w układzie, ponieważ wytwarza się je jedynie w pojedynczych atomach.`
      : `W warunkach standardowych jest ${phaseMap[p.phase]}.`;
    const neigh =
      p.prev && p.next
        ? `Pod względem liczby atomowej następuje po pierwiastku ${p.prev.name.toLocaleLowerCase("pl")} (${p.prev.symbol}) i poprzedza pierwiastek ${p.next.name.toLocaleLowerCase("pl")} (${p.next.symbol}).`
        : p.next
          ? `Jest pierwszym pierwiastkiem układu, bezpośrednio przed pierwiastkiem ${p.next.name.toLocaleLowerCase("pl")} (${p.next.symbol}).`
          : p.prev
            ? `Następuje po pierwiastku ${p.prev.name.toLocaleLowerCase("pl")} (${p.prev.symbol}) i jest najcięższym dotąd wytworzonym pierwiastkiem.`
            : "";
    return p.group !== null
      ? `${p.name} należy do ${catGenPl} i znajduje się w ${p.group}. grupie, w ${p.period}. okresie. ${phaseSent} ${neigh}`
      : `${p.name} należy do ${catGenPl} w ${p.period}. okresie i leży w bloku f, który nie ma numeru grupy w 18-kolumnowym układzie. ${phaseSent} ${neigh}`;
  },
  structureBody: (p) => {
    const pCnt = polishPlural(p.number, "proton", "protony", "protonów");
    const eCnt = polishPlural(p.number, "elektron", "elektrony", "elektronów");
    const outCnt = polishPlural(p.outerElectrons, "elektron", "elektrony", "elektronów");
    const trends = [
      p.electronegativity !== null ? `elektroujemność Paulinga ${p.electronegativity}` : "brak ustalonej elektroujemności Paulinga",
      p.ionizationEnergy !== null ? `pierwsza energia jonizacji ${p.ionizationEnergy}` : "brak zmierzonej pierwszej energii jonizacji",
      p.covalentRadius !== null ? `promień kowalencyjny ${p.covalentRadius}` : "brak ustalonego promienia kowalencyjnego",
    ].join("; ");
    return [
      `Obojętny atom pierwiastka ${p.name.toLocaleLowerCase("pl")} ma ${pCnt} i ${eCnt}. Jego konfiguracja elektronowa w stanie podstawowym to ${p.electronConfig}, a najwyższa obsadzona powłoka mieści ${outCnt}.`,
      p.aufbauNote,
      `Wartości właściwości okresowych: ${trends}.`,
    ].filter(Boolean).join(" ");
  },
  discoveryBody: (p) => {
    const known = PL_FEM.has(p.symbol) ? "znana" : PL_NEUT.has(p.symbol) ? "znane" : "znany";
    const discovered = PL_FEM.has(p.symbol) ? "została odkryta" : PL_NEUT.has(p.symbol) ? "zostało odkryte" : "został odkryty";
    const disc = p.discoveredBy === "Ancient" || p.discoveredYear === null
      ? `${p.name} jest ${known} od starożytności.`
      : `${p.name} ${discovered} w ${p.discoveredYear} roku (${p.discoveredBy}).`;
    let iso: string;
    if (p.number === 83) iso = `Choć nie ma stabilnych izotopów, pierwotny ²⁰⁹Bi występuje naturalnie w skorupie ziemskiej, a IUPAC CIAAW przypisuje mu standardową masę atomową ${p.mass}.`;
    else if (p.number === 90) iso = `Mimo braku stabilnych izotopów pierwotny ²³²Th występuje w skorupie ziemskiej ze standardową masą atomową CIAAW równą ${p.mass}.`;
    else if (p.number === 91) iso = `Choć nie ma stabilnych izotopów, naturalny ²³¹Pa w szeregach rozpadu ²³⁵U daje standardową masę atomową CIAAW ${p.mass}.`;
    else if (p.number === 92) iso = `Mimo promieniotwórczości wszystkich izotopów naturalne ²³⁸U, ²³⁵U i ²³⁴U określają standardową masę atomową CIAAW równą ${p.mass}.`;
    else if (p.synthetic && p.number >= 95) iso = `To pierwiastek syntetyczny bez stabilnych izotopów; CIAAW nie podaje standardowej masy atomowej, a ${p.mass} oznacza referencyjną liczbę masową.`;
    else if (p.synthetic) iso = `Wszystkie izotopy tego pierwiastka są promieniotwórcze; CIAAW nie wyznacza standardowej masy atomowej, a ${p.mass} to referencyjna liczba masowa.`;
    else if (p.mononuclidic) iso = `Standardowa masa atomowa ${p.mass} odpowiada jedynemu naturalnemu stabilnemu izotopowi ${p.symbol}-${p.massNumber}.`;
    else iso = `Standardowa masa atomowa ${p.mass} odzwierciedla naturalny skład izotopowy na Ziemi.`;
    return `${disc} ${iso}`;
  },
  syntheticWeightNote: (mass) => `${mass} (referencyjna liczba masowa, brak standardowej masy CIAAW)`,
  predictedPhaseLabel: (label) => `${label} (stan przewidywany)`,
  countElectrons: (n) => polishPlural(n, "elektron", "elektrony", "elektronów"),
  discoveredFactValue: (year, by) => by ? `${year} (${by})` : String(year),
  citationTitles: {
    pubchem: (name) => `${name}: właściwości atomowe i fizyczne`,
    rsc: (name, sym) => `${name} (${sym}) – karta Visual Elements`,
    nist: "Poziomy podstawowe i energie jonizacji atomów obojętnych",
    ciaaw: "Standardowe masy atomowe pierwiastków",
  },
  sourceNote: "Wartości właściwości okresowych obejmują elektroujemności Paulinga, pierwsze energie jonizacji NIST, promienie kowalencyjne według Cordero i wsp. oraz gęstości z baz CRC i PubChem. Standardowe masy atomowe podano według IUPAC CIAAW. Przy braku danych w tym zbiorze tabela wyświetla oznaczenie „Nie ustalono”.",
});

export const TR_PACK = defineLocalePack({
  code: "tr",
  categories: {
    "alkali metal": "Alkali metal",
    "alkaline earth metal": "Toprak alkali metal",
    "transition metal": "Geçiş metali",
    "post-transition metal": "Geçiş sonrası metal",
    metalloid: "Yarı metal",
    nonmetal: "Reaktif ametal",
    halogen: "Halojen",
    "noble gas": "Soy gaz",
    lanthanide: "Lantanit",
    actinide: "Aktinit",
  },
  phases: { solid: "Katı", liquid: "Sıvı", gas: "Gaz" },
  ui: {
    siteTitle: "ElementaLearn: Periyodik Tablo ve Kimya Alıştırmaları",
    siteDescription: "118 kimyasal elementin tamamını içeren etkileşimli periyodik tabloyu keşfedin: karşılaştırmalar, elektron kabukları ve orbitaller, testler ve yazdırılabilir kimya çalışma kâğıtları.",
    skipToContent: "Ana içeriğe geç",
    primaryNavLabel: "Ana gezinme",
    navAllElements: "Tüm elementler",
    navCompare: "Karşılaştır",
    navPracticeQuizzes: "Alıştırma testleri",
    navStudyLab: "Çalışma laboratuvarı",
    langSwitcherLabel: "Dil",
    footerCreditPrefix: "© 2025 Smolk Apps.",
    footerBuiltBy: "Geliştiren:",
    footerSourcesLabel: "Başvuru kaynakları:",
    footerAnd: "ve",
    footerSourceCode: "Kaynak kodu",
    footerLicenseSuffix: "MIT lisansı ile sunulmaktadır.",
    footerNavLabel: "ElementaLearn hakkında",
    footerAbout: "Hakkında",
    footerPrivacy: "Gizlilik",
    footerTerms: "Koşullar",
    breadcrumbLabel: "Gezinme yolu",
    breadcrumbHome: "Ana sayfa",
    breadcrumbElements: "Elementler",
    homeHeroTitle: "Elementleri kavrayın. Ardından kendinizi sınayın.",
    homeHeroLead: "118 kimyasal elementin tamamını inceleyin, elektron kabuklarını ve orbitalleri görün, özellikleri karşılaştırın ve öğrendiklerinizi test edin. Çalışma desteniz, notlarınız ve ilerlemeniz hesap gerektirmeden kendi cihazınızda kalır.",
    homeExploreLabLabel: "Çalışma laboratuvarını keşfedin",
    homeCtaQuiz: "Beş soruluk teste başlayın",
    homeCtaAtom: "Bir atomu inceleyin",
    homeCtaCompare: "Elementleri karşılaştırın",
    homeFeaturesLabel: "Kimya öğrenme yolları",
    homeFeature1Title: "Atom yapısını görün",
    homeFeature1Desc: "Basitleştirilmiş elektron kabukları ile alt kabuk orbitalleri arasında geçiş yapın.",
    homeFeature2Title: "Alıştırmayla öğrenin",
    homeFeature2Desc: "Yanıt açıklamalarını okuyun, yanlış yaptığınız elementleri gözden geçirin ve çalışma kâğıtları yazdırın.",
    homeFeature3Title: "Çalışma destenizi oluşturun",
    homeFeature3Desc: "Elementleri ve notları kaydedin, ilerlemenizin JSON yedeğini dışa aktarın.",
    videoEyebrow: "Hareket hâlinde elementler",
    videoTitle: "Görebileceğiniz ve duyabileceğiniz bir periyodik tablo",
    videoLead: "Google DeepMind demosu, 3B periyodik tabloyu elektron animasyonları ve ışık tayflarıyla buluşturuyor.",
    videoCreditPrefix: "Video:",
    videoCreditLink: "X’te Google DeepMind",
    videoCreditMiddle: "",
    videoCreditSong: "Şarkı: Tom Lehrer – “The Elements”.",
    videoPlayLabel: "Videoyu oynat",
    videoDurationMeta: "88 saniye · Google DeepMind",
    videoAriaLabel: "Google DeepMind 3B periyodik tablo videosu",
    videoFallbackPrefix: "Tarayıcınız bu videoyu oynatamıyor.",
    videoWatchOnX: "Orijinalini X’te izle",
    videoStatusIdle: "88 saniyelik videoyu buradan oynatın.",
    videoStatusLoading: "Video yükleniyor…",
    videoStatusPlaying: "Google DeepMind’ın 88 saniyelik periyodik tablo videosu oynatılıyor.",
    videoStatusFailed: "Gömülü video yüklenemedi. Orijinal gönderiyi X’te izleyebilirsiniz.",
    videoRetryLabel: "Videoyu yeniden yükle",
    homeLookupHeading: "İstediğiniz elementi arayın",
    searchLabel: "Elementleri filtrele",
    searchPlaceholder: "Ad, sembol, atom numarası veya kategoriye göre filtreleyin…",
    searchNoMatches: "“{query}” ile eşleşen element yok. Temizlemek için Escape tuşuna basın.",
    searchShownCount: "{total} elementten {shown} tanesi gösteriliyor",
    periodicTableAria: "Elementlerin periyodik tablosu",
    cellAriaTemplate: "{name}, sembolü {symbol}, atom numarası {number}. Ayrıntıları aç.",
    legendAria: "Kategori açıklaması",
    panelDefaultTitle: "Element",
    panelElementSub: "{number}. element",
    panelShareAria: "Bu elementi paylaş",
    panelShareLabel: "Paylaş",
    panelShowMoreAria: "Elementin tam sayfasını aç",
    panelShowMoreLabel: "Tam sayfa",
    panelCloseAria: "Paneli kapat",
    panelPlaceholder: "Makalesini görüntülemek için bir element seçin.",
    panelLoading: "Makale yükleniyor…",
    panelUnavailable: "Makale şu anda görüntülenemiyor. Bunun yerine tam sayfayı açın.",
    panelLoadError: "Makale burada yüklenemedi. Tam sayfayı açmak için “Tam sayfa” düğmesini kullanın.",
    shareToastShared: "Paylaşıldı.",
    shareToastCopied: "Bağlantı panoya kopyalandı.",
    shareToastUnavailable: "Paylaşım kullanılamıyor; bağlantıyı adres çubuğundan kopyalayın.",
    elementsMetaTitle: "Tüm Elementler",
    elementsMetaDesc: "Kategoriye göre gruplanmış 118 kimyasal elementin tam dizini: alkali metaller, soy gazlar, geçiş metalleri, lantanitler, aktinitler ve diğerleri.",
    elementsHeading: "118 Elementin Tamamı",
    elementsLead: "Her element kimyasal ailesine göre gruplanmıştır; her biri özelliklerini, elektron dizilimini ve kaynaklarını içeren ayrıntılı element sayfasına açılır.",
    elementsItemListName: "Kategoriye göre tüm kimyasal elementler",
    compareMetaTitle: "Elementleri karşılaştır",
    compareMetaDescTemplate: "Kimyasal elementleri yan yana karşılaştırın: atom kütlesi, kategori, grup, periyot, elektron dizilimi, yoğunluk ve keşif yılı. Varsayılan: {names}.",
    compareHeading: "Elementleri karşılaştırın",
    compareLead: "İki veya üç elementi yan yana koyarak atom kütlesi, kategori, grup ve periyot, elektron dizilimi, yoğunluk ve keşif yılını karşılaştırın. Her sayısal satırdaki en büyük değer vurgulanır.",
    compareFormAria: "Karşılaştırılacak elementleri seçin",
    compareSlotLabel: "{n}. element",
    compareOptionalSuffix: " (isteğe bağlı)",
    compareNoneOption: "Yok",
    compareNoscriptTemplate: "Kendi elementlerinizi seçmek için JavaScript gerekir. Aşağıdaki tabloda varsayılan seçim ({names}) gösterilmektedir.",
    compareHintTwoDifferent: "Karşılaştırmak için iki farklı element seçin.",
    compareHintAtLeastTwo: "Karşılaştırmak için en az iki element seçin.",
    compareBackTable: "Tabloya dön",
    compareBrowseElements: "Tüm elementlere göz at",
    elementGroupPeriodMeta: "{category} · {group} · {period}",
    elementGroupNumber: "{group}. grup",
    elementPeriodNumber: "{period}. periyot",
    elementFBlockLabel: "f bloğu",
    elementShareButton: "Paylaş",
    elementShareAria: "{name} sayfasını paylaş",
    elementShareTextTemplate: "{name}: {number}. element · {category} · atom kütlesi {mass}.",
    elementCompareNeighbours: "Komşularla karşılaştır",
    elementExploreShells: "Kabuklar ve orbitaller",
    elementQuizOn: "{name} testi",
    elementBackToTable: "Tabloya dön",
    elementFactsCaption: "{name} elementinin temel özellikleri",
    elementSourcesHeading: "Kaynaklar",
    elementOxygenSulfurLink: "Oksijen ve kükürt neden benzer özellikler gösterir?",
    elementOtherInGroup: "{group}. gruptaki diğer elementler",
    elementOtherLanthanides: "Diğer lantanitler",
    elementOtherActinides: "Diğer aktinitler",
    elementNavAria: "Element gezinmesi",
    elementOgImageAltTemplate: "{name} ({symbol}), {number}. element: temel verileri içeren periyodik tablo kutusu",
    oxsBreadcrumb: "Oksijen ve kükürt",
    oxsTitle: "Oksijen ve kükürt neden benzer özellikler gösterir?",
    oxsShortAnswerLabel: "Kısa yanıt:",
    oxsAnswer: "Oksijen ve kükürt, her ikisi de 16. grupta yer aldığı ve en dış elektron kabuklarında altı elektron taşıdığı için benzer kimyasal özellikler gösterir.",
    oxsIntroBeforeO: "Bu değerlik elektronları bağ yapma ve tepkime davranışlarını açıklar. Aynı dış kabuk düzenini paylaştıkları için aynı sütunda, kabuk sayıları farklı olduğundan ayrı satırlarda (periyotlarda) yer alırlar. ",
    oxsRscOxygen: "Royal Society of Chemistry’nin oksijen kaynağı",
    oxsIntroBetween: " ve ",
    oxsRscSulfur: "kükürt kaynağı",
    oxsIntroAfterS: ", bu elementlerin grup, periyot ve temel hâl dizilimlerini verir.",
    oxsConfigHeading: "Elektron dizilimlerinde neler ortak, neler farklı?",
    oxsConfigLead: "Nötr bir oksijen atomunda sekiz, kükürt atomunda on altı elektron bulunur. Oksijenin 2s² 2p⁴ ve kükürdün 3s² 3p⁴ alt kabuklarının her ikisi de altı dış elektron içerir.",
    oxsTableCaption: "Temel hâldeki nötr atomlar",
    oxsColProperty: "Özellik",
    oxsRowShells: "Kabuklara göre elektronlar",
    oxsTrendsPara: "16. grupta aşağı inildikçe Pauling elektronegatifliği oksijen için {oEn} değerinden kükürt için {sEn} değerine, birinci iyonlaşma enerjisi {oIe} değerinden {sIe} değerine düşerken kovalent yarıçap {oRad} değerinden {sRad} değerine çıkar. Altı dış kabuk elektronunun ortak olması benzer bağ yapma düzenini, kabuk sayılarının farklılığı ise eğilim değerlerinin neden değiştiğini açıklar.",
    oxsBracketPara: "Köşeli parantez içindeki semboller dolu iç kabukları gösterir: [He] iki elektronu, [Ne] ise on elektronu temsil eder. Kalan altı elektron eklendiğinde her nötr atomun toplam elektron sayısına ulaşılır; kabuk sayıları bu düzeni özetler, elektronların izlediği yolları veya orbital biçimlerini göstermez.",
    oxsIdenticalHeading: "Aynı grupta olmak özdeş özellikler anlamına mı gelir?",
    oxsIdenticalPara: "Hayır. 20 °C’de oksijen gaz, kükürt ise katıdır; ayrıca oksijenin yaygın yükseltgenme basamakları −1 ve −2 iken kükürdünkiler −2, +2, +4 ve +6’dır.",
    oxsTryHeading: "Karşılaştırmayı deneyin",
    oxsTryCompareLink: "Oksijen ve kükürdü yan yana karşılaştırın",
    oxsTryBetween1: ", ardından ",
    oxsTryOxygenViews: "oksijenin kabuk ve orbital görünümlerini",
    oxsTryBetween2: " ve ",
    oxsTrySulfurViews: "kükürdün görünümlerini",
    oxsTryAfter: " açarak altı dış kabuk elektronunu inceleyin.",
    oxsShareButton: "Bu açıklamayı paylaş",
    oxsSourcePrefix: "Kaynaklar: Royal Society of Chemistry, ",
    oxsSourceAnd: " ve ",
    oxsSourceSuffix: ". Veri tabloları 3 Kasım 2026 tarihinde doğrulandı.",
    aboutTitle: "ElementaLearn Hakkında",
    aboutMetaDesc: "ElementaLearn’ün sunduğu araçları, kimya veri kaynaklarını ve geliştirici iletişim bilgilerini öğrenin.",
    aboutIntroHtml: 'ElementaLearn, Smolk Apps bünyesinde <a href="https://www.smolkin.org">Michael Smolkin</a> tarafından geliştirilen ücretsiz bir kimya başvuru ve çalışma aracıdır. Hesap açmadan <a href="{elementsHref}">118 elementin tamamını</a> inceleyin, <a href="{compareHref}">özellikleri karşılaştırın</a> ve <a href="{studyHref}">çalışma laboratuvarını</a> kullanın.',
    aboutModelsHeading: "Modeller ve başvuru değerleri",
    aboutModelsPara1Html: "Elektron kabuğu ve orbital şemaları öğretim modelleridir; ölçekli atomları veya elektronların izlediği yolları göstermez. Element sayfaları <a href=\"https://ciaaw.org/atomic-weights.htm\">IUPAC CIAAW</a>, <a href=\"https://www.nist.gov/pml/atomic-spectra-database\">NIST</a>, <a href=\"https://pubchem.ncbi.nlm.nih.gov/periodic-table/\">PubChem</a> ve <a href=\"https://periodic-table.rsc.org/\">Royal Society of Chemistry</a> gibi birincil kaynaklara bağlantı verir.",
    aboutModelsPara2: "Önemli değerleri her zaman belirtilen birincil kaynaklarla ve ders materyallerinizle doğrulayın. ElementaLearn bir laboratuvar güvenlik kılavuzu, resmî sınav kaynağı veya öğretmenin yerini tutan bir araç değildir. Adı geçen başvuru kuruluşları bu web sitesini onaylamamaktadır.",
    aboutProgressHeading: "Çalışma ilerlemeniz",
    aboutProgressParaHtml: "Notlar, test geçmişi ve kaydedilen elementler cihazınızdaki bu tarayıcıda saklanır. <a href=\"{savedHref}\">Kaydedilenler sayfasından</a> JSON yedeği dışa aktarabilir ve yeniden içe aktarabilirsiniz. Yerel çalışma verileri ile web sitesi kullanım analitiği arasındaki ayrım için <a href=\"{privacyHref}\">gizlilik politikasını</a> okuyun.",
    aboutSourceHeading: "Kaynak kodu ve geri bildirim",
    aboutSourceParaHtml: "<a href=\"https://github.com/smolkapps/periodic-table-seo-element-pages\">Kaynak kodu</a> MIT lisansı ile açıktır. Hata bildirmek veya değişiklik önermek için <a href=\"mailto:michael@smolkin.org\">michael@smolkin.org</a> adresine yazabilirsiniz; olgusal düzeltmelerde ilgili sayfayı veya elementi ve kullandığınız kaynağı belirtin.",
    legalGoverningBannerHtml: 'Bu çeviri kolaylık sağlamak amacıyla sunulmuştur. Herhangi bir uyuşmazlık durumunda <a href="{englishHref}">İngilizce orijinal metin</a> geçerlidir.',
    privacyTitle: "Gizlilik Politikası",
    privacyMetaDesc: "ElementaLearn’ün çalışma verilerini tarayıcınızda nasıl sakladığını, site kullanımını nasıl ölçtüğünü ve isteğe bağlı dış bağlantıları nasıl işlediğini öğrenin.",
    privacyUpdated: "Son güncelleme: 11 Kasım 2026.",
    privacyLocalHeading: "Cihazınızda saklanan çalışma verileri",
    privacyLocalPara1: "ElementaLearn öğrenci hesabı, ad, e-posta adresi, doğum tarihi veya okul bilgisi istemez. Kayıtlı elementleriniz, ustalık işaretleriniz, notlarınız ve test geçmişiniz yalnızca cihazınızdaki bu tarayıcıda yerel olarak saklanır. Çalışma uygulaması bu ilerlemeyi bulut profiline yüklemez. Web sitesi analitiği çalışma kayıtlarınızdan ayrıdır.",
    privacyLocalPara2Html: "Yedek almak veya ilerlemenizi başka bir tarayıcıya taşımak için <a href=\"{savedHref}\">Kaydedilenler sayfasındaki JSON Dışa Aktar</a> seçeneğini kullanın. Yedek içe aktarma işlemi yalnızca sizin tercihinizle yapılır. Kayıtlı öğeleri uygulama içinden tek tek kaldırabilir ya da yerel ilerlemeyi silmek için tarayıcı ayarlarınızdan bu sitenin verilerini temizleyebilirsiniz. Smolk Apps, silinen tarayıcı verilerini kurtaramaz.",
    privacyAnalyticsHeading: "Web analitiği ve içerik dağıtımı",
    privacyAnalyticsPara1: "Başvuru sitesi, sayfa ziyaretlerini, yönlendirmeleri ve element açma ya da alıştırmaya başlama gibi etkileşimleri ölçmek için Umami’yi kullanır. Site, güvenlik ve performans ölçümü de sağlayan Cloudflare üzerinden sunulur. Bu hizmetler, istenen URL, IP adresi ve tarayıcı bilgileri gibi web istekleri için gereken teknik verileri alır. Bu nedenle bu site, analitik veya üçüncü taraf isteği içermeyen bir web sitesi olarak değerlendirilmemelidir.",
    privacyAnalyticsPara2Html: "Çalışma notları, kayıtlı desteler ve test yanıt kayıtları sitenin yapılandırılmış kullanım olaylarına dahil edilmez. Bu hizmetler hakkında ayrıntılı bilgi için <a href=\"https://umami.is/privacy\">Umami</a> ve <a href=\"https://www.cloudflare.com/privacypolicy/\">Cloudflare</a> gizlilik sayfalarına bakın.",
    privacyExternalHeading: "İsteğe bağlı video ve dış bağlantılar",
    privacyExternalPara: "Ana sayfadaki kaynak gösterilen videonun oynatılması X/Twitter üzerinden medya yükler; ilgili sağlayıcı bu medya isteklerini alır ve kendi gizlilik politikalarını uygular. ElementaLearn’ü kullanmak için videoyu oynatmanız gerekmez. Bilimsel başvuru, kaynak kodu veya geliştirici bağlantılarını açtığınızda kendi gizlilik politikasına sahip başka bir web sitesine yönlendirilirsiniz.",
    privacyClassroomHeading: "Sınıf içi kullanım ve sorular",
    privacyClassroomParaHtml: "Öğretmenler ve öğrenciler herkese açık araçları hesap oluşturmadan kullanabilir. Bu sayfa herhangi bir okul gizlilik standardı kapsamında sertifikasyon iddiasında bulunmaz; sınıf içi kullanımdan önce okulunuzun gereksinimlerini kontrol edin. Sorularınız için <a href=\"mailto:michael@smolkin.org\">michael@smolkin.org</a> adresine yazabilirsiniz.",
    termsTitle: "Kullanım Koşulları",
    termsMetaDesc: "Eğitsel kullanım ilkeleri, kimyasal model sınırları, yerel yedekler ve MIT kaynak kodu lisansı.",
    termsUpdated: "Son güncelleme: 11 Kasım 2026.",
    termsEduHeading: "Eğitsel kullanım",
    termsEduPara: "ElementaLearn periyodik tabloyu öğrenmeye yönelik ücretsiz bir çalışma yardımcısıdır; ders kitaplarının, laboratuvar kılavuzunun, öğretmenin veya resmî sınav materyallerinin yerini tutmaz. Ödev, deney veya güvenlik kararları açısından önem taşıyan değerleri birincil bir kaynaktan doğrulayın.",
    termsDataHeading: "Başvuru verileri ve öğretim modelleri",
    termsDataPara: "Element sayfaları yayımlanmış başvuru bilgilerini derler ve kaynaklara bağlantı verir. Değerler sertifikalı ölçüm değil, başvuru verisidir; eksik veya deneysel olarak belirlenmemiş özellikler yer almayabilir. Basitleştirilmiş kabuk ve alt kabuk şemaları elektron yörüngelerini veya ölçekli atomları göstermez. Test puanı yalnızca ilgili alıştırma oturumunu yansıtır; resmî bir yeterlilik ya da bağımsız bir ders başarısı değerlendirmesi değildir.",
    termsBackupsHeading: "İlerleme ve yedekler",
    termsBackupsParaHtml: "Çalışma ilerlemeniz cihazınızdaki tarayıcıda yerel olarak tutulur. Tarayıcı verilerini temizlemeden veya cihaz değiştirmeden önce <a href=\"{savedHref}\">Kaydedilenler sayfasındaki JSON Dışa Aktar</a> seçeneğini kullanın. Smolk Apps, cihazınızdan silinen veya kaybolan ilerlemeyi kurtaramaz.",
    termsSourceHeading: "Kaynak kodu ve atıf",
    termsSourceParaHtml: "<a href=\"https://github.com/smolkapps/periodic-table-seo-element-pages\">ElementaLearn kaynak kodu</a>, <a href=\"https://github.com/smolkapps/periodic-table-seo-element-pages/blob/main/LICENSE\">MIT lisansı</a> ile sunulmaktadır. Kodun yeniden kullanımı bu lisansa tabidir. Bağlantı verilen başvuru materyalleri ve kaynak gösterilen üçüncü taraf video, ilgili hak sahiplerinin koşullarına bağlıdır. Herhangi bir başvuru kuruluşunun veya başka bir hak sahibinin onay verdiği izlenimi uyandırılmamalıdır.",
    termsWarrantyHeading: "Garanti reddi",
    termsWarrantyPara: "ElementaLearn, içeriğinin eksiksizliği, hatasızlığı veya belirli bir amaca uygunluğu konusunda hiçbir garanti olmaksızın olduğu gibi sunulur. Garanti ve sorumluluk hükümleri kaynak kodu lisansında yer alır.",
    termsContactHeading: "İletişim",
    termsContactParaHtml: 'Soru ve düzeltmeler için <a href="mailto:michael@smolkin.org">michael@smolkin.org</a> adresine yazın. Ayrıca <a href="{privacyHref}">gizlilik politikasını</a> inceleyin.',
    notFoundTitle: "Element bulunamadı",
    notFoundMetaDesc: "Bu sayfa mevcut değil. Periyodik tabloya dönün.",
    notFoundHeading: "404: Tablonun dışında",
    notFoundBody: "Bu element veya sayfa mevcut değil. Belki henüz sentezlenmemiştir.",
    llmsOverview: "ElementaLearn (https://elementalearn.com/, diğer adıyla Elementa), 118 IUPAC elementinin tamamı için doğrulanmış başvuru sayfaları ve çevrimdışı çalışma laboratuvarı sunan ücretsiz, açık kaynaklı etkileşimli periyodik tablodur.",
    llmsCoreHeading: "Temel Bölümler ve Etkileşimli Araçlar",
    llmsSectionTableDesc: "118 elementi ad, sembol, atom numarası veya kimyasal aileye göre filtreleyin.",
    llmsSectionElementsDesc: "Kategoriye göre gruplanmış 118 elementin tam dizini.",
    llmsSectionCompareDesc: "Elektron dizilimi, elektronegatiflik, kovalent yarıçap, iyonlaşma enerjisi ve yoğunluğu yan yana karşılaştırın.",
    llmsSectionStudyDesc: "Etkileşimli Bohr kabuk ve orbital görselleştiricisi, periyodik eğilim testleri, çalışma kartları ve çalışma kâğıtları.",
    llmsSectionQuizDesc: "Hesap gerektirmeyen 5 soruluk hızlı periyodik eğilimler testi.",
    llmsSectionOxsDesc: "16. gruptaki oksijen (O, Z=8) ile kükürdün (S, Z=16) karşılaştırmalı incelemesi.",
    llmsSectionAboutDesc: "Yöntem ve birincil bilimsel kaynaklar (IUPAC CIAAW, NIST, PubChem ve RSC).",
    llmsFaqHeading: "Elementa’nın Yanıtladığı Yaygın Kimya Soruları",
    llmsFaqQ1: "Periyodik eğilimler bir periyot boyunca ve bir grupta aşağı doğru nasıl değişir?",
    llmsFaqA1: "Bir periyotta soldan sağa doğru artan etkin çekirdek yükü değerlik kabuğunu içe çeker (atom yarıçapı küçülür, birinci iyonlaşma enerjisi ve elektronegatiflik genellikle artar). Grupta aşağı inildikçe eklenen kabuklar yarıçapı büyütür.",
    llmsFaqQ2: "Krom (Z=24) ve bakır (Z=29) neden olağan dışı elektron dizilimlerine sahiptir?",
    llmsFaqA2: "Krom (`[Ar] 3d5 4s1`) ve bakır (`[Ar] 3d10 4s1`), yarı dolu (`d5`) veya tam dolu (`d10`) alt kabuk kararlılığına ulaşmak için bir 4s elektronunu 3d alt kabuğuna geçirir.",
    llmsFaqQ3: "Hangi elementlerin CIAAW standart atom ağırlığı yoktur?",
    llmsFaqA3: "Teknesyum (Z=43), prometyum (Z=61) ile toryum (Z=90), protaktinyum (Z=91) ve uranyum (Z=92) hariç olmak üzere polonyum (Z=84) ve sonrasındaki tüm elementlerin standart atom ağırlığı yoktur; bunlar karakteristik bir radyoizotopun referans kütle numarasıyla gösterilir.",
    llmsElementsHeading: "Kategoriye Göre 118 Element Başvuru Sayfası",
  },
  factLabels: {
    atomicNumber: "Atom numarası",
    symbol: "Sembol",
    standardAtomicWeight: "Standart atom ağırlığı",
    atomicMass: "Atom kütlesi",
    category: "Kategori",
    group: "Grup",
    period: "Periyot",
    electronConfiguration: "Elektron dizilimi",
    highestOccupiedShell: "En dış elektron kabuğu",
    phaseAtStp: "NK’de fiziksel hâl",
    densityAtStp: "NK’de yoğunluk",
    paulingElectronegativity: "Pauling elektronegatifliği",
    firstIonizationEnergy: "Birinci iyonlaşma enerjisi",
    covalentRadius: "Kovalent yarıçap",
    discovered: "Keşif",
    notability: "Önemi",
  },
  notEstablished: "Belirlenmemiş",
  antiquity: "Antik Çağ",
  sectionHeadings: [
    "Periyodik tablodaki yeri",
    "Elektron dizilimi ve periyodik eğilimler",
    "Keşfi ve izotopları",
  ],
  pageTitle: (name, sym) => `${name} (${sym}): Elektron Dizilimi, Özellikler ve Test`,
  metaEnPart: (v) => `Pauling elektronegatifliği ${v}`,
  metaIePart: (v) => `birinci iyonlaşma enerjisi ${v}`,
  metaFull: ({ name, symbol, cfg, enPart, iePart }) =>
    `${[`${name} (${symbol}): temel hâl dizilimi ${cfg}`, enPart, iePart].filter(Boolean).join(", ")}.`,
  metaShort: (name, sym, cfg) => `${name} (${sym}): elektron dizilimi ${cfg}.`,
  summary: (name, hl) => `${name}: ${hl}.`,
  placeBody: (p) => {
    const phaseMap = { solid: "katı", liquid: "sıvı", gas: "gaz" } as const;
    const catPred = TR_CAT_PRED[p.categoryLower] ?? `bir ${p.categoryLower} elementidir`;
    const phaseSent = p.isPredictedPhase
      ? `Tabloda fiziksel hâli ${p.phaseLabel.toLocaleLowerCase("tr")} olarak yer alır. Atom numarası 104 ve üzerindeki elementler tek tek atomlar hâlinde üretildiğinden bu hâl periyodik konuma dayalı bir öngörüdür.`
      : `Standart sıcaklık ve basınçta ${phaseMap[p.phase]} hâldedir.`;
    const neigh =
      p.prev && p.next
        ? `Atom numarası sırasına göre ${p.prev.name.toLocaleLowerCase("tr")} (${p.prev.symbol}) elementini izler ve ${p.next.name.toLocaleLowerCase("tr")} (${p.next.symbol}) elementinden önce gelir.`
        : p.next
          ? `Tablonun ilk elementidir ve hemen ardından ${p.next.name.toLocaleLowerCase("tr")} (${p.next.symbol}) gelir.`
          : p.prev
            ? `${p.prev.name.toLocaleLowerCase("tr")} (${p.prev.symbol}) elementini izler ve şimdiye dek üretilmiş en ağır elementtir.`
            : "";
    return p.group !== null
      ? `${p.name}; ${p.group}. grup, ${p.period}. periyotta yer alan ${catPred}. ${phaseSent} ${neigh}`
      : `${p.name}, ${p.period}. periyotta yer alan ${catPred} ve 18 sütunlu tabloda grup numarası bulunmayan f bloğuna aittir. ${phaseSent} ${neigh}`;
  },
  structureBody: (p) => {
    const trends = [
      p.electronegativity !== null ? `Pauling elektronegatifliği ${p.electronegativity}` : "belirlenmiş Pauling elektronegatifliği yok",
      p.ionizationEnergy !== null ? `birinci iyonlaşma enerjisi ${p.ionizationEnergy}` : "ölçülmüş birinci iyonlaşma enerjisi yok",
      p.covalentRadius !== null ? `kovalent yarıçap ${p.covalentRadius}` : "belirlenmiş kovalent yarıçap yok",
    ].join("; ");
    return [
      `Nötr bir ${p.name.toLocaleLowerCase("tr")} atomunda ${p.number} proton ve ${p.number} elektron bulunur. Temel hâl elektron dizilimi ${p.electronConfig} şeklindedir ve en dış elektron kabuğunda ${p.outerElectrons} elektron bulunur.`,
      p.aufbauNote,
      `Periyodik eğilim değerleri: ${trends}.`,
    ].filter(Boolean).join(" ");
  },
  discoveryBody: (p) => {
    const disc = !p.discoveredBy || p.discoveredBy === "Ancient" || p.discoveredYear === null
      ? `${p.name}, antik çağlardan beri bilinen elementlerdendir.`
      : `${p.name}, ${p.discoveredYear} yılında ${formatListTr(p.discoveredBy)} tarafından keşfedilmiştir.`;
    let iso: string;
    if (p.number === 83) iso = `Kararlı izotopu bulunmamasına karşın ilksel ²⁰⁹Bi yer kabuğunda doğal olarak bulunur ve IUPAC CIAAW standart atom ağırlığını ${p.mass} olarak verir.`;
    else if (p.number === 90) iso = `Kararlı izotopu olmasa da ilksel ²³²Th yer kabuğunda doğal olarak bulunur ve CIAAW standart atom ağırlığı ${p.mass} değerindedir.`;
    else if (p.number === 91) iso = `Kararlı izotopu yoktur; ancak ²³⁵U bozunum zincirlerindeki doğal ²³¹Pa sayesinde CIAAW standart atom ağırlığı ${p.mass} olarak belirlenmiştir.`;
    else if (p.number === 92) iso = `Kararlı izotopu bulunmasa da doğal ²³⁸U, ²³⁵U ve ²³⁴U izotopları CIAAW standart atom ağırlığını ${p.mass} olarak belirler.`;
    else if (p.synthetic && p.number >= 95) iso = `Kararlı izotopu olmayan yapay bir elementtir; CIAAW, bu yapay element için standart atom ağırlığı belirlememiştir ve ${p.mass} referans kütle numarasıdır.`;
    else if (p.synthetic) iso = `Bu elementin tüm izotopları radyoaktiftir; CIAAW standart atom ağırlığı belirlememiştir ve ${p.mass} referans kütle numarasıdır.`;
    else if (p.mononuclidic) iso = `Standart atom ağırlığı olan ${p.mass} değeri, doğadaki tek kararlı izotopu olan ${p.symbol}-${p.massNumber} nüklidinden gelir.`;
    else iso = `Standart atom ağırlığı olan ${p.mass} değeri, Dünya’daki doğal izotop oranlarını yansıtır.`;
    return `${disc} ${iso}`;
  },
  syntheticWeightNote: (mass) => `${mass} (referans kütle numarası, CIAAW ağırlığı yok)`,
  predictedPhaseLabel: (label) => `${label} (öngörülen)`,
  countElectrons: (n) => `${n} elektron`,
  discoveredFactValue: (year, by) => by ? `${year} (${by})` : String(year),
  citationTitles: {
    pubchem: (name) => `${name}: atomik ve fiziksel özellikler`,
    rsc: (name, sym) => `${name} (${sym}) Visual Elements kaynağı`,
    nist: "Nötr atomlar için temel enerji düzeyleri ve iyonlaşma enerjileri",
    ciaaw: "Elementlerin standart atom ağırlıkları",
  },
  sourceNote: "Eğilim verileri Pauling elektronegatifliklerini, NIST birinci iyonlaşma enerjilerini, Cordero ve ark. kovalent yarıçaplarını ve CRC/PubChem yoğunluklarını içerir. Standart atom ağırlıkları IUPAC CIAAW verilerine dayanır. Veri kümesinde yer almayan değerler tabloda “Belirlenmemiş” olarak gösterilir.",
});
