import React, { useState, useMemo, useRef, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuizRoundReview from "@/components/QuizRoundReview";
import {
  ELEMENTS,
  CATEGORY_META,
  QUIZ_LENGTH_OPTIONS,
  QUIZ_DIFFICULTY_META,
  getElementBySlug,
  buildDeterministicQuiz,
} from "@/data/elementsData";
import { useStudyProgress } from "@/lib/studyStore";
import { readQuizPrefs, writeQuizPrefs } from "@/lib/quizPreferences";
import { printWorksheetIsolated } from "@/lib/worksheetPrint";
import {
  BrainCircuit,
  CheckCircle2,
  XCircle,
  RotateCcw,
  BookmarkCheck,
  Printer,
  ArrowRight,
  Award,
} from "lucide-react";

const TREND_DEFAULT_SLUGS = [
  "fluorine",
  "oxygen",
  "caesium",
  "helium",
  "iron",
  "lithium",
  "silicon",
  "gold",
  "sodium",
  "chlorine",
  "carbon",
  "nitrogen",
  "magnesium",
  "aluminium",
  "phosphorus",
  "sulfur",
  "potassium",
  "calcium",
  "copper",
  "zinc",
];

const HARD_DEFAULT_SLUGS = [
  "chromium",
  "copper",
  "palladium",
  "silver",
  "gold",
  "platinum",
  "molybdenum",
  "niobium",
  "ruthenium",
  "rhodium",
  "lanthanum",
  "cerium",
  "gadolinium",
  "uranium",
  "iron",
  "cobalt",
  "nickel",
  "vanadium",
  "manganese",
  "titanium",
];

export default function Practice() {
  const [searchParams, setSearchParams] = useSearchParams();
  const focusElementSlug = searchParams.get("element");
  const focusIdsParam = searchParams.get("ids");
  const focusParam = searchParams.get("focus");
  const topicParam = searchParams.get("topic");
  const difficultyParam = searchParams.get("difficulty");
  const countParam = Number(searchParams.get("count"));

  const focusedElement = useMemo(
    () => (focusElementSlug ? getElementBySlug(focusElementSlug) || null : null),
    [focusElementSlug]
  );
  const comparedElements = useMemo(
    () =>
      focusIdsParam
        ? Array.from(
            new Map(
              focusIdsParam
                .split(",")
                .map((s) => getElementBySlug(s))
                .filter(Boolean)
                .map((el) => [el.slug, el])
            ).values()
          )
        : [],
    [focusIdsParam]
  );

  const { savedSlugs, recordQuizResult, toggleSavedSlug } = useStudyProgress();

  const savedPrefs = useMemo(() => readQuizPrefs(), []);

  const deriveRouteMode = () => {
    if (topicParam) return "topic";
    if (focusParam) return focusParam;
    if (focusedElement) return "element";
    if (comparedElements.length > 0) return "compare";
    if (savedPrefs.mode === "deck" && savedSlugs.length === 0) return "trends";
    return savedPrefs.mode || (savedSlugs.length > 0 ? "deck" : "trends");
  };

  const [quizMode, setQuizMode] = useState(deriveRouteMode);
  const [selectedTopic, setSelectedTopic] = useState(() => topicParam || "periodic-table-basics");
  const [topicBank, setTopicBank] = useState(null);
  const [topicLoadError, setTopicLoadError] = useState(false);
  const [difficulty, setDifficulty] = useState(() =>
    difficultyParam && QUIZ_DIFFICULTY_META[difficultyParam]
      ? difficultyParam
      : savedPrefs.difficulty
  );
  const [questionCount, setQuestionCount] = useState(() =>
    QUIZ_LENGTH_OPTIONS.includes(countParam) ? countParam : savedPrefs.count
  );
  const [roundOffset, setRoundOffset] = useState(() =>
    focusedElement || comparedElements.length > 0 ? 0 : savedPrefs.nextRound || 0
  );
  const [deckSnapshotSlugs, setDeckSnapshotSlugs] = useState(() => [...savedSlugs]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [completedSession, setCompletedSession] = useState(null);
  const [completedReview, setCompletedReview] = useState([]);
  const [showWorksheet, setShowWorksheet] = useState(false);
  const [worksheetMode, setWorksheetMode] = useState("student");

  const firstOptionRef = useRef(null);
  const nextButtonRef = useRef(null);
  const summaryHeadingRef = useRef(null);
  const shouldFocusQuestionRef = useRef(false);
  const internalUrlSyncRef = useRef(null);
  const routeKey = JSON.stringify([focusParam, topicParam, focusElementSlug, focusIdsParam, difficultyParam, countParam]);
  const hasMountedRouteEffectRef = useRef(false);

  // Lazy-load the 300-question topic bank only when Topic Drills mode is active.
  useEffect(() => {
    if (quizMode !== "topic" || topicBank) return;
    let cancelled = false;
    import("@/data/topicQuizBank.json")
      .then((mod) => {
        if (!cancelled) {
          setTopicBank(mod.default || mod);
          setTopicLoadError(false);
        }
      })
      .catch(() => {
        if (!cancelled) setTopicLoadError(true);
      });
    return () => {
      cancelled = true;
    };
  }, [quizMode, topicBank]);

  // Sync quiz mode, difficulty, and count if external route search params change after mount.
  useEffect(() => {
    if (!hasMountedRouteEffectRef.current) {
      hasMountedRouteEffectRef.current = true;
      return;
    }
    const isInternalSync = internalUrlSyncRef.current === routeKey;
    internalUrlSyncRef.current = null;
    if (isInternalSync) return;
    const fallbackGeneralMode =
      savedPrefs.mode === "deck" && savedSlugs.length === 0
        ? "trends"
        : savedPrefs.mode || (savedSlugs.length > 0 ? "deck" : "trends");
    const nextMode =
      (topicParam ? "topic" : null) ||
      focusParam ||
      (focusedElement
        ? "element"
        : comparedElements.length > 0
        ? "compare"
        : quizMode === "element" || quizMode === "compare"
        ? fallbackGeneralMode
        : quizMode);
    setQuizMode(nextMode);
    if (topicParam) {
      setSelectedTopic(topicParam);
    }
    if (difficultyParam && QUIZ_DIFFICULTY_META[difficultyParam]) {
      setDifficulty(difficultyParam);
    }
    if (QUIZ_LENGTH_OPTIONS.includes(countParam)) {
      setQuestionCount(countParam);
    }
    setRoundOffset(0);
    setCurrentIdx(0);
    setSelectedOption(null);
    setAnswers([]);
    setCompletedSession(null);
    setCompletedReview([]);
  }, [focusParam, topicParam, focusElementSlug, focusIdsParam, difficultyParam, countParam]);

  // Keep deckSnapshotSlugs synced whenever not actively mid-question in deck mode.
  useEffect(() => {
    if (quizMode !== "deck" || (deckSnapshotSlugs.length === 0 && savedSlugs.length > 0)) {
      setDeckSnapshotSlugs([...savedSlugs]);
    }
  }, [savedSlugs, quizMode, deckSnapshotSlugs.length]);

  const deckElements = useMemo(
    () => deckSnapshotSlugs.map((s) => getElementBySlug(s)).filter(Boolean),
    [deckSnapshotSlugs]
  );

  const isEmptyDeckMode = quizMode === "deck" && deckElements.length === 0;

  const pool = useMemo(() => {
    if (quizMode === "element" && focusedElement) {
      return [focusedElement];
    }
    if (quizMode === "compare" && comparedElements.length > 0) {
      return comparedElements;
    }
    if (quizMode === "deck") {
      return deckElements;
    }
    if (difficulty === "hard") {
      const slugs =
        quizMode === "trends"
          ? [...HARD_DEFAULT_SLUGS.slice(4), ...HARD_DEFAULT_SLUGS.slice(0, 4)]
          : HARD_DEFAULT_SLUGS;
      return slugs.map((s) => getElementBySlug(s)).filter(Boolean);
    }
    if (quizMode === "trends") {
      return TREND_DEFAULT_SLUGS.map((s) => getElementBySlug(s)).filter(Boolean);
    }
    return ELEMENTS.filter((_, idx) => idx % 5 === 0);
  }, [quizMode, difficulty, focusedElement, comparedElements, deckElements]);

  const questions = useMemo(() => {
    if (quizMode === "topic") {
      if (!topicBank || !Array.isArray(topicBank.questions)) return [];
      const matching = topicBank.questions.filter(
        (q) => q.topic === selectedTopic && q.difficulty === difficulty
      );
      if (matching.length === 0) return [];
      const limit = Math.min(questionCount, matching.length);
      const start = (roundOffset * limit) % matching.length;
      const ordered = [...matching.slice(start), ...matching.slice(0, start)].slice(0, limit);
      return ordered.map((q) => ({
        id: q.id,
        prompt: q.question,
        options: q.options.map((label, idx) => ({ slug: `${q.id}-opt-${idx}`, label })),
        correctSlug: `${q.id}-opt-${q.answer_index}`,
        explanation: q.explanation,
        sources: q.sources || [],
        topicLabel: q.topicLabel,
        difficultyLabel: q.difficultyLabel,
        target: null,
      }));
    }
    return buildDeterministicQuiz(pool, questionCount, quizMode, difficulty, roundOffset);
  }, [pool, questionCount, quizMode, difficulty, roundOffset, topicBank, selectedTopic]);
  const safeCurrentIdx = currentIdx < questions.length ? currentIdx : 0;
  /** @type {any} */
  const currentQ = questions[safeCurrentIdx];

  useEffect(() => {
    if (completedSession) {
      summaryHeadingRef.current?.focus();
    } else if (selectedOption !== null) {
      nextButtonRef.current?.focus();
    } else if (shouldFocusQuestionRef.current && currentQ && !showWorksheet) {
      shouldFocusQuestionRef.current = false;
      firstOptionRef.current?.focus();
    }
  }, [selectedOption, currentIdx, roundOffset, currentQ, showWorksheet, completedSession]);

  const handleSelectOption = (slug) => {
    if (selectedOption !== null) return;
    setSelectedOption(slug);
    const isCorrect = slug === currentQ.correctSlug;
    setAnswers((prev) => [
      ...prev,
      {
        index: safeCurrentIdx,
        question: currentQ,
        slug: currentQ.target ? currentQ.target.slug : null,
        chosen: slug,
        isCorrect,
      },
    ]);
  };

  const handleNext = () => {
    if (safeCurrentIdx + 1 < questions.length) {
      shouldFocusQuestionRef.current = true;
      setCurrentIdx(safeCurrentIdx + 1);
      setSelectedOption(null);
    } else {
      const score = answers.filter((a) => a.isCorrect).length;
      const diffLabel = QUIZ_DIFFICULTY_META[difficulty]?.label || "Standard";
      const activeTopicMeta = topicBank?.topics?.find((t) => t.id === selectedTopic);
      const baseModeLabel =
        quizMode === "topic"
          ? `Topic: ${activeTopicMeta?.label || selectedTopic}`
          : quizMode === "deck"
          ? "Saved Study Deck"
          : quizMode === "trends"
          ? "Periodic Trends & Valence"
          : quizMode === "element" && focusedElement
          ? `Element Focus (${focusedElement.name})`
          : quizMode === "compare" && comparedElements.length > 0
          ? comparedElements.length === 1
            ? `Element Review (${comparedElements[0].name})`
            : `Comparison Focus (${comparedElements.map((e) => e.symbol).join(", ")})`
          : "Mixed Elements";
      const session = recordQuizResult({
        mode: `${baseModeLabel} · ${diffLabel}`,
        score,
        total: questions.length,
        perElementResults: answers.filter((a) => Boolean(a.slug)),
      });
      setDeckSnapshotSlugs((prev) => Array.from(new Set([...prev, ...(session.missedSlugs || [])])));
      const persistedMode = quizMode === "topic" ? savedPrefs.mode || "trends" : quizMode;
      writeQuizPrefs({ mode: persistedMode, difficulty, count: questionCount, nextRound: roundOffset + 1 });
      setCompletedReview(answers);
      setCompletedSession(session);
    }
  };

  const resetQuiz = (
    newMode = quizMode,
    newDifficulty = difficulty,
    newCount = questionCount,
    nextRoundOffset = 0,
    nextTopic = selectedTopic
  ) => {
    shouldFocusQuestionRef.current = true;
    setDeckSnapshotSlugs([...savedSlugs]);
    setQuizMode(newMode);
    setSelectedTopic(nextTopic);
    setDifficulty(newDifficulty);
    setQuestionCount(newCount);
    setRoundOffset(nextRoundOffset);
    setCurrentIdx(0);
    setSelectedOption(null);
    setAnswers([]);
    setCompletedSession(null);
    setCompletedReview([]);
    setShowWorksheet(false);

    const persistedMode = newMode === "topic" ? savedPrefs.mode || "trends" : newMode;
    writeQuizPrefs({ mode: persistedMode, difficulty: newDifficulty, count: newCount, nextRound: nextRoundOffset });

    // Sync to URL to preserve settings across reload without triggering external-URL reset
    const nextParams = new URLSearchParams(searchParams);
    if (newMode === "topic") {
      nextParams.set("topic", nextTopic);
      nextParams.delete("focus");
      nextParams.delete("element");
      nextParams.delete("ids");
    } else if (newMode !== "element" && newMode !== "compare") {
      nextParams.set("focus", newMode);
      nextParams.delete("topic");
      nextParams.delete("element");
      nextParams.delete("ids");
    }
    nextParams.set("difficulty", newDifficulty);
    nextParams.set("count", String(newCount));
    const nextRouteKey = JSON.stringify([
      nextParams.get("focus"),
      nextParams.get("topic"),
      nextParams.get("element"),
      nextParams.get("ids"),
      nextParams.get("difficulty"),
      Number(nextParams.get("count")),
    ]);
    internalUrlSyncRef.current = nextRouteKey !== routeKey ? nextRouteKey : null;
    setSearchParams(nextParams, { replace: true });
  };

  const handlePracticeAgain = () => {
    resetQuiz(quizMode, difficulty, questionCount, roundOffset + 1);
  };

  const handleRetryMissed = (missedSlugs) => {
    if (!Array.isArray(missedSlugs) || missedSlugs.length === 0) return;
    shouldFocusQuestionRef.current = true;
    const targetMode = missedSlugs.length === 1 ? "element" : "compare";
    setQuizMode(targetMode);
    setRoundOffset((prev) => prev + 1);
    setCurrentIdx(0);
    setSelectedOption(null);
    setAnswers([]);
    setCompletedSession(null);
    setCompletedReview([]);
    setShowWorksheet(false);

    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete("focus");
    if (missedSlugs.length === 1) {
      nextParams.set("element", missedSlugs[0]);
      nextParams.delete("ids");
    } else {
      nextParams.set("ids", missedSlugs.join(","));
      nextParams.delete("element");
    }
    nextParams.set("difficulty", difficulty);
    nextParams.set("count", String(questionCount));
    const nextRouteKey = JSON.stringify([
      nextParams.get("focus"), nextParams.get("element"), nextParams.get("ids"),
      nextParams.get("difficulty"), Number(nextParams.get("count")),
    ]);
    internalUrlSyncRef.current = nextRouteKey !== routeKey ? nextRouteKey : null;
    setSearchParams(nextParams, { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#0b0e14] text-[#e9edf2] flex flex-col">
      <div className="print:hidden">
        <Navbar />
      </div>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2.5">
              <BrainCircuit className="w-7 h-7 text-[#69db7c]" />
              <span>Chemistry Practice &amp; Quiz Studio</span>
            </h1>
            <p className="text-sm text-[#aeb8c4] mt-1">
              Practice electron configurations, periodic trends, and real-world applications. Missed elements are
              automatically added to your Saved Study Deck.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              if (!showWorksheet && isEmptyDeckMode) {
                setQuizMode("trends");
              }
              setShowWorksheet((v) => !v);
            }}
            className="min-h-[44px] px-3.5 py-2 rounded-lg bg-[#161b22] border border-[#ffd43b]/40 text-[#ffd43b] hover:bg-[#ffd43b]/10 text-xs font-semibold flex items-center gap-1.5 shrink-0"
          >
            <Printer className="w-4 h-4" />
            <span>{showWorksheet ? "Back to Interactive Quiz" : "Teacher Worksheet Generator"}</span>
          </button>
        </div>

        {/* Mode, Difficulty & Length Controls */}
        <div className="rounded-xl bg-[#131822] border border-[#242c38] p-4 space-y-3.5 print:hidden">
          {questions.length > 0 && questions.length < questionCount && !completedSession && !showWorksheet && (
            <div className="text-xs text-[#ffd43b] bg-[#ffd43b]/10 border border-[#ffd43b]/30 p-2.5 rounded-lg">
              Showing all {questions.length} unique questions available for your selection (no repeated concepts).
            </div>
          )}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono text-[#7a8694] mr-1">Topic:</span>
            {[
              { id: "trends", label: "Periodic Trends & Valence" },
              { id: "all", label: "Mixed Elements" },
              { id: "topic", label: `Topic Drills (${topicBank?.questions?.length || 600} Qs)` },
              { id: "deck", label: `My Study Deck (${savedSlugs.length})` },
              ...(focusedElement
                ? [{ id: "element", label: `Element Focus: ${focusedElement.name} (${focusedElement.symbol})` }]
                : []),
              ...(comparedElements.length > 0
                ? [
                    {
                      id: "compare",
                      label:
                        comparedElements.length === 1
                          ? `Focused Review (${comparedElements[0].symbol})`
                          : `Comparison (${comparedElements.map((e) => e.symbol).join(", ")})`,
                    },
                  ]
                : []),
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => resetQuiz(m.id, difficulty, questionCount)}
                className={`el-frequent-control min-h-[44px] min-w-[44px] px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                  quizMode === m.id
                    ? "bg-[#4f9dff] text-[#07121f] border-[#4f9dff]"
                    : "bg-[#0e121a] text-[#aeb8c4] border-[#242c38] hover:text-white"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          {quizMode === "topic" && topicBank?.topics && (
            <div className="space-y-2 pt-2 border-t border-[#1e2634]" role="group" aria-label="Curated topic drills">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-mono text-[#7a8694] mr-1">Foundations (10):</span>
                {topicBank.topics.slice(0, 10).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    aria-pressed={selectedTopic === t.id}
                    onClick={() => resetQuiz("topic", difficulty, questionCount, 0, t.id)}
                    className={`el-frequent-control min-h-[44px] min-w-[44px] px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                      selectedTopic === t.id
                        ? "bg-[#4f9dff]/20 border-[#4f9dff] text-white"
                        : "bg-[#0e121a] border-[#242c38] text-[#aeb8c4] hover:text-white"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              {topicBank.topics.length > 10 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-xs font-mono text-[#7a8694] mr-1">Formulas &amp; Spectra (20):</span>
                  {topicBank.topics.slice(10).map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      aria-pressed={selectedTopic === t.id}
                      onClick={() => resetQuiz("topic", difficulty, questionCount, 0, t.id)}
                      className={`el-frequent-control min-h-[44px] min-w-[44px] px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                        selectedTopic === t.id
                          ? "bg-[#4f9dff]/20 border-[#4f9dff] text-white"
                          : "bg-[#0e121a] border-[#242c38] text-[#aeb8c4] hover:text-white"
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-[#1e2634]">
            {/* Difficulty Selector */}
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Quiz difficulty level">
              <span className="text-xs font-mono text-[#7a8694] mr-1">Level:</span>
              {Object.values(QUIZ_DIFFICULTY_META).map((lvl) => (
                <button
                  key={lvl.id}
                  type="button"
                  aria-pressed={difficulty === lvl.id}
                  onClick={() => resetQuiz(quizMode, lvl.id, questionCount)}
                  className={`el-frequent-control min-h-[44px] min-w-[44px] px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                    difficulty === lvl.id
                      ? "bg-[#69db7c]/20 border-[#69db7c] text-white"
                      : "bg-[#0e121a] border-[#242c38] text-[#aeb8c4] hover:text-white"
                  }`}
                >
                  <span>{lvl.label}</span>
                  <span className="hidden md:inline text-[11px] font-normal text-[#8b98a9] ml-1">
                    ({lvl.subtitle})
                  </span>
                </button>
              ))}
            </div>

            {/* Length Selector + Set Cycling */}
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Number of questions">
              <span className="text-xs font-mono text-[#7a8694] mr-1">Length:</span>
              {QUIZ_LENGTH_OPTIONS.map((len) => (
                <button
                  key={len}
                  type="button"
                  aria-pressed={questionCount === len}
                  onClick={() => resetQuiz(quizMode, difficulty, len)}
                  className={`el-frequent-control min-h-[44px] min-w-[44px] px-3 py-1.5 rounded-lg text-xs font-mono font-semibold border transition-all ${
                    questionCount === len
                      ? "bg-[#ffd43b]/20 border-[#ffd43b] text-[#ffd43b]"
                      : "bg-[#0e121a] border-[#242c38] text-[#aeb8c4] hover:text-white"
                  }`}
                >
                  {len} Qs
                </button>
              ))}
              {!isEmptyDeckMode && !completedSession && questions.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    const keepWorksheet = showWorksheet;
                    resetQuiz(quizMode, difficulty, questionCount, roundOffset + 1);
                    if (keepWorksheet) setShowWorksheet(true);
                  }}
                  aria-label={`New Set: load next question set (currently Set ${roundOffset + 1})`}
                  className="el-frequent-control min-h-[44px] min-w-[44px] ml-1 px-3 py-1.5 rounded-lg text-xs font-mono font-semibold bg-[#0e121a] border border-[#2a323d] text-[#7bb6ff] hover:border-[#4f9dff] hover:text-white inline-flex items-center gap-1.5 transition-colors motion-reduce:transition-none"
                >
                  <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                  <span>New Set (#{roundOffset + 1})</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {isEmptyDeckMode ? (
          /* Honest Empty Study Deck State */
          <div
            data-testid="empty-study-deck-notice"
            className="rounded-2xl bg-[#131822] border border-[#242c38] p-6 sm:p-8 text-center space-y-4"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#4f9dff]/15 border border-[#4f9dff]/40 flex items-center justify-center mx-auto text-[#7bb6ff]">
              <BookmarkCheck className="w-6 h-6" />
            </div>
            <div className="space-y-1.5 max-w-xl mx-auto">
              <h2 className="text-xl font-bold text-white">Your Study Deck is currently empty</h2>
              <p className="text-sm text-[#aeb8c4] leading-relaxed">
                You haven&apos;t saved any elements to your Study Deck on this device yet. Bookmark elements from the
                periodic table to build a custom deck, or start a general quiz below. Any elements you miss are
                automatically added to your Study Deck for review.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => resetQuiz("trends")}
                className="px-4 py-2 rounded-xl bg-[#4f9dff] text-[#07121f] hover:bg-[#7bb6ff] text-xs sm:text-sm font-semibold transition-colors"
              >
                Start Periodic Trends &amp; Valence Quiz
              </button>
              <button
                type="button"
                onClick={() => resetQuiz("all")}
                className="px-4 py-2 rounded-xl bg-[#1c232d] border border-[#2a323d] hover:border-[#4f9dff] text-xs sm:text-sm font-semibold text-white transition-colors"
              >
                Quiz Mixed Elements
              </button>
              <Link
                to="/"
                className="px-4 py-2 rounded-xl bg-[#161b22] border border-[#2a323d] hover:border-white text-xs sm:text-sm font-medium text-[#aeb8c4] hover:text-white no-underline"
              >
                Explore Table to Save Elements →
              </Link>
            </div>
          </div>
        ) : showWorksheet ? (
          /* Teacher / Student Printable Worksheet with Separate Student vs Key Modes */
          <div className="rounded-2xl bg-[#131822] border border-[#242c38] p-6 space-y-5 print:border-0 print:bg-white print:text-black">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#242c38] pb-4 print:border-black/20">
              <div>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#ffd43b]/15 text-[#ffd43b] print:hidden">
                  Classroom &amp; Self-Study Worksheet
                </span>
                <h2 className="text-lg font-bold text-white mt-1 print:text-black">
                  {worksheetMode === "student" ? "Student Chemistry Worksheet" : "Chemistry Worksheet Answer Key"} (
                  {questions.length} {questions.length === 1 ? "Question" : "Questions"})
                </h2>
                <a
                  href="/worksheets/"
                  className="text-xs text-[#7bb6ff] hover:underline print:hidden inline-block mt-1"
                >
                  Need pre-formatted A4 or US Letter PDFs? Browse all 30 printable units →
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-2 print:hidden">
                <button
                  type="button"
                  aria-pressed={worksheetMode === "student"}
                  onClick={() => setWorksheetMode("student")}
                  className={`el-frequent-control min-h-[44px] min-w-[44px] px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                    worksheetMode === "student"
                      ? "bg-[#69db7c]/20 border-[#69db7c] text-white"
                      : "bg-[#0e121a] border-[#242c38] text-[#aeb8c4]"
                  }`}
                >
                  Student worksheet (no keys)
                </button>
                <button
                  type="button"
                  aria-pressed={worksheetMode === "key"}
                  onClick={() => setWorksheetMode("key")}
                  className={`el-frequent-control min-h-[44px] min-w-[44px] px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                    worksheetMode === "key"
                      ? "bg-[#ffd43b]/20 border-[#ffd43b] text-[#ffd43b]"
                      : "bg-[#0e121a] border-[#242c38] text-[#aeb8c4]"
                  }`}
                >
                  Answer key
                </button>
                <button
                  type="button"
                  onClick={() => printWorksheetIsolated(questions, worksheetMode)}
                  className="el-frequent-control min-h-[44px] min-w-[44px] px-3.5 py-2 rounded-lg bg-[#4f9dff] text-[#07121f] font-semibold text-xs flex items-center gap-1.5"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / Save PDF</span>
                </button>
              </div>
            </div>

            {worksheetMode === "student" ? (
              <div className="space-y-4">
                {questions.map((q, idx) => (
                  <div
                    key={q.id}
                    className="p-4 rounded-xl bg-[#0e121a] border border-[#242c38] space-y-2 break-inside-avoid print:bg-white print:border-black/20"
                  >
                    <p className="text-sm font-semibold text-white print:text-black">
                      {idx + 1}. {q.prompt}
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#aeb8c4] pl-4 list-disc print:text-black">
                      {q.options.map((opt) => (
                        <li key={opt.slug}>{opt.label}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {questions.map((q, idx) => {
                  const correctOpt = q.options.find((o) => o.slug === q.correctSlug);
                  return (
                    <div
                      key={q.id}
                      className="p-4 rounded-xl bg-[#0e121a] border border-[#242c38] space-y-1.5 break-inside-avoid print:bg-white print:border-black/20"
                    >
                      <p className="text-sm font-semibold text-white print:text-black">
                        {idx + 1}. {q.prompt}
                      </p>
                      <p className="text-xs font-mono text-[#69db7c] print:text-black">
                        Answer: {correctOpt?.label || q.target?.name || ""}
                      </p>
                      <p className="text-xs text-[#aeb8c4] print:text-black">{q.explanation}</p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ) : completedSession ? (
          /* Quiz Summary, Actionable Chemistry Review & Next-Set Progression */
          <div className="rounded-2xl bg-[#131822] border border-[#242c38] p-6 sm:p-8 text-center space-y-5">
            <div className="w-16 h-16 rounded-2xl bg-[#69db7c]/15 border border-[#69db7c] flex items-center justify-center mx-auto text-[#69db7c]">
              <Award className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <span className="text-xs font-mono uppercase text-[#69db7c]">
                Set #{roundOffset + 1} Saved to Study Progress
              </span>
              <h2
                ref={summaryHeadingRef}
                tabIndex={-1}
                className="text-2xl sm:text-3xl font-extrabold text-white focus:outline-none"
              >
                You scored {completedSession.score} / {completedSession.total} ({completedSession.accuracy}%)
              </h2>
              <p className="text-sm text-[#aeb8c4]">
                Mode: {completedSession.mode} • Mastery map and study deck updated.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={handlePracticeAgain}
                className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#4f9dff] text-[#07121f] hover:bg-[#7bb6ff] text-xs sm:text-sm font-semibold flex items-center gap-2 transition-colors motion-reduce:transition-none"
              >
                <RotateCcw className="w-4 h-4 shrink-0" />
                <span>Practice Again (New Set)</span>
              </button>
              {completedSession.missedSlugs?.length > 0 && (
                <button
                  type="button"
                  onClick={() => handleRetryMissed(completedSession.missedSlugs)}
                  className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#ff6b6b]/15 border border-[#ff6b6b]/50 hover:bg-[#ff6b6b]/25 text-xs sm:text-sm font-semibold text-[#ffa8a8] flex items-center gap-2 transition-colors motion-reduce:transition-none"
                >
                  <BrainCircuit className="w-4 h-4 shrink-0" />
                  <span>Retry Missed ({completedSession.missedSlugs.length})</span>
                </button>
              )}
              {completedSession.missedSlugs?.length === 0 && difficulty !== "hard" && (
                <button
                  type="button"
                  onClick={() => resetQuiz(quizMode, difficulty === "easy" ? "standard" : "hard", questionCount, 0)}
                  className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#69db7c]/15 border border-[#69db7c]/50 hover:bg-[#69db7c]/25 text-xs sm:text-sm font-semibold text-[#8ce99a] flex items-center gap-2 transition-colors motion-reduce:transition-none"
                >
                  <ArrowRight className="w-4 h-4 shrink-0" />
                  <span>Try {difficulty === "easy" ? "Standard" : "Hard"} Level</span>
                </button>
              )}
              {quizMode !== "deck" && savedSlugs.length > 0 && (
                <button
                  type="button"
                  onClick={() => resetQuiz("deck")}
                  className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#1a2436] border border-[#4f9dff] hover:bg-[#4f9dff]/20 text-xs sm:text-sm font-semibold text-[#7bb6ff] flex items-center gap-2 transition-colors motion-reduce:transition-none"
                >
                  <BookmarkCheck className="w-4 h-4 shrink-0" />
                  <span>Practice My Study Deck ({savedSlugs.length})</span>
                </button>
              )}
              <Link
                to="/saved"
                className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#1c232d] border border-[#2a323d] hover:border-white text-xs sm:text-sm font-semibold text-white flex items-center gap-2 no-underline transition-colors motion-reduce:transition-none"
              >
                <BookmarkCheck className="w-4 h-4 shrink-0" />
                <span>View Saved Progress &amp; Mastery →</span>
              </Link>
            </div>

            <QuizRoundReview items={completedReview} />
          </div>
        ) : !currentQ ? (
          <div className="rounded-2xl bg-[#131822] border border-[#242c38] p-6 text-center text-sm text-[#aeb8c4]">
            {topicLoadError ? "Could not load topic questions. Switch back to another quiz mode above." : "Loading topic questions..."}
          </div>
        ) : (
          /* Active Question Card */
          <div className="rounded-2xl bg-[#131822] border border-[#242c38] p-5 sm:p-6 space-y-5 shadow-xl">
            <div className="flex items-center justify-between text-xs font-mono text-[#8b98a9]">
              <span>
                Question {safeCurrentIdx + 1} of {questions.length}
              </span>
              {currentQ.target ? (
                <span
                  className="px-2 py-0.5 rounded border"
                  style={{
                    color: CATEGORY_META[currentQ.target.category]?.hex,
                    borderColor: `${CATEGORY_META[currentQ.target.category]?.hex}44`,
                  }}
                >
                  Target: Period {currentQ.target.period}
                </span>
              ) : (
                <span className="px-2 py-0.5 rounded border border-[#4f9dff]/40 text-[#7bb6ff]">
                  {currentQ.topicLabel} · {currentQ.difficultyLabel}
                </span>
              )}
            </div>

            <h2 className="text-lg sm:text-xl font-bold text-white leading-snug">{currentQ.prompt}</h2>

            <div className="grid grid-cols-1 gap-2.5">
              {currentQ.options.map((opt, optIdx) => {
                const isSelected = selectedOption === opt.slug;
                const isCorrect = opt.slug === currentQ.correctSlug;
                let btnStyle = "bg-[#1a212d] border-[#2a323d] text-[#e9edf2] hover:border-[#4f9dff]";
                if (selectedOption !== null) {
                  if (isCorrect) {
                    btnStyle = "bg-[#69db7c]/20 border-[#69db7c] text-white font-semibold";
                  } else if (isSelected) {
                    btnStyle = "bg-[#ff6b6b]/20 border-[#ff6b6b] text-white";
                  } else {
                    btnStyle = "bg-[#141922] border-[#242c38] text-[#7a8694] opacity-60";
                  }
                }

                return (
                  <button
                    key={opt.slug}
                    ref={optIdx === 0 ? firstOptionRef : null}
                    type="button"
                    disabled={selectedOption !== null}
                    onClick={() => handleSelectOption(opt.slug)}
                    className={`w-full p-3.5 rounded-xl border text-left text-xs sm:text-sm flex items-center justify-between gap-3 transition-all ${btnStyle}`}
                  >
                    <span className="font-mono">{opt.label}</span>
                    {selectedOption !== null && isCorrect && <CheckCircle2 className="w-4 h-4 text-[#69db7c] shrink-0" />}
                    {selectedOption !== null && isSelected && !isCorrect && (
                      <XCircle className="w-4 h-4 text-[#ff6b6b] shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {selectedOption !== null && (
              <div className="p-4 rounded-xl bg-[#0e121a] border border-[#242c38] space-y-3">
                <p className="text-xs sm:text-sm text-[#aeb8c4] leading-relaxed">
                  <strong className={selectedOption === currentQ.correctSlug ? "text-[#69db7c]" : "text-[#ffa94d]"}>
                    {selectedOption === currentQ.correctSlug ? "Correct! " : "Scientific Explanation: "}
                  </strong>
                  {currentQ.explanation}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  {currentQ.target ? (
                    <div className="flex items-center gap-2">
                      <Link
                        to={`/element/${currentQ.target.slug}`}
                        className="text-xs text-[#7bb6ff] hover:underline"
                      >
                        Open {currentQ.target.name} article →
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleSavedSlug(currentQ.target.slug)}
                        className="text-xs px-2.5 py-1 rounded bg-[#1c232d] border border-[#2a323d] text-[#aeb8c4] hover:text-white"
                      >
                        {savedSlugs.includes(currentQ.target.slug) ? "Saved in Deck ✓" : "+ Save to Deck"}
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#7bb6ff]">
                      {Array.isArray(currentQ.sources) &&
                        currentQ.sources.map((src) => (
                          <a
                            key={src.url}
                            href={src.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:underline"
                          >
                            {src.title}
                          </a>
                        ))}
                    </div>
                  )}
                  <button
                    ref={nextButtonRef}
                    type="button"
                    onClick={handleNext}
                    className="min-h-[44px] px-4 py-2 rounded-lg bg-[#4f9dff] text-[#07121f] font-semibold text-xs sm:text-sm flex items-center gap-1.5 hover:bg-[#7bb6ff]"
                  >
                    <span>{safeCurrentIdx + 1 < questions.length ? "Next Question" : "Finish & Save Progress"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}