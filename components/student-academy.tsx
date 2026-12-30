"use client";

import React, { useEffect, useMemo, useState } from "react";
import {IconBadge,LearningGlyph,academyVisual,serviceVisual} from "@/components/learning-icons";
import { GROUP_MATH_BANK, sampleMathQuestions } from "@/lib/group-math-bank";
import { ENGLISH_LEVELS } from "@/lib/group-english-bank";
import EnglishLevelPractice from "@/components/english-level-practice";
import SchoolBankPractice from '@/components/school-bank-practice';
import StudentExtraPractice from "@/components/student-extra-practice";
import {
  FOUNDATION_LESSONS,
  calculateFoundationProgress,
  calculateFoundationScore,
  calculateFoundationXP,
  getFoundationLesson,
  getNextFoundationLesson,
  isFoundationLessonUnlocked,
  isFoundationPassed,
} from "@/lib/english/foundation-data";

/* =========================================================
   TYPES
========================================================= */

type TrackId =
  | "pisa"
  | "english"
  | "math"
  | "science"
  | "logic"
  | "president"
  | "olympiad";

type Screen =
  | "school-bank"
  | "academy"
  | "science"
  | "olympiad"
  | "math"
  | "english"
  | "english-practice"
  | "foundation"
  | "lesson"
  | "test"
  | "result";

type LessonTab =
  | "learn"
  | "words"
  | "grammar"
  | "speak"
  | "practice"
  | "reading"
  | "writing";

type FoundationProgress = {
  completedLessonIds: string[];
  xp: number;
  streak: number;
  lastStudyDate: string | null;
  lessonScores: Record<string, number>;
};

type QuestionType =
  | "choose"
  | "fill"
  | "build"
  | "correct"
  | "translate"
  | "match"
  | "reading"
  | "dialogue";

type TestQuestion = {
  type?: QuestionType;
  question: string;
  options?: string[];
  answer: string;
  explanation?: string;
  passage?: string;
};

type Props = {
  onBack?: () => void;
  onPisa?: () => void;
  onLogic?: () => void;
  onPresident?: () => void;
  onAI?: () => void;
  onSchoolRanking?: () => void;
};

const STORAGE_KEY = "menejerlik-foundation-progress-v4";
const PASS_PERCENT = 70;
const TEST_SIZE = 15;

const DEFAULT_PROGRESS: FoundationProgress = {
  completedLessonIds: [],
  xp: 0,
  streak: 0,
  lastStudyDate: null,
  lessonScores: {},
};

/* =========================================================
   STORAGE AND HELPERS
========================================================= */

function loadProgress(): FoundationProgress {
  if (typeof window === "undefined") return DEFAULT_PROGRESS;

  try {
    const raw =
      localStorage.getItem(STORAGE_KEY) ??
      localStorage.getItem("menejerlik-foundation-progress-v3");

    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw);

    return {
      completedLessonIds: Array.isArray(parsed.completedLessonIds)
        ? parsed.completedLessonIds
        : [],
      xp: Number(parsed.xp) || 0,
      streak: Number(parsed.streak) || 0,
      lastStudyDate: parsed.lastStudyDate ?? null,
      lessonScores:
        parsed.lessonScores && typeof parsed.lessonScores === "object"
          ? parsed.lessonScores
          : {},
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

function saveProgress(progress: FoundationProgress) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Storage may be disabled by the browser.
  }
}

function todayKey() {
  return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Tashkent",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
}

function updateStreak(progress: FoundationProgress): FoundationProgress {
  const today = todayKey();
  if (progress.lastStudyDate === today) return progress;

  if (!progress.lastStudyDate) {
    return { ...progress, streak: 1, lastStudyDate: today };
  }

  const previous = new Date(`${progress.lastStudyDate}T00:00:00`);
  const current = new Date(`${today}T00:00:00`);
  const diff = Math.round(
    (current.getTime() - previous.getTime()) / (1000 * 60 * 60 * 24),
  );

  return {
    ...progress,
    streak: diff === 1 ? progress.streak + 1 : 1,
    lastStudyDate: today,
  };
}

function visibleStreak(progress:FoundationProgress){
  if(!progress.lastStudyDate)return 0;
  const difference=(Date.parse(todayKey()+"T00:00:00Z")-Date.parse(progress.lastStudyDate+"T00:00:00Z"))/86400000;
  return difference>=0&&difference<=1?progress.streak:0;
}

function safePercentage(value: number) {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(100, Math.round(value)));
}

function normalizeAnswer(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[.!?]+$/g, "")
    .replace(/\s+/g, " ");
}

function getQuestionType(question: TestQuestion): QuestionType {
  if (question.type) return question.type;
  return question.options?.length ? "choose" : "fill";
}

function getQuestionLabel(type: QuestionType) {
  const labels: Record<QuestionType, string> = {
    choose: "Variantni tanlang",
    fill: "Bo‘sh joyni to‘ldiring",
    build: "Gap tuzing",
    correct: "Xatoni tuzating",
    translate: "Tarjima qiling",
    match: "Mos javobni tanlang",
    reading: "Matnni tushunish",
    dialogue: "Dialogni davom ettiring",
  };
  return labels[type];
}

const icons = {
  arrow: "→",
  back: "←",
  check: "✓",
  lock: "🔒",
  star: "⭐",
  fire: "🔥",
};

const tracks: {
  id: TrackId;
  icon: string;
  title: string;
  description: string;
  meta: string;
}[] = [
  {
    id: "pisa",
    icon: "🌍",
    title: "PISA",
    description: "Hayotiy vaziyatlar, grafiklar, mantiq va savodxonlik.",
    meta: "Adaptive Assessment",
  },
  {
    id: "english",
    icon: "🇬🇧",
    title: "English Academy",
    description: "Foundationdan C2 gacha bosqichma-bosqich ingliz tili.",
    meta: "8 bosqich · 240 savol",
  },
  {
    id: "math",
    icon: "📐",
    title: "Matematika",
    description: "1–11-sinflar: har biriga 30 ta matematika va mantiqiy savol.",
    meta: "330 ta savol",
  },
  {
    id: "science",
    icon: "🔬",
    title: "Fanlar",
    description: "Tabiiy fanlar va ilmiy fikrlash.",
    meta: "30 savol · 3 bosqich",
  },
  {
    id: "logic",
    icon: "🧠",
    title: "Mantiq",
    description: "Analitik fikrlash, pattern va muammo yechish.",
    meta: "Logic Arena",
  },
  {
    id: "president",
    icon: "🏫",
    title: "Prezident maktabi",
    description: "Tanlov va imtihon formatidagi topshiriqlar.",
    meta: "Challenge",
  },
  {
    id: "olympiad",
    icon: "🏆",
    title: "Olimpiada",
    description: "Yuqori darajadagi masalalar va musobaqa tayyorgarligi.",
    meta: "30 savol · 3 bosqich",
  },
];
const englishLevels = ENGLISH_LEVELS;

/* =========================================================
   STYLES
========================================================= */

const styles = `
.sa-root{min-height:calc(100dvh - var(--header-height) - 60px);background:transparent;color:var(--foreground);padding:0;font-family:inherit}
.sa-container{width:100%;max-width:1080px;margin:0 auto}.sa-lesson-screen{width:100%;max-width:920px;margin:0 auto}
.sa-topbar{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:18px}.sa-brand{font-size:12px;color:var(--muted-foreground);letter-spacing:.1em;text-transform:uppercase;font-weight:650}
.sa-back{border:1px solid var(--border);background:var(--muted);color:white;border-radius:14px;padding:10px 14px;cursor:pointer;font-size:13px;font-weight:750}
.sa-hero{position:relative;overflow:hidden;border:1px solid var(--border);border-radius:22px;padding:30px;background:var(--brand-hero);box-shadow:var(--surface-shadow);margin-bottom:18px}
.sa-kicker{font-size:11px;font-weight:700;letter-spacing:.15em;text-transform:uppercase;color:#bfdbfe}.sa-title{margin:8px 0;font-size:clamp(30px,5vw,48px);line-height:1.02;font-weight:750;letter-spacing:-.035em}
.sa-subtitle{max-width:700px;color:#dbeafe;line-height:1.7;margin:0;font-size:14px}.sa-hero-actions{display:flex;flex-wrap:wrap;gap:9px;margin-top:22px}
.sa-grid{display:grid;gap:14px}.sa-grid-4{grid-template-columns:repeat(4,minmax(0,1fr))}.sa-grid-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sa-grid-2{grid-template-columns:repeat(2,minmax(0,1fr))}
.sa-stat,.sa-card,.sa-content-card,.sa-feature,.sa-result-stat{border:1px solid var(--border);background:var(--card);border-radius:16px;padding:17px;box-shadow:var(--surface-shadow)}
.sa-stat-icon{font-size:22px}.sa-stat-value{font-size:25px;font-weight:750;margin-top:5px}.sa-stat-label{color:var(--muted-foreground);font-size:11px;margin-top:3px}
.sa-section{margin-top:26px}.sa-section-head{display:flex;justify-content:space-between;align-items:end;gap:10px;margin-bottom:13px}.sa-section-title{font-size:20px;font-weight:750}.sa-section-caption{color:var(--muted-foreground);font-size:12px;margin-top:3px}
.sa-track{cursor:pointer;min-height:170px}.sa-track-icon{font-size:31px;margin-bottom:10px}.sa-track-title{font-size:17px;font-weight:700}.sa-track-desc{color:var(--muted-foreground);line-height:1.55;font-size:13px;margin-top:5px}.sa-track-footer{display:flex;justify-content:space-between;gap:10px;margin-top:16px;color:var(--muted-foreground);font-size:12px}
.sa-progress{height:7px;background:var(--muted);border-radius:99px;overflow:hidden;margin-top:11px}.sa-progress>div{height:100%;border-radius:inherit;background:#159487;transition:width .45s ease}
.sa-level{cursor:pointer}.sa-level-active{border-color:var(--ring);background:var(--accent)}.sa-level-lock{opacity:.58}.sa-level-number{color:var(--primary);font-size:11px;font-weight:750;letter-spacing:.09em}.sa-level-name{font-size:18px;font-weight:750;margin-top:5px}.sa-level-meta{color:var(--muted-foreground);font-size:12px;margin-top:6px}
.sa-badge{display:inline-flex;align-items:center;gap:5px;border-radius:999px;padding:6px 10px;font-size:11px;font-weight:650;background:var(--muted);color:var(--muted-foreground);white-space:nowrap}.sa-badge.green{background:rgba(34,197,94,.12);color:var(--success-text)}.sa-badge.blue{background:var(--accent);color:var(--primary)}.sa-badge.gold{background:rgba(234,179,8,.12);color:var(--warning-text)}
.sa-lesson-list{display:grid;gap:10px}.sa-lesson{display:grid;grid-template-columns:46px 1fr auto;gap:13px;align-items:center;padding:15px;border:1px solid var(--border);background:var(--muted);border-radius:14px;cursor:pointer}.sa-lesson.locked{opacity:.46;cursor:default}.sa-lesson.done{border-color:rgba(34,197,94,.28)}.sa-lesson-number{width:42px;height:42px;display:grid;place-items:center;border-radius:14px;background:var(--accent);color:var(--primary);font-weight:750}.sa-lesson.done .sa-lesson-number{background:rgba(34,197,94,.16);color:var(--success-text)}.sa-lesson-title{font-weight:700}.sa-lesson-subtitle{color:var(--muted-foreground);font-size:12px;margin-top:3px}
.sa-lesson-hero{border-radius:22px;padding:26px;background:var(--brand-hero);border:1px solid var(--border);margin-bottom:15px}.sa-lesson-big-title{font-size:clamp(27px,5vw,43px);font-weight:750;margin:7px 0;letter-spacing:-.03em}.sa-lesson-desc{color:#dbeafe;line-height:1.6}
.sa-tabs{display:flex;gap:7px;overflow-x:auto;padding:4px 0 11px;margin-bottom:12px;scrollbar-width:none}.sa-tab{white-space:nowrap;border:1px solid var(--border);background:var(--muted);color:var(--muted-foreground);border-radius:13px;padding:9px 12px;cursor:pointer;font-size:12px;font-weight:650}.sa-tab.active{background:#08766b;color:white;border-color:var(--primary)}
.sa-content-card{border-radius:16px;padding:20px;margin-bottom:12px}.sa-content-title{font-size:18px;font-weight:750;margin-bottom:14px}.sa-example{border-left:3px solid var(--primary);background:var(--accent);padding:12px 14px;border-radius:0 13px 13px 0;margin:8px 0;line-height:1.55}
.sa-word-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.sa-word{padding:14px;border-radius:15px;background:var(--muted);border:1px solid var(--border)}.sa-word strong{display:block;font-size:15px}.sa-word span{color:var(--muted-foreground);font-size:12px}
.sa-dialogue{display:grid;gap:9px}.sa-bubble{max-width:82%;padding:12px 14px;border-radius:12px;background:var(--muted);line-height:1.5}.sa-bubble:nth-child(even){margin-left:auto;background:var(--accent)}.sa-bubble-label{color:var(--primary);font-size:10px;font-weight:700;margin-bottom:3px;text-transform:uppercase}
.sa-action{width:100%;border:0;border-radius:12px;padding:15px 18px;background:#08766b;color:white;font-weight:700;cursor:pointer;font-size:14px;transition:.2s ease}.sa-action:hover:not(:disabled){filter:brightness(1.08);transform:translateY(-1px)}.sa-action:disabled{cursor:not-allowed;opacity:.45}.sa-action.secondary{background:var(--muted);border:1px solid var(--border)}.sa-action.success{background:#137547}
.sa-test-header{position:sticky;top:var(--header-height);z-index:20;backdrop-filter:blur(18px);background:color-mix(in srgb,var(--background) 94%,transparent);padding:8px 0}.sa-test-question{font-size:21px;font-weight:700;line-height:1.48;margin-bottom:12px}.sa-options{display:grid;gap:9px}.sa-option{width:100%;display:flex;align-items:flex-start;text-align:left;border:1px solid var(--border);background:var(--muted);color:var(--foreground);border-radius:16px;padding:14px;cursor:pointer;font-weight:650;line-height:1.45}.sa-option.selected{border-color:var(--primary);background:var(--accent)}.sa-option-letter{flex:0 0 auto;display:inline-grid;place-items:center;width:29px;height:29px;border-radius:9px;background:var(--muted);margin-right:10px;font-size:12px;font-weight:700}
.sa-test-nav{display:flex;gap:9px;margin-top:12px}.sa-test-nav>button{flex:1}.sa-question-dots{display:flex;gap:5px;overflow-x:auto;padding:5px 0;margin-top:10px}.sa-question-dot{flex:0 0 auto;width:24px;height:6px;border-radius:99px;background:var(--muted)}.sa-question-dot.active{background:#159487}.sa-question-dot.done{background:#22c55e}
.sa-result{text-align:center;padding:38px 20px}.sa-result-icon{font-size:65px}.sa-result-score{font-size:56px;font-weight:750;margin:8px 0;letter-spacing:-.04em}.sa-xp{display:inline-flex;padding:8px 13px;border-radius:999px;background:rgba(234,179,8,.12);color:var(--warning-text);font-weight:700}.sa-result-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;margin:22px 0}.sa-result-stat strong{display:block;font-size:21px}.sa-result-stat span{color:var(--muted-foreground);font-size:11px}
.sa-feature-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.sa-feature-icon{font-size:23px}.sa-feature-title{margin-top:8px;font-weight:700}.sa-feature-text{margin-top:4px;color:var(--muted-foreground);font-size:12px;line-height:1.5}.sa-callout{border:1px solid var(--border);background:var(--accent);border-radius:20px;padding:16px}.sa-empty{padding:25px 15px;text-align:center;color:var(--muted-foreground)}.sa-writing{width:100%;min-height:110px;resize:vertical;border-radius:14px;border:1px solid var(--border);background:var(--card);color:white;padding:13px;outline:none;box-sizing:border-box;font:inherit}.sa-small{color:var(--muted-foreground);font-size:12px;line-height:1.55}.sa-divider{height:1px;background:var(--muted);margin:16px 0}
@media(max-width:820px){.sa-grid-4{grid-template-columns:repeat(2,minmax(0,1fr))}.sa-grid-3,.sa-feature-grid{grid-template-columns:1fr}}
@media(max-width:650px){.sa-root{padding:11px}.sa-hero{padding:22px;border-radius:24px}.sa-grid-2,.sa-word-grid{grid-template-columns:1fr}.sa-lesson{grid-template-columns:43px 1fr}.sa-lesson>.sa-badge{grid-column:2;justify-self:start}.sa-result-grid{grid-template-columns:1fr}.sa-lesson-big-title{font-size:31px}.sa-test-question{font-size:18px}}

.sa-root .sa-hero,.sa-root .sa-lesson-hero{color:#fff;border-color:transparent}
.sa-root .sa-hero .sa-badge,.sa-root .sa-lesson-hero .sa-badge{background:rgba(255,255,255,.13);color:#fff}
.sa-root .sa-hero .sa-action.secondary,.sa-root .sa-lesson-hero .sa-action.secondary{background:rgba(255,255,255,.11);color:#fff;border-color:rgba(255,255,255,.2)}
.sa-root .sa-back,.sa-root .sa-action.secondary,.sa-root .sa-writing{color:var(--foreground)}
.sa-root .sa-hero .sa-action:not(.secondary){background:#fff;color:#103c3c}
.sa-root .sa-option{background:var(--card);min-height:48px;overflow-wrap:anywhere}
.sa-root .sa-option.selected{background:var(--accent);color:var(--accent-foreground)}
.sa-root .sa-card:hover:not(:disabled),.sa-root button.sa-lesson:hover:not(:disabled){border-color:var(--ring)}
.sa-root .sa-track:disabled{opacity:.6}
.sa-root .sa-lesson-title,.sa-root .sa-track-title{overflow-wrap:anywhere}
.sa-root .sa-stat-label,.sa-root .sa-section-caption,.sa-root .sa-small{font-size:13px}
.sa-root .sa-section-title{font-weight:700}
.sa-root .sa-hero .sa-subtitle,.sa-root .sa-lesson-desc{color:#d2ebe5}
.sa-root .sa-result-grid{grid-template-columns:repeat(3,minmax(0,1fr))}
@media(max-width:650px){.sa-root{padding:0}.sa-root .sa-hero{padding:20px;border-radius:20px}.sa-root .sa-title{font-size:28px}.sa-root .sa-result-grid{gap:5px}.sa-root .sa-result-stat{padding:10px 5px}.sa-root .sa-result-stat span{font-size:11px}.sa-root .sa-hero-actions>.sa-action{flex:1 1 100%;width:100%!important}}

.sa-resume{display:flex;align-items:center;justify-content:space-between;gap:12px;background:var(--accent);border-color:var(--ring);text-align:left;width:100%;margin-bottom:12px}
.sa-filter{margin-bottom:10px}.sa-search{width:100%;min-height:44px;padding:11px 13px;border:1px solid var(--input);background:var(--card);border-radius:12px;color:var(--foreground);margin-bottom:12px}
.sa-tabs{position:sticky;top:var(--header-height);z-index:15;background:var(--background);padding-block:8px}
.sa-tab{min-height:44px;font-size:13px}
.sa-lesson:not(.locked){background:var(--card)}.sa-lesson.locked{opacity:.65}.sa-root button.sa-level:disabled{cursor:not-allowed}
@media(max-width:520px){.sa-resume{flex-direction:column;align-items:stretch}.sa-resume .platform-action{width:100%}}

/* Match the Bilim AI shell, including standalone practice screens. */
.sa-root,.sa-lesson-screen{min-width:0}
.sa-root .sa-card,.sa-root .sa-stat,.sa-root .sa-content-card,.sa-root .sa-result-stat,.sa-root .sa-feature{border-radius:18px}
.sa-root .sa-topbar{margin-bottom:16px}.sa-root .sa-brand{font-size:13px;letter-spacing:0;text-transform:none;line-height:1.3}
.sa-root .sa-hero,.sa-root .sa-lesson-hero{border-radius:24px;background:var(--brand-hero)}
.sa-root .sa-title{font-size:clamp(30px,4.5vw,42px);letter-spacing:-.045em;line-height:1.12}
.sa-root .sa-hero-actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.sa-root .sa-hero-actions>.sa-action{width:100%!important;min-height:48px;padding:12px 14px;overflow-wrap:anywhere}
.sa-root .sa-action{border-radius:13px;min-height:46px;line-height:1.4}
.sa-root .sa-action.secondary{background:var(--card);color:var(--foreground);border:1px solid var(--input)}
.sa-root .sa-hero .sa-action.secondary,.sa-root .sa-lesson-hero .sa-action.secondary{background:rgba(255,255,255,.10);color:#fff;border-color:rgba(255,255,255,.24)}
.sa-root .sa-hero .sa-action:not(.secondary){color:#143b42;background:#effff9}
.sa-root .sa-back{border-radius:12px;min-height:42px;color:var(--foreground)}
.sa-root .sa-card,.sa-root .sa-stat,.sa-root .sa-feature,.sa-root .sa-content-card{min-width:0}
.sa-root .sa-track{min-height:146px;display:flex;flex-direction:column;gap:5px;transition:border-color .15s,box-shadow .15s}
.sa-root .sa-track:hover{box-shadow:0 6px 18px rgba(18,61,56,.08)}
.sa-root .sa-track-icon{font-size:28px;margin-bottom:4px;width:45px;height:45px;display:grid;place-items:center;background:var(--accent);border-radius:13px}
.sa-root .sa-track-footer{margin-top:auto;padding-top:8px}
.sa-root .sa-track-desc{font-size:13px;line-height:1.5}
.sa-root .sa-option{border-radius:15px;min-height:55px;align-items:center;padding:13px;line-height:1.55;font-size:15px}
.sa-root .sa-option.selected{box-shadow:inset 0 0 0 1px var(--primary)}
.sa-root .sa-option.selected .sa-option-letter{background:#08766b;color:white}
.sa-root .sa-option-letter{width:33px;height:33px}
.sa-root .sa-result-score{color:var(--primary);font-variant-numeric:tabular-nums}
.sa-root .sa-writing{color:var(--foreground)}
.sa-root .sa-test-nav>button{min-width:0;overflow-wrap:anywhere}
.sa-root .sa-stat-value,.sa-root .sa-result-stat strong{font-variant-numeric:tabular-nums;color:var(--primary)}
@media(max-width:650px){.sa-root .sa-hero{border-radius:21px;padding:20px}.sa-root .sa-title{font-size:29px}.sa-root .sa-grid-2{gap:10px}.sa-root .sa-hero-actions>.sa-action{font-size:12px;padding:10px 8px}.sa-root .sa-section-head{align-items:flex-start;flex-wrap:wrap}.sa-root .sa-stat{padding:13px}.sa-root .sa-option{font-size:14px}.sa-root .sa-content-card{padding:15px}}
@media(max-width:360px){.sa-root .sa-hero-actions{grid-template-columns:1fr}.sa-root .sa-test-nav>button{font-size:12px;padding-inline:8px}}
`;

/* =========================================================
   MAIN COMPONENT
========================================================= */

export default function StudentAcademy({ onBack, onPisa, onLogic, onPresident, onAI, onSchoolRanking }: Props) {
  const [screen, setScreen] = useState<Screen>("academy");
  const [englishCode,setEnglishCode] = useState(12);
  function openEnglishPractice(code:number){setEnglishCode(code);setScreen("english-practice");}
  const [lessonFilter,setLessonFilter]=useState<"all"|"available"|"completed">("all");
  const [lessonQuery,setLessonQuery]=useState("");
  const [progress, setProgress] = useState<FoundationProgress>(DEFAULT_PROGRESS);
  const [progressReady,setProgressReady]=useState(false);
  const [selectedLessonId, setSelectedLessonId] = useState("foundation-01");
  const [testAnswers, setTestAnswers] = useState<Record<number, string>>({});
  const [testIndex, setTestIndex] = useState(0);
  const [testScore, setTestScore] = useState<number | null>(null);
  const [testCorrect, setTestCorrect] = useState(0);
  const [practiceAnswers, setPracticeAnswers] = useState<Record<number, string>>({});

  useEffect(() => {
    setProgress(loadProgress());
    setProgressReady(true);
  }, []);

  useEffect(() => {
    if(progressReady)saveProgress(progress);
  }, [progress,progressReady]);

  const currentLesson = getFoundationLesson(selectedLessonId);
  const currentMeta = (currentLesson as any)?.meta ?? {};
  const currentLessonQuestions = (currentMeta.test ?? []) as TestQuestion[];
  const nextLesson = currentLesson
    ? getNextFoundationLesson(currentLesson.id)
    : undefined;
  const courseTotal = FOUNDATION_LESSONS.length;
  const completedCount = progress.completedLessonIds.length;
  const foundationComplete = completedCount >= courseTotal;
  const nextAvailable = FOUNDATION_LESSONS.find(lesson => !progress.completedLessonIds.includes(lesson.id) && isFoundationLessonUnlocked(lesson.number,progress.completedLessonIds));
  const filteredLessons = FOUNDATION_LESSONS.filter(lesson => { const completed=progress.completedLessonIds.includes(lesson.id); const unlocked=isFoundationLessonUnlocked(lesson.number,progress.completedLessonIds); return (lessonFilter==="all" || (lessonFilter==="completed" ? completed : unlocked&&!completed)) && (lesson.title+" "+lesson.subtitle+" "+lesson.number).toLowerCase().includes(lessonQuery.trim().toLowerCase()); });

  const foundationProgress = useMemo(
    () => safePercentage(calculateFoundationProgress(progress.completedLessonIds)),
    [progress.completedLessonIds],
  );

  const averageScore = useMemo(() => {
    const values = Object.values(progress.lessonScores);
    if (!values.length) return 0;
    return safePercentage(
      values.reduce((sum, value) => sum + Number(value || 0), 0) / values.length,
    );
  }, [progress.lessonScores]);

  function openTrack(id: TrackId) {
    if (id === "pisa") {
      onPisa?.();
      return;
    }
    if (id === "english") {
      setScreen("english");
      return;
    }
    if (id === "math") {
      setScreen("math");
      return;
    }
    if (id === "logic") {
      onLogic?.();
      return;
    }
    if (id === "president") {
      onPresident?.();
      return;
    }
    if (id === "science" || id === "olympiad") setScreen(id);
  }

  function openFoundation() {
    const firstIncomplete =
      FOUNDATION_LESSONS.find(
        (lesson) =>
          !progress.completedLessonIds.includes(lesson.id) &&
          isFoundationLessonUnlocked(lesson.number, progress.completedLessonIds),
      ) ?? FOUNDATION_LESSONS[0];

    if (!firstIncomplete) return;
    setSelectedLessonId(firstIncomplete.id);
    setScreen("foundation");
  }

  function openLesson(lessonId: string) {
    const selected = getFoundationLesson(lessonId);
    if (!selected) return;
    if (!isFoundationLessonUnlocked(selected.number, progress.completedLessonIds)) return;

    setSelectedLessonId(lessonId);
    setPracticeAnswers({});
    resetTest();
    setScreen("lesson");
  }

  function resetTest() {
    setTestAnswers({});
    setTestIndex(0);
    setTestScore(null);
    setTestCorrect(0);
  }

  function beginTest() {
    if (!currentLesson || !currentLessonQuestions.length) return;
    resetTest();
    setScreen("test");
  }

  function answerQuestion(answer: string) {
    setTestAnswers((old) => ({ ...old, [testIndex]: answer }));
  }

  function submitTest() {
    if (!currentLesson || !currentLessonQuestions.length) return;

    let correct = 0;
    currentLessonQuestions.forEach((question, index) => {
      const given = normalizeAnswer(testAnswers[index] ?? "");
      const expected = normalizeAnswer(question.answer);
      if (given && given === expected) correct += 1;
    });

    const score = calculateFoundationScore(correct, currentLessonQuestions.length);
    const passed = isFoundationPassed(correct, currentLessonQuestions.length);
    setTestCorrect(correct);
    setTestScore(score);

    let updated = updateStreak(progress);
    const previousBest = updated.lessonScores[currentLesson.id] ?? 0;
    const bestScore = Math.max(score, previousBest);

    if (passed) {
      const alreadyCompleted = updated.completedLessonIds.includes(currentLesson.id);
      updated = {
        ...updated,
        completedLessonIds: alreadyCompleted
          ? updated.completedLessonIds
          : [...updated.completedLessonIds, currentLesson.id],
        lessonScores: { ...updated.lessonScores, [currentLesson.id]: bestScore },
        xp:
          updated.xp +
          (alreadyCompleted
            ? Math.round(calculateFoundationXP(score) * 0.3)
            : calculateFoundationXP(score)),
      };
    } else {
      updated = {
        ...updated,
        lessonScores: { ...updated.lessonScores, [currentLesson.id]: bestScore },
      };
    }

    setProgress(updated);
    setScreen("result");
  }

  function nextQuestion() {
    if (testIndex < currentLessonQuestions.length - 1) {
      setTestIndex((value) => value + 1);
    } else {
      submitTest();
    }
  }

  function backToAcademy() {
    setScreen("academy");
  }

  if (screen === "school-bank") return <><style>{styles}</style><main className="sa-root"><SchoolBankPractice onBack={backToAcademy}/></main></>;
  if (screen === "math") {
    return <><style>{styles}</style><main className="sa-root"><div className="sa-lesson-screen"><GradeMathPractice onBack={backToAcademy}/></div></main></>;
  }

  if (screen === "science" || screen === "olympiad") return <><style>{styles}</style><main className="sa-root"><StudentExtraPractice track={screen} onBack={backToAcademy}/></main></>;

  /* ACADEMY HOME */
  if (screen === "academy") {
    return (
      <>
        <style>{styles}</style>
        <main className="sa-root">
          <div className="sa-container">
            <div className="sa-topbar">
              <div className="sa-brand">O‘quvchilar akademiyasi</div>
              {onBack && <button className="sa-back" onClick={onBack}>← Bosh sahifa</button>}
            </div>

            <section className="sa-hero">
              <h1 className="sa-title">Bilim va ko‘nikmalar</h1>
              <p className="sa-subtitle">
                Mantiq, matematika, PISA, ingliz tili, Prezident maktabi va olimpiada tayyorgarligini yagona ta’lim ekotizimida bosqichma-bosqich egalla.
              </p>
              <div className="sa-hero-actions">
                <button className="sa-action" style={{ width: "auto" }} onClick={() => setScreen("school-bank")}><span className="learning-action-label"><LearningGlyph visual={serviceVisual("Fan testlari")}/><span>Sinflar va fan testlari</span></span></button>
                <button className="sa-action" style={{ width: "auto" }} onClick={() => setScreen("english")}><span className="learning-action-label"><LearningGlyph visual={academyVisual("english")}/><span>English Academy →</span></span></button>
                <button className="sa-action secondary" style={{ width: "auto" }} onClick={openFoundation}><span className="learning-action-label"><LearningGlyph visual={serviceVisual("O‘qishni davom ettirish")}/><span>O‘qishni davom ettirish</span></span></button>
                <button className="sa-action secondary" style={{ width: "auto" }} onClick={() => setScreen("math")}><span className="learning-action-label"><LearningGlyph visual={academyVisual("math")}/><span>Matematika testlari</span></span></button>
                {onSchoolRanking && <button className="sa-action secondary" style={{ width: "auto" }} onClick={onSchoolRanking}><span className="learning-action-label"><LearningGlyph visual={serviceVisual("Umumiy reyting")}/><span>Ta’lim reytingi</span></span></button>}
                {onAI && <button className="sa-action secondary" style={{ width: "auto" }} onClick={onAI}><span className="learning-action-label"><LearningGlyph visual={serviceVisual("AI yordamchi")}/><span>AI mashqlari</span></span></button>}
              </div>
            </section>

            <section className="sa-grid sa-grid-4">
              <Stat icon="🎓" value={tracks.length} label="Akademiya yo‘nalishi" />
              <Stat icon="⭐" value={progress.xp} label="Jami XP" />
              <Stat icon="🔥" value={visibleStreak(progress)} label="Ingliz tili seriyasi" />
              <Stat icon="📈" value={`${foundationProgress}%`} label="Ingliz tili natijasi" />
            </section>

            <section className="sa-section">
              <SectionHead title="O‘quvchi yo‘nalishlari" caption="O‘zingizga mos yo‘nalishni tanlang" badge={`${completedCount}/${courseTotal} Foundation`} />
              <div className="sa-grid sa-grid-2">
                {tracks.map((item) => (
                  <button key={item.id} type="button" className="sa-card sa-track" style={{ color: "inherit", textAlign: "left" }} onClick={() => openTrack(item.id)}>
                    <IconBadge visual={academyVisual(item.id)} large/>
                    <div className="sa-track-title">{item.title}</div>
                    <div className="sa-track-desc">{item.description}</div>
                    {item.id === "english" && <div className="sa-progress" role="progressbar" aria-label="Ingliz tili Foundation darslari" aria-valuemin={0} aria-valuemax={100} aria-valuenow={foundationProgress}><div style={{width:`${foundationProgress}%`}}/></div>}
                    <div className="sa-track-footer"><span>{item.meta}</span><span>Boshlash →</span></div>
                  </button>
                ))}
              </div>
            </section>

            <section className="sa-section">
              <SectionHead title="Ta’lim tizimi" caption="Natija faqat test bilan emas, ko‘nikma bilan o‘lchanadi" />
              <div className="sa-feature-grid">
                <Feature icon="📖" title="O‘rganish" text="Avval tushunish, keyin amalda qo‘llash." />
                <Feature icon="🧠" title="Mashq qilish" text="Ko‘nikmani mashqlar orqali mustahkamlash." />
                <Feature icon="🎯" title="Sinov" text="Test orqali o‘zlashtirish darajasini aniqlash." />
              </div>
            </section>
          </div>
        </main>
      </>
    );
  }

  /* ENGLISH ROADMAP */
  if (screen === "english") {
    return (
      <>
        <style>{styles}</style>
        <main className="sa-root"><div className="sa-container">
          <div className="sa-topbar">
            <button className="sa-back" onClick={backToAcademy}>← Akademiya</button>
            <div className="sa-brand">ENGLISH ACADEMY</div>
          </div>
          <section className="sa-hero">
            <div className="sa-kicker">ENGLISH LEARNING SYSTEM</div>
            <h1 className="sa-title">English.<br />Bosqichma-bosqich.</h1>
            <p className="sa-subtitle">Foundationdan C2 gacha. Darsni o‘rganing, mashq qiling, testdan o‘ting va keyingi darsni oching.</p>
            <div className="sa-hero-actions"><button className="sa-action" style={{ width: "auto" }} onClick={openFoundation}>Darslarni davom ettirish →</button></div>
          </section>
          <section className="sa-grid sa-grid-4">
            <Stat icon="📖" value={courseTotal} label="Darslar soni" />
            <Stat icon="📝" value={240} label="Bosqich testlari" />
            <Stat icon="🎯" value={`${PASS_PERCENT}%`} label="O‘tish bali" />
            <Stat icon="📊" value={`${averageScore}%`} label="O‘rtacha natija" />
          </section>
          <section className="sa-section">
            <SectionHead title="Ingliz tili bosqichlari" caption="Foundation → Pre-A1 → A1 → A2 → B1 → B2 → C1 → C2" />
            <div className="sa-grid sa-grid-2">
              {englishLevels.map((level, index) => (
                <button key={level.id} type="button" className="sa-card sa-level sa-level-active" style={{color:"inherit",textAlign:"left"}} onClick={() => level.code===12 ? openFoundation() : openEnglishPractice(level.code)}>
                  <div className="sa-level-number">LEVEL {String(index+1).padStart(2,"0")}</div>
                  <div className="sa-level-name">{level.title}</div>
                  <div className="sa-level-meta">{level.audience}</div>
                  <p className="sa-small">{level.code===12?"30 dars va 30 ta aralash test":"3 mavzu • 30 ta test savoli"}</p>
                  <span className="sa-badge green">O‘rganish →</span>
                </button>
              ))}
            </div>
          </section>
        </div></main>
      </>
    );
  }

  if(screen==="english-practice") return <><style>{styles}</style><EnglishLevelPractice key={englishCode} code={englishCode} onBack={()=>setScreen(englishCode===12?"foundation":"english")} /></>;

  /* FOUNDATION LESSON LIST */
  if (screen === "foundation") {
    return (
      <>
        <style>{styles}</style>
        <main className="sa-root"><div className="sa-container">
          <div className="sa-topbar">
            <button className="sa-back" onClick={() => setScreen("english")}>← English</button>
            <div className="sa-brand">FOUNDATION • LEVEL 01</div>
          </div>
          <section className="sa-hero">
            <div className="sa-kicker">ENGLISH FOUNDATION</div>
            <h1 className="sa-title">Ingliz tili asoslari</h1>
            <p className="sa-subtitle">30 ta ketma-ket dars. Har bir darsda vocabulary, grammar, speaking, reading, writing, practice va yakuniy test mavjud.</p><div className="sa-hero-actions"><button className="sa-action" onClick={()=>openEnglishPractice(12)}>Foundation — 30 ta aralash savol</button></div>
            <div style={{ marginTop: 22, maxWidth: 560 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12 }}><span>Kurs natijasi</span><strong>{foundationProgress}%</strong></div>
              <div className="sa-progress"><div style={{ width: `${foundationProgress}%` }} /></div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginTop: 15 }}>
              <span className="sa-badge">📚 {completedCount}/{courseTotal} dars</span>
              <span className="sa-badge">⭐ {progress.xp} XP</span>
              <span className="sa-badge">🔥 {visibleStreak(progress)} kun</span>
            </div>
          </section>
          <section className="sa-section">
            <SectionHead title="Darslar ketma-ketligi" caption="Har bir dars oldingisidan keyin ochiladi" badge={`${completedCount}/${courseTotal}`} />
            {nextAvailable&&<button type="button" className="sa-card sa-resume" onClick={()=>openLesson(nextAvailable.id)}><span><small className="sa-small">Navbatdagi dars · {nextAvailable.number}</small><strong className="block text-lg">{nextAvailable.title}</strong><span className="sa-small">{nextAvailable.subtitle}</span></span><span className="platform-action">Boshlash →</span></button>}
            <div className="inner-filter sa-filter">{([["all","Barchasi"],["available","Ochiq"],["completed","Bajarilgan"]] as const).map(([id,label])=><button type="button" key={id} aria-pressed={lessonFilter===id} onClick={()=>setLessonFilter(id)}>{label}</button>)}</div>
            <input className="sa-search" type="search" aria-label="Darsni qidirish" value={lessonQuery} onChange={e=>setLessonQuery(e.target.value)} placeholder="Dars nomi yoki raqami"/>
            {!filteredLessons.length&&<div className="sa-empty">Tanlangan mezonda dars yo‘q.</div>}
            <div className="sa-lesson-list">
              {filteredLessons.map((lesson) => {
                const completed = progress.completedLessonIds.includes(lesson.id);
                const unlocked = isFoundationLessonUnlocked(lesson.number, progress.completedLessonIds);
                const score = progress.lessonScores[lesson.id];
                return (
                  <button key={lesson.id} type="button" className={`sa-lesson ${!unlocked ? "locked" : ""} ${completed ? "done" : ""}`} style={{ color: "inherit", textAlign: "left" }} disabled={!unlocked} onClick={() => unlocked && openLesson(lesson.id)}>
                    <div className="sa-lesson-number">{completed ? "✓" : unlocked ? String(lesson.number).padStart(2, "0") : "🔒"}</div>
                    <div><div className="sa-lesson-title">{lesson.title}</div><div className="sa-lesson-subtitle">{lesson.subtitle}</div></div>
                    <span className={`sa-badge ${completed ? "green" : unlocked ? "blue" : ""}`}>{completed ? `✓ ${score ?? 0}%` : unlocked ? "Boshlash →" : "Yopiq"}</span>
                  </button>
                );
              })}
            </div>
          </section>
          <section className="sa-section"><div className="sa-callout"><strong>Keyingi darsga o‘tish sharti</strong><div className="sa-small" style={{ marginTop: 6 }}>Darsni o‘rganing → mashq qiling → test topshiring → kamida {PASS_PERCENT}% natija oling → keyingi darsni oching.</div></div></section>
        </div></main>
      </>
    );
  }

  /* LESSON */
  if (screen === "lesson" && currentLesson) {
    return (
      <>
        <style>{styles}</style>
        <main className="sa-root"><div className="sa-lesson-screen">
          <div className="sa-topbar"><button className="sa-back" onClick={() => setScreen("foundation")}>← Darslar</button><span className="sa-badge gold">⭐ Dars va test</span></div>
          <section className="sa-lesson-hero">
            <div className="sa-level-number">LESSON {String(currentLesson.number).padStart(2, "0")}</div>
            <h1 className="sa-lesson-big-title">{currentLesson.title}</h1>
            <p className="sa-lesson-desc">{currentLesson.subtitle}</p>
            
          </section>
          <LessonContent lesson={currentLesson} meta={currentMeta} practiceAnswers={practiceAnswers} setPracticeAnswers={setPracticeAnswers} onStartTest={beginTest} />
        </div></main>
      </>
    );
  }

  /* TEST */
  if (screen === "test" && currentLesson) {
    const questions = currentLessonQuestions;
    const question = questions[testIndex];
    if (!question) {
      return <main className="sa-root"><div className="sa-container"><div className="sa-content-card">Bu dars uchun test savollari topilmadi.<button className="sa-action" onClick={() => setScreen("lesson")}>Darsga qaytish</button></div></div></main>;
    }
    const selected = testAnswers[testIndex] ?? "";
    const type = getQuestionType(question);
    const isLast = testIndex === questions.length - 1;
    const answeredCount = Object.values(testAnswers).filter((answer) => answer.trim()).length;

    return (
      <>
        <style>{styles}</style>
        <main className="sa-root"><div className="sa-lesson-screen">
          <div className="sa-test-header"><div className="sa-topbar">
            <button className="sa-back" onClick={() => setScreen("lesson")}>← Dars</button>
            <span className="sa-badge blue">{testIndex + 1}/{questions.length}</span>
          </div></div>
          <div className="sa-content-card">
            <div style={{ display: "flex", justifyContent: "space-between", gap: 10, marginBottom: 10, color: "var(--muted-foreground)", fontSize: 12 }}><span>Dars yakuniy sinovi</span><span>🎯 {PASS_PERCENT}% o‘tish bali</span></div>
            <div className="sa-progress"><div style={{ width: `${((testIndex + 1) / questions.length) * 100}%` }} /></div>
            <div className="sa-question-dots">{questions.map((_, index) => <div key={index} className={`sa-question-dot ${index === testIndex ? "active" : ""} ${testAnswers[index]?.trim() ? "done" : ""}`} />)}</div>
            <div className="sa-small" style={{ marginTop: 8 }}>{answeredCount}/{questions.length} savolga javob berildi</div>
            {questions.length !== TEST_SIZE && <p className="sa-small" style={{ color: "var(--warning-text)", marginTop: 8 }}>Eslatma: ushbu dars testida {questions.length} ta savol mavjud.</p>}
          </div>
          <div className="sa-content-card">
            <span className="sa-badge blue">{getQuestionLabel(type)}</span>
            {question.passage && <div lang="en" className="sa-example" style={{ marginTop: 12 }}>{question.passage}</div>}
            <div lang="en" className="sa-test-question" style={{ marginTop: 14 }}>{question.question}</div>

            {(["choose", "match", "reading"].includes(type) || (!question.type && !!question.options?.length)) && question.options?.length ? (
              <div className="sa-options">
                {question.options.map((option, index) => <button key={`${option}-${index}`} type="button" className={`sa-option ${selected === option ? "selected" : ""}`} onClick={() => answerQuestion(option)}><span className="sa-option-letter">{String.fromCharCode(65 + index)}</span><span lang="en">{option}</span></button>)}
              </div>
            ) : (
              <div>
                <label className="sa-small" htmlFor={`foundation-answer-${testIndex}`}>Javobingizni kiriting</label>
                <input id={`foundation-answer-${testIndex}`} className="sa-writing" style={{ minHeight: 52, marginTop: 8 }} type="text" value={selected} onChange={(event) => answerQuestion(event.target.value)} autoComplete="off" placeholder={type === "build" ? "So‘zlarni to‘g‘ri tartibda yozing..." : type === "correct" ? "To‘g‘ri gapni yozing..." : type === "translate" ? "Ingliz tilida tarjima qiling..." : type === "dialogue" ? "Dialogga mos javob yozing..." : "Javobingiz..."} />
              </div>
            )}
            {question.explanation && <details style={{ marginTop: 14 }}><summary style={{ cursor: "pointer" }}>Izoh</summary><p className="sa-small">{question.explanation}</p></details>}
          </div>
          <div className="sa-test-nav">
            <button className="sa-action secondary" disabled={testIndex === 0} onClick={() => setTestIndex((value) => Math.max(0, value - 1))}>← Previous</button>
            <button className="sa-action" disabled={!selected.trim()} onClick={nextQuestion}>{isLast ? "Finish Test ✓" : "Next Question →"}</button>
          </div>
          <p className="sa-small" style={{ textAlign: "center", marginTop: 13 }}>Javobingizni kiriting yoki mos variantni tanlang.</p>
        </div></main>
      </>
    );
  }

  /* RESULT */
  if (screen === "result" && currentLesson && testScore !== null) {
    const passed = testScore >= PASS_PERCENT;
    const earnedXP = calculateFoundationXP(testScore);

    return (
      <>
        <style>{styles}</style>
        <main className="sa-root"><div className="sa-lesson-screen">
          <div className="sa-content-card sa-result">
            <div className="sa-result-icon">{passed ? "🎉" : "🔄"}</div>
            <div style={{ color: passed ? "var(--success-text)" : "var(--warning-text)", fontWeight: 900, letterSpacing: ".06em", fontSize: 12 }}>{passed ? "LESSON PASSED" : "KEEP PRACTICING"}</div>
            <div className="sa-result-score">{testScore}%</div>
            <p className="sa-small" style={{ maxWidth: 560, margin: "0 auto" }}>{passed ? "Ajoyib! Siz darsni muvaffaqiyatli yakunladingiz." : `Keyingi darsni ochish uchun kamida ${PASS_PERCENT}% natija kerak. Mashqlarni yana ko‘rib chiqing.`}</p>
            <div className="sa-result-grid">
              <div className="sa-result-stat"><strong>{testCorrect}</strong><span>To‘g‘ri javob</span></div>
              <div className="sa-result-stat"><strong>{currentLessonQuestions.length - testCorrect}</strong><span>Xato javob</span></div>
              <div className="sa-result-stat"><strong>{earnedXP}</strong><span>XP</span></div>
            </div>
            <div className="sa-xp">⭐ +{earnedXP} XP</div>

            {passed && nextLesson ? (
              <div style={{ marginTop: 24 }}>
                <div style={{ color: "var(--success-text)", fontWeight: 950, marginBottom: 10 }}>🔓 NEXT LESSON UNLOCKED</div>
                <div className="sa-card" style={{ textAlign: "left", marginBottom: 12 }}><strong>{nextLesson.number}. {nextLesson.title}</strong><div className="sa-small" style={{ marginTop: 5 }}>{nextLesson.subtitle}</div></div>
                <button className="sa-action success" onClick={() => { setSelectedLessonId(nextLesson.id); resetTest(); setPracticeAnswers({}); setScreen("lesson"); }}>Continue Learning →</button>
              </div>
            ) : passed && foundationComplete ? (
              <button className="sa-action success" style={{ marginTop: 20 }} onClick={() => setScreen("foundation")}>🏆 Foundation Complete</button>
            ) : (
              <button className="sa-action" style={{ marginTop: 20 }} onClick={() => { resetTest(); setScreen("test"); }}>🔄 Try Again</button>
            )}
            <button className="sa-action secondary" style={{ marginTop: 9 }} onClick={() => setScreen("foundation")}>← Back to Lessons</button>
          </div>
        </div></main>
      </>
    );
  }

  return null;
}

/* =========================================================
   LESSON CONTENT AND SHARED UI
========================================================= */


const MATH_BEST_KEY = "menejerlik-grade-math-best-v1";

function GradeMathPractice({ onBack }: { onBack: () => void }) {
  const [grade, setGrade] = useState<number | null>(null);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [finished, setFinished] = useState(false);
  const [best, setBest] = useState<Record<number, number>>({});
  const [retry,setRetry]=useState(false);
  const [wrongOnly,setWrongOnly]=useState(true);
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(MATH_BEST_KEY) ?? "{}");
      if (saved && typeof saved === "object" && !Array.isArray(saved)) {
        const next: Record<number, number> = {};
        for (let n = 1; n <= 11; n++) if (Number.isInteger(saved[n]) && saved[n] >= 0 && saved[n] <= 30) next[n] = saved[n];
        setBest(next);
      }
    } catch { /* Practice also works without local storage. */ }
  }, []);
  const [questions, setQuestions] = useState<(typeof GROUP_MATH_BANK)[number]>([]);
  const total = questions.length;
  const answered = questions.reduce((n, _, i) => n + (answers[i] !== undefined ? 1 : 0), 0);
  const correct = questions.reduce((n, q, i) => n + (answers[i] === q.answer ? 1 : 0), 0);
  const question = questions[index];
  const mistakes=questions.filter((q,i)=>answers[i]!==q.answer);
  const topicResults=[{label:"Matematika",logic:false},{label:"Mantiq",logic:true}].map(t=>{const subset=questions.map((q,i)=>({q,i})).filter(({q})=>q.topicId.endsWith("-logic")===t.logic);return {...t,total:subset.length,correct:subset.filter(({q,i})=>answers[i]===q.answer).length};});
  function retryMistakes(){if(!mistakes.length)return;setQuestions(mistakes.map(q=>{const options=q.options.map((text,i)=>({text,correct:i===q.answer}));for(let i=options.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[options[i],options[j]]=[options[j],options[i]];}return {...q,options:options.map(o=>o.text),answer:options.findIndex(o=>o.correct)};}));setIndex(0);setAnswers({});setRetry(true);setFinished(false);setWrongOnly(true);}
  function chooseGrade(n: number) {
    const mixed = sampleMathQuestions(n).map(q => { const options = q.options.map((text,i)=>({text,correct:i===q.answer})); for(let i=options.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[options[i],options[j]]=[options[j],options[i]];} return {...q,options:options.map(o=>o.text),answer:options.findIndex(o=>o.correct)}; });
    for(let i=mixed.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[mixed[i],mixed[j]]=[mixed[j],mixed[i]];}
    setQuestions(mixed.slice(0,30)); setGrade(n); setIndex(0); setAnswers({}); setFinished(false);setRetry(false);setWrongOnly(true);
  }
  function finish() {
    if (grade === null || !total) return;
    if (answered < total && !window.confirm("Javobsiz savollar bor. Testni yakunlaysizmi?")) return;
    if(retry){setFinished(true);return;}
    const updated = { ...best, [grade]: Math.max(best[grade] ?? 0, correct) };
    setBest(updated);
    try { localStorage.setItem(MATH_BEST_KEY, JSON.stringify(updated)); } catch {}
    setFinished(true);
  }
  function back() {
    if (grade === null) { onBack(); return; }
    if (!finished && answered > 0 && !window.confirm("Joriy urinish saqlanmaydi. Sinflarga qaytasizmi?")) return;
    setGrade(null); setQuestions([]); setIndex(0); setAnswers({}); setFinished(false);
  }
  return <>
    <div className="sa-topbar"><div className="sa-brand">O‘quvchilar akademiyasi · Matematika</div><button type="button" className="sa-back" onClick={back}>← {grade === null ? "Akademiya" : "Sinflar"}</button></div>
    {grade === null ? <>
      <section className="sa-hero">
        <h1 className="sa-title">Matematika testlari</h1>
        <p className="sa-subtitle">Sinfingizni tanlang. Telegram musobaqasidagi savollar bilan mustaqil, vaqt cheklovisiz mashq qiling.</p>
      </section>
      <div className="sa-grid sa-grid-4">
        {Array.from({length: 11}, (_, i) => i + 1).map(n => <button key={n} type="button" className="sa-card sa-level" style={{color:"inherit",textAlign:"left"}} onClick={() => chooseGrade(n)} disabled={(GROUP_MATH_BANK[n]?.length??0) < 30}>
          <div className="sa-level-name">{n}-sinf</div>
          <div className="sa-level-meta">{GROUP_MATH_BANK[n]?.length??0} savol banki · 30 savollik sinov</div>
          <div className="sa-track-footer"><span>{best[n] === undefined ? "Boshlash" : "Eng yaxshi: " + best[n] + "/30"}</span><span>→</span></div>
        </button>)}
      </div>
    </> : finished ? <>
      <section className="sa-card sa-result">
        <div className="sa-result-icon">🏆</div><h1 className="sa-content-title">{grade}-sinf · {retry?"Takrorlash natijasi":"Natijangiz"}</h1>
        <div className="sa-result-score">{Math.round(correct / total * 100)}%</div>
        <div className="sa-result-grid"><div className="sa-result-stat"><strong>{correct}</strong><span>To‘g‘ri</span></div><div className="sa-result-stat"><strong>{answered - correct}</strong><span>Xato</span></div><div className="sa-result-stat"><strong>{total - answered}</strong><span>Javobsiz</span></div></div>
        <div className="sa-grid sa-grid-2" style={{textAlign:"left",marginBottom:16}}>{topicResults.filter(t=>t.total).map(t=><div className="sa-card" key={t.label}><strong>{t.label}</strong><div className="sa-small">{t.correct}/{t.total} to‘g‘ri</div><div className="sa-progress" role="progressbar" aria-label={t.label} aria-valuemin={0} aria-valuemax={t.total} aria-valuenow={t.correct}><div style={{width:100*t.correct/t.total+"%"}}/></div></div>)}</div>
        {mistakes.length>0&&<button type="button" className="sa-action" onClick={retryMistakes}>Xatolarni qayta ishlash ({mistakes.length})</button>}
        {retry&&<p className="sa-small">Takrorlash mashqi eng yaxshi sinov natijasiga ta’sir qilmaydi.</p>}
        <div className="sa-test-nav"><button type="button" className="sa-action secondary" onClick={() => chooseGrade(grade)}>Yangi 30 savol</button><button type="button" className="sa-action secondary" onClick={back}>Boshqa sinf</button></div>
      </section>
      <section className="sa-section"><h2 className="sa-section-title">Javoblar tahlili</h2>
        <div className="sa-test-nav"><button type="button" className="sa-action secondary" aria-pressed={wrongOnly} onClick={()=>setWrongOnly(true)}>Xato va javobsiz ({mistakes.length})</button><button type="button" className="sa-action secondary" aria-pressed={!wrongOnly} onClick={()=>setWrongOnly(false)}>Barchasi ({total})</button></div>
        {wrongOnly&&!mistakes.length&&<p className="sa-small">Barcha javoblar to‘g‘ri!</p>}
        {questions.map((q,i) => ({q,i})).filter(({q,i})=>!wrongOnly||answers[i]!==q.answer).map(({q,i}) => <details className="sa-card" style={{marginTop:8}} key={q.id}>
          <summary style={{cursor:"pointer",color:answers[i] === q.answer ? "var(--success-text)" : "var(--warning-text)"}}>{i + 1}. {answers[i] === q.answer ? "To‘g‘ri" : answers[i] === undefined ? "Javobsiz" : "Xato"} — {q.question}</summary>
          <p className="sa-small">Sizning javobingiz: {answers[i] === undefined ? "Belgilanmagan" : q.options[answers[i]]}</p>
          <p style={{color:"var(--success-text)"}}>To‘g‘ri javob: {q.options[q.answer]}</p><p className="sa-small">{q.explanation}</p>
        </details>)}
      </section>
    </> : question ? <>
      <div className="sa-test-header"><div className="sa-section-head"><strong>{grade}-sinf · {index + 1}/{total}</strong><span className="sa-badge blue">{answered}/{total} bajarildi</span></div><div className="sa-progress"><div style={{width: (answered / total * 100) + "%"}}/></div></div>
      <section className="sa-content-card">
        <div className="sa-small">{question.topicId.endsWith("-logic") ? "Mantiqiy savol" : "Matematika"}</div>
        <h1 className="sa-test-question">{question.question}</h1>
        <div className="sa-options">{question.options.map((option,i) => <button type="button" key={i} aria-pressed={answers[index] === i} className={"sa-option" + (answers[index] === i ? " selected" : "")} onClick={() => setAnswers(old => ({...old,[index]:i}))}><span className="sa-option-letter">{String.fromCharCode(65+i)}</span><span>{option}</span></button>)}</div>
        <div className="sa-test-nav"><button type="button" className="sa-action secondary" disabled={index === 0} onClick={() => setIndex(v => Math.max(0,v-1))}>← Oldingi</button><button type="button" className="sa-action" onClick={() => index === total-1 ? finish() : setIndex(v => v+1)}>{index === total-1 ? "Yakunlash" : "Keyingi →"}</button></div>
      </section>
      <div className="sa-card"><div className="sa-small">Savolni tanlang</div><div style={{display:"grid",gridTemplateColumns:"repeat(6,minmax(0,1fr))",gap:6,marginTop:10}}>{questions.map((q,i) => <button type="button" key={q.id} aria-label={`${i+1}-savol`} aria-current={index===i ? "step" : undefined} className={"sa-back"} style={{padding:"9px 0",background:index===i?"#08766b":answers[i]!==undefined?"#166534":undefined,color:index===i||answers[i]!==undefined?"#fff":undefined}} onClick={() => setIndex(i)}>{i+1}</button>)}</div><button type="button" className="sa-action secondary" style={{marginTop:12}} onClick={finish}>Testni yakunlash</button></div>
    </> : <div className="sa-empty">Bu sinf savollari hali mavjud emas.</div>}
  </>;
}

function LessonContent({
  lesson,
  meta,
  practiceAnswers,
  setPracticeAnswers,
  onStartTest,
}: {
  lesson: any;
  meta: any;
  practiceAnswers: Record<number, string>;
  setPracticeAnswers: React.Dispatch<React.SetStateAction<Record<number, string>>>;
  onStartTest: () => void;
}) {
  const [tab, setTab] = useState<LessonTab>("learn");
  const vocabulary = lesson.vocabulary ?? [];
  const grammar = lesson.grammar ?? [];
  const dialogue = meta.dialogue ?? [];
  const practice = meta.practice ?? [];
  const reading = lesson.reading ?? {};
  const writing = lesson.writing ?? {};

  return (
    <>
      <div className="sa-tabs">
        <Tab active={tab === "learn"} onClick={() => setTab("learn")} label="📖 Dars" />
        <Tab active={tab === "words"} onClick={() => setTab("words")} label="📚 Lug‘at" />
        <Tab active={tab === "grammar"} onClick={() => setTab("grammar")} label="🧠 Grammatika" />
        <Tab active={tab === "speak"} onClick={() => setTab("speak")} label="🗣 Nutq" />
        <Tab active={tab === "practice"} onClick={() => setTab("practice")} label="🧩 Mashq" />
        <Tab active={tab === "reading"} onClick={() => setTab("reading")} label="📖 O‘qish" />
        <Tab active={tab === "writing"} onClick={() => setTab("writing")} label="✍️ Yozish" />
      </div>

      {tab === "learn" && <>
        <div className="sa-content-card"><div className="sa-content-title">Dars maqsadi</div><p className="sa-small">Mavzuni tushuning, yangi so‘zlarni o‘zlashtiring va ingliz tilida mustaqil gap tuzishga harakat qiling.</p></div>
        <div className="sa-content-card"><div className="sa-content-title">Asosiy tushunchalar</div>{grammar.length ? grammar.map((item: any) => <div key={item.id} className="sa-example"><strong>{item.title}</strong><div className="sa-small" style={{ marginTop: 5 }}>{item.explanation}</div></div>) : <div className="sa-empty">Ushbu dars uchun qo‘shimcha konseptlar tayyorlanmoqda.</div>}</div>
        <div className="sa-content-card"><div className="sa-content-title">Misollar</div>{(meta.examples ?? []).length ? (meta.examples ?? []).map((example: string, index: number) => <div lang="en" className="sa-example" key={`${example}-${index}`}>{example}</div>) : <div className="sa-empty">Misollar mavjud emas.</div>}</div>
        <div className="sa-content-card"><div className="sa-content-title">O‘rganish tartibi</div><div className="sa-feature-grid"><Feature icon="1️⃣" title="Tushunish" text="Avval qoidani tushuning."/><Feature icon="2️⃣" title="Practice" text="Mashqlarni bajaring."/><Feature icon="3️⃣" title="Qo‘llash" text="O‘zingiz gap tuzing."/></div></div>
      </>}

      {tab === "words" && <div className="sa-content-card"><div className="sa-content-title">Yangi so‘zlar</div>{vocabulary.length ? <div className="sa-word-grid">{vocabulary.map((word: any) => <div className="sa-word" key={word.id}><strong>{word.word}</strong>{word.phonetic && <span>{word.phonetic}</span>}<div style={{ color: "var(--muted-foreground)", marginTop: 7, fontSize: 13 }}>{word.meaning}</div>{word.example && <div className="sa-small" style={{ marginTop: 7 }}>{word.example}</div>}</div>)}</div> : <div className="sa-empty">Vocabulary mavjud emas.</div>}</div>}

      {tab === "grammar" && <div className="sa-content-card"><div className="sa-content-title">🧠 Grammatika Lab</div>{grammar.length ? grammar.map((item: any) => <div className="sa-card" style={{ marginBottom: 10 }} key={item.id}><strong>{item.title}</strong>{item.formula && <div lang="en" className="sa-example">{item.formula}</div>}<p className="sa-small">{item.explanation}</p>{(item.examples ?? []).map((example: string, index: number) => <div className="sa-example" key={`${example}-${index}`}>{example}</div>)}</div>) : <div className="sa-empty">Grammar Lab ma’lumotlari mavjud emas.</div>}</div>}

      {tab === "speak" && <div className="sa-content-card"><div className="sa-content-title">Inglizcha dialog</div>{dialogue.length ? <div className="sa-dialogue">{dialogue.map((line: { speaker: string; text: string }, index: number) => <div className="sa-bubble" key={`${line.speaker}-${index}`}><div className="sa-bubble-label">{line.speaker}</div><span lang="en">{line.text}</span></div>)}</div> : <div className="sa-empty">Dialogue mavjud emas.</div>}<div className="sa-card" style={{ marginTop: 15 }}><strong>Nutq mashqi</strong><p className="sa-small">Dialogni ovoz chiqarib o‘qing, so‘ng javoblarni mustaqil aytib ko‘ring.</p></div></div>}

      {tab === "practice" && <div className="sa-content-card"><div className="sa-content-title">🧩 Mashq Arena</div>{practice.length ? practice.map((item: any, index: number) => {
        const selected = practiceAnswers[index];
        return <div className="sa-card" key={`${item.question}-${index}`} style={{ marginBottom: 10 }}>
          <div className="sa-level-number">Mashq {index + 1}</div><strong lang="en">{item.question}</strong>
          {item.options?.length > 0 && <div className="sa-options" style={{ marginTop: 10 }}>{item.options.map((option: string) => <button key={option} type="button" className={`sa-option ${selected === option ? "selected" : ""}`} onClick={() => setPracticeAnswers((old) => ({ ...old, [index]: option }))}><span lang="en">{option}</span></button>)}</div>}
          {selected && <div className="sa-small" style={{ color: selected === item.answer ? "var(--success-text)" : "var(--warning-text)", marginTop: 10 }}>{selected === item.answer ? "✓ To‘g‘ri javob." : "Javobingizni yana tekshiring."}</div>}
          <details style={{ marginTop: 10 }}><summary style={{ cursor: "pointer" }}>Javob / izoh</summary><div className="sa-small" style={{ marginTop: 7 }}>{item.answer}</div></details>
        </div>;
      }) : <div className="sa-empty">Practice Arena ma’lumotlari mavjud emas.</div>}</div>}

      {tab === "reading" && <div className="sa-content-card"><div className="sa-content-title">📖 O‘qish Lab</div>{reading.title && <h3>{reading.title}</h3>}{reading.text ? <p lang="en" style={{ color: "var(--muted-foreground)", lineHeight: 1.9 }}>{reading.text}</p> : <div className="sa-empty">Reading passage mavjud emas.</div>}{(reading.questions ?? []).map((question: any) => <div className="sa-example" key={question.id}><strong>{question.question}</strong>{question.options?.length > 0 && <div className="sa-small" style={{ marginTop: 8 }}>{question.options.join(" • ")}</div>}</div>)}</div>}

      {tab === "writing" && <div className="sa-content-card"><div className="sa-content-title">✍️ Yozish Mission</div>{(writing.tasks ?? []).length ? (writing.tasks ?? []).map((task: any, index: number) => <div className="sa-card" key={task.id} style={{ marginBottom: 10 }}><span className="sa-badge blue">TASK {index + 1}</span><p className="sa-small">{task.instruction}</p><textarea className="sa-writing" placeholder="Write your answer here..."/></div>) : <div className="sa-empty">Writing topshiriqlari mavjud emas.</div>}</div>}

      <div className="sa-content-card" style={{ marginTop: 15 }}>
        <div className="sa-content-title">Yakuniy test</div>
        <p className="sa-small">Bo‘limlarni o‘rganib chiqing, so‘ng yakuniy testni ishlang. Kamida {PASS_PERCENT}% natija keyingi darsni ochadi.</p>
        <div className="sa-divider"/>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginBottom: 13 }}>{["📖 Dars", "📚 Lug‘at", "🧠 Grammatika", "🗣 Nutqing", "🧩 Mashq", "📖 O‘qish", "✍️ Yozish"].map((item) => <span className="sa-badge" key={item}>{item}</span>)}</div>
        <button className="sa-action" onClick={onStartTest}>Testni boshlash →</button>
      </div>
    </>
  );
}

function Stat({ icon, value, label }: { icon: string; value: React.ReactNode; label: string }) {
  return <div className="sa-stat"><div className="sa-stat-icon">{icon}</div><div className="sa-stat-value">{value}</div><div className="sa-stat-label">{label}</div></div>;
}

function SectionHead({ title, caption, badge }: { title: string; caption: string; badge?: string }) {
  return <div className="sa-section-head"><div><div className="sa-section-title">{title}</div><div className="sa-section-caption">{caption}</div></div>{badge && <span className="sa-badge blue">{badge}</span>}</div>;
}

function Tab({ active, onClick, label }: { active: boolean; onClick: () => void; label: string }) {
  return <button className={`sa-tab ${active ? "active" : ""}`} onClick={onClick} type="button">{label}</button>;
}

function Feature({ icon, title, text }: { icon: string; title: string; text: string }) {
  return <div className="sa-feature"><div className="sa-feature-icon">{icon}</div><div className="sa-feature-title">{title}</div><div className="sa-feature-text">{text}</div></div>;
}

