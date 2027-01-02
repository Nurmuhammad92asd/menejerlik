import { presentationDraftsApi } from './lib/presentation-drafts-api';
import { presentationApi } from './lib/presentation-api';
import { personalHistory } from './lib/personal-history';
import { processDelivery, purgeDeliveries } from './lib/telegram-delivery';
import { shortcutKeyboard } from './lib/telegram-shortcuts';
import { communityChatApi, purgeCommunityChat } from './lib/community-chat';
import { personalPeriod, personalPanel, personalPanelKeyboard, ownPrivateChat, type PersonalSummary } from './lib/bot-personal-panel';
import {presidentSubmission,presidentAwardLabel} from './lib/president-ranked'
import { CHALLENGE_TYPES, CHALLENGE_LEVELS, challengeKinds, challengeLevels, readChallenge, challengeJson, challengeCode, challengeFromCode, challengeLabel, selectChallenge, type ChallengeKind, type ChallengeLevel } from './lib/group-challenges';
import { marketApi } from './lib/market-api';
import { getPracticeTopics } from './lib/school-topic-bank';
import { combinedRanking } from './lib/combined-ranking';
import { readGroupRatingPage } from './lib/group-rating-page';
import { renderAwardPdf } from './lib/certificate-pdf';
import { certificateQr as specialAwardQr } from './lib/certificate-qr';
import { pisaOwner, pisaRankedApi } from './lib/pisa-ranked';
import { schoolRankingApi, recordEducationActivity, ensureSchoolRanking, getEducationMember, rankingDay, type RankRole, type Member } from './lib/school-ranking';
import { schoolsCatalog, weekInfo } from './lib/olympiad-shared';
import { telegramAlphabet, preserveQuestion } from './lib/uzbek-alphabet';
import { olympiadApi, olympiadVerify, runOlympiadAwards, listOlympiadAwards } from './lib/olympiad-api';
import { dailyAnnouncement, DAILY_ANNOUNCEMENTS, ANNOUNCE_START_HOUR, ANNOUNCE_END_HOUR, ANNOUNCE_BATCH } from './lib/daily-announcements';
import { technicalCompetitionBank } from './lib/technical-competition';
import { expandBank, randomSample } from './lib/bank-expansion';
import { SCHOOL_SUBJECTS, schoolSubjects, schoolSubjectPool, readSchoolSelection, schoolSelectionJson, schoolSelectionLabel, selectSchoolQuestions, type SchoolSubject, type SchoolSelection } from './lib/school-bank';
import { aiApi, generateDailyPractice, configured as aiConfigured, sharedReady as aiSharedReady, dailyConfigured as aiDailyConfigured, type OmniRouteEnv } from './lib/omniroute';
import { bankPractice } from './lib/ai-bank-fallback';
import { DurableObject } from 'cloudflare:workers';
import { ATTESTATION_TRACKS, attestationTrack, createAttestationQuestions, attestationBank, isAttestationPart, ATTESTATION_PART_LABELS } from './lib/attestation-practice';
import { GROUP_MATH_BANK, sampleMathQuestions } from './lib/group-math-bank';
import { takePreschoolQuestions } from './lib/preschool-practice';
import { ENGLISH_LEVELS, GROUP_ENGLISH_BANK, getEnglishLevel } from './lib/group-english-bank';
import { IMTIHON_TESTLARI } from './lib/imtihon-testlari';
import { getStructuredQuestions } from './lib/structured-practice';
import nextWorker from "./.open-next/worker.js";
import {
  getTopicQuestions,
  getModuleById,
  CATEGORIES, PRESCHOOL_CATEGORIES, TECHNICAL_CATEGORIES, type Question,
} from "./lib/quiz-data";

/* =========================================================
   MENEJERLIK BY NURMUHAMMAD
   PROFESSIONAL CLOUDFLARE WORKER
   =========================================================

   ARXITEKTURA

   Telegram Bot
        ↓
   Telefon tasdiqlash
        ↓
   Mini App
        ↓
   Daily Challenge
        ↓
   D1
        ↓
   Leaderboard

   ROUTES

   GET  /
        → Next/OpenNext Mini App

   GET  /health
        → Worker health

   GET  /api/access
        → Telegram Mini App access status

   GET  /api/challenge?id=...
        → Challenge savollari

   POST /api/challenge/result
        → Challenge natijasini serverda hisoblash

   POST /telegram/webhook
        → Telegram webhook

   POST /
        → Telegram webhook fallback

   CRON

   05:00–22:00
        → har soatda 25 ta challenge

   23:00
        → kunlik TOP-10

   ========================================================= */


/* =========================================================
   TYPES
========================================================= */

interface Env extends OmniRouteEnv {
  DB: D1Database;
  ASSETS: Fetcher;
  GROUP_QUIZ_CLOCK?: DurableObjectNamespace;
  TELEGRAM_BOT_TOKEN: string;
  TELEGRAM_WEBHOOK_SECRET?: string;
  MARKET_ADMIN_TELEGRAM_ID?: string;

}

interface TelegramUser {
  id: number;
  is_bot?: boolean;
  first_name?: string;
  last_name?: string;
  username?: string;
}

interface TelegramChat {
  id: number;
  type:
    | "private"
    | "group"
    | "supergroup"
    | "channel";
  title?: string;
  username?: string;
}

interface TelegramContact {
  phone_number: string;
  user_id?: number;
  first_name?: string;
  last_name?: string;
}

interface TelegramMessage {
  message_id: number;
  from?: TelegramUser;
  chat: TelegramChat;
  sender_chat?: TelegramChat;
  text?: string;
  contact?: TelegramContact;
}

interface TelegramCallbackQuery {
  id: string;
  from: TelegramUser;
  message?: TelegramMessage;
  data?: string;
}

interface TelegramPoll { id:string; is_closed:boolean; total_voter_count:number; close_date?:number; }
interface TelegramPollAnswer { poll_id:string; user?:TelegramUser; voter_chat?:TelegramChat; option_ids:number[]; }
interface TelegramUpdate {
  update_id: number;
  poll?: TelegramPoll;
  poll_answer?: TelegramPollAnswer;
  message?: TelegramMessage;
  channel_post?: TelegramMessage;
  callback_query?: TelegramCallbackQuery;
  my_chat_member?: {chat:TelegramChat;from:TelegramUser;old_chat_member:{status:string};new_chat_member:{status:string;is_member?:boolean}};
}

interface TelegramMemberResult {
  ok: boolean;
  result?: {
    status: string;
    user?: TelegramUser;
    is_member?: boolean;
  };
  description?: string;
}

interface BotUserRow {
  telegram_id: number;
  first_name: string | null;
  last_name: string | null;
  username: string | null;
  phone: string | null;
  referred_by: number | null;
  registered_at: number;
  updated_at: number;
}

interface ChallengeRow {
  id: string;
  challenge_date: string;
  hour: number;
  start_at: number;
  end_at: number;
  status: string;
}

interface ChallengeQuestionRow {
  challenge_id: string;
  question_index: number;
  question_id: string;
}

interface ChallengeParticipantRow {
  challenge_id: string;
  challenge_date: string;
  telegram_id: number;
  score: number;
  correct_answers: number;
  total_questions: number;
  duration_seconds: number;
  submitted_at: number;
}

interface Question {
  id: string;
  text: string;

  options?: unknown;

  answer?: unknown;
  correctAnswer?: unknown;

  explanation?: string;

  level?: string;
  difficulty?: string;
  type?: string;

  [key: string]: unknown;
}


/* =========================================================
   CONFIGURATION
========================================================= */

const BOT_NAME =
  "Menejerlik by Nurmuhammad";

const BOT_USERNAME =
  "topmenejerbot";

const WORKER_URL =
  "https://menejerlik.nurmuhammadtalatbekov.workers.dev";

const MINI_APP_URL =
  WORKER_URL;

const GROUP_USERNAME =
  "@Bilim_IA";

const GROUP_URL =
  "https://t.me/Bilim_IA";

const WEBHOOK_PATH =
  "/telegram/webhook";

const REQUIRED_REFERRALS = 0;


/* =========================================================
   DAILY CHALLENGE CONFIG
========================================================= */

/*
 * 05:00 dan 22:00 gacha har soatda challenge.
 *
 * 23:00 — kunlik natijalar.
 */
const DAILY_START_HOUR =
  5;

const DAILY_END_HOUR =
  22;

const DAILY_RESULTS_HOUR =
  23;

const QUESTIONS_PER_CHALLENGE =
  25;

const POINTS_PER_CORRECT =
  2;

const MAX_CHALLENGE_SCORE =
  QUESTIONS_PER_CHALLENGE *
  POINTS_PER_CORRECT;

const CHALLENGE_DURATION_SEC =
  50 * 60;

const CURRICULUM_START_DATE =
  "2026-10-01";


/* =========================================================
   GENERAL CONSTANTS
========================================================= */

const TELEGRAM_INIT_DATA_MAX_AGE =
  24 * 60 * 60;

const ALLOWED_MODULES = [
  "m1",
  "m2",
  "m3",
  "m4",
  "m5",
  "m6",
  "m7",
  "m8",
  "m9",
  "m10",
] as const;

const LEVELS = [
  "easy",
  "medium",
  "hard",
  "case",
] as const;


/* =========================================================
   RESPONSE HELPERS
========================================================= */

function json(
  data: unknown,
  status = 200,
  headers: Record<string, string> = {}
): Response {
  return new Response(
    JSON.stringify(data, null, 2),
    {
      status,
      headers: {
        "content-type":
          "application/json; charset=utf-8",

        "cache-control":
          "no-store",

        ...headers,
      },
    }
  );
}


function corsHeaders(
  origin?: string | null
): Record<string, string> {
  return {
    "access-control-allow-origin":
      origin || "*",

    "access-control-allow-methods":
      "GET,POST,OPTIONS",

    "access-control-allow-headers":
      "Content-Type, X-Telegram-Init-Data",

    "access-control-max-age":
      "86400",
  };
}


function corsJson(
  request: Request,
  data: unknown,
  status = 200
): Response {
  return json(
    data,
    status,
    corsHeaders(
      request.headers.get("origin")
    )
  );
}


/* =========================================================
   TASHKENT TIME
========================================================= */

function getTashkentDate(): Date {
  const now =
    new Date();

  const formatter =
    new Intl.DateTimeFormat(
      "en-US",
      {
        timeZone:
          "Asia/Tashkent",

        year:
          "numeric",

        month:
          "2-digit",

        day:
          "2-digit",

        hour:
          "2-digit",

        minute:
          "2-digit",

        second:
          "2-digit",

        hour12:
          false,
      }
    );

  const parts =
    formatter.formatToParts(now);

  const get =
    (type: string) =>
      parts.find(
        (part) =>
          part.type === type
      )?.value ?? "0";

  return new Date(
    Date.UTC(
      Number(get("year")),
      Number(get("month")) - 1,
      Number(get("day")),
      Number(get("hour")),
      Number(get("minute")),
      Number(get("second"))
    )
  );
}


function getTashkentParts() {
  const date =
    getTashkentDate();

  return {
    date:
      date
        .toISOString()
        .slice(0, 10),

    hour:
      date.getUTCHours(),

    minute:
      date.getUTCMinutes(),

    second:
      date.getUTCSeconds(),
  };
}


/* =========================================================
   TELEGRAM API
========================================================= */

async function telegramRequest<T = unknown>(
  env: Env,
  method: string,
  body: Record<string, unknown> = {},
  preserveText=false,
  acceptNotModified=false
): Promise<T | null> {
  if (
    !env.TELEGRAM_BOT_TOKEN
  ) {
    console.error(
      "TELEGRAM_BOT_TOKEN mavjud emas"
    );

    return null;
  }

  try {
    const response =
      await fetch(
        `https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/${method}`,
        {
          method:
            "POST",

          headers: {
            "content-type":
              "application/json",
          },

          body:
            JSON.stringify(telegramAlphabet(body,preserveText)),
        }
      );

    const data =
      await response.json() as {
        ok: boolean;
        result?: T;
        description?: string;
      };

    if (!data.ok) {
      if(acceptNotModified&&method==='editMessageText'&&data.description?.toLowerCase().includes('message is not modified'))return true as unknown as T;
      console.error(
        `Telegram API xatosi: ${method}`,
        data.description
      );

      return null;
    }

    return (
      data.result ??
      null
    );
  } catch (error) {
    console.error(
      `Telegram request error: ${method}`,
      error instanceof Error ? error.name : "UnknownError"
    );

    return null;
  }
}


/* =========================================================
   SEND MESSAGE
========================================================= */

async function sendMessage(
  env: Env,
  chatId: number | string,
  text: string,
  replyMarkup?: unknown
) {
  return telegramRequest(
    env,
    "sendMessage",
    {
      chat_id:
        chatId,

      text,

      parse_mode:
        "HTML",

      disable_web_page_preview:
        true,

      ...(replyMarkup
        ? {
            reply_markup:
              replyMarkup,
          }
        : {}),
    }
  );
}


/* =========================================================
   CALLBACK
========================================================= */

async function answerCallback(
  env: Env,
  callbackId: string,
  text?: string
) {
  return telegramRequest(
    env,
    "answerCallbackQuery",
    {
      callback_query_id:
        callbackId,

      ...(text
        ? {
            text,
            show_alert:
              false,
          }
        : {}),
    }
  );
}


/* =========================================================
   KEYBOARDS
========================================================= */

function phoneKeyboard() {
  return {
    keyboard: [
      [
        {
          text:
            "📱 TELEFON RAQAMIMNI YUBORISH",

          request_contact:
            true,
        },
      ],
    ],

    resize_keyboard:
      true,

    one_time_keyboard:
      true,
    is_persistent: true,
  };
}


function removeKeyboard() {
  return {
    remove_keyboard:
      true,
  };
}


/*
 * Main Mini App uchun STARTAPP link.
 *
 * Inline web_app emas.
 */
function getMiniAppStartLink(
  payload?: string
) {
  const base =
    `https://t.me/${BOT_USERNAME}`;

  if (!payload) {
    return base;
  }

  return (
    `${base}?startapp=` +
    encodeURIComponent(payload)
  );
}


const GROWTH_GOAL = 10000;
const GROWTH_URL = 'https://t.me/'+BOT_USERNAME+'?start=week10k';
const GROWTH_GROUP_URL = 'https://t.me/'+BOT_USERNAME+'?startgroup=week10k';
const GROWTH_SHARE_TEXT = '🎓 Bepul bilim musobaqasi! Botni guruhga qo‘shing, admin qiling, /start orqali sinf va fanlarni tanlang. 30 ta test, jonli reyting va g‘oliblar!';
const growthShareUrl = () => 'https://t.me/share/url?url='+encodeURIComponent(GROWTH_URL)+'&text='+encodeURIComponent(GROWTH_SHARE_TEXT);
function growthButtons() {
  return [[{text:'➕ GURUHGA QO‘SHISH',url:GROWTH_GROUP_URL}],[{text:'📣 Do‘stlarga ulashish',url:growthShareUrl()}]];
}
const GROUP_GUIDE = '<b>🏆 Guruhingizda bepul test musobaqasi!</b>\n\n1️⃣ «GURUHGA QO‘SHISH» tugmasini bosing va guruhni tanlang.\n2️⃣ Botni administrator qiling.\n3️⃣ Guruh admini /start yozib yo‘nalish, sinf va fanlarni tanlaydi.\n4️⃣ Musobaqani boshlang: 30 ta savol, har biriga 60 soniya, yakunda reyting va g‘oliblar.\n\nO‘quvchilar, pedagoglar, direktorlar, bog‘cha va texnikum yo‘nalishlari mavjud. Istalgan vaqtda boshlash mumkin.';
function announcementOptInRow(){return [{text:'🔔 Kunlik e’lonlarga obuna',callback_data:'announce:on'}]}
async function sendGrowthGuide(env:Env,chatId:number) {
  if(!await requireAnnouncementPhone(env,chatId))return;
  await sendMessage(env,chatId,GROUP_GUIDE+'\n\nKunlik bepul musobaqa e’lonlarini istasangiz, obuna bo‘ling.',{inline_keyboard:[...growthButtons(),announcementOptInRow()]});
}
function accessKeyboard() {
  return { inline_keyboard: [
    [{ text: "🚀 DASTURGA KIRISH", web_app: { url: MINI_APP_URL } }],
    [{text:"📝 Test yo‘nalishlari",callback_data:"pm:tests"}],
    [{text:'📊 Natijalarim',callback_data:'pm:results:7'},{text:'🎯 Tayyorlanish rejam',callback_data:'pm:plan:7'}],
    [{text:'🎓 Sertifikatlarim',callback_data:'pm:certs:1'},{text:'🏆 Olimpiada',callback_data:'pm:olympiad'}],
    [{text:'💬 Bilim Chat',web_app:{url:MINI_APP_URL+'?section=chat'}},{text:'📽 Taqdimot',web_app:{url:MINI_APP_URL+'?section=presentation'}}],
    [{text:'📚 Imkoniyatlar',callback_data:'pm:services'},{text:'🔔 E’lonlar',callback_data:'pm:announcements'}],
    ...growthButtons()
  ] };
}


/* Group quiet mode is the default. A separate policy preserves saved test
   configuration and ongoing contests without silently opting groups into posts. */
async function ensureGroupQuietPolicy(env:Env){
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS group_quiet_policy(
    chat_id TEXT PRIMARY KEY,daily_quiz INTEGER NOT NULL DEFAULT 0,
    announcements INTEGER NOT NULL DEFAULT 0,keyboard_cleared INTEGER NOT NULL DEFAULT 0,
    menu_id INTEGER,menu_at INTEGER NOT NULL DEFAULT 0)`).run()
}
async function groupDailyEnabled(env:Env,chatId:string){
  await ensureGroupQuietPolicy(env)
  return (await env.DB.prepare('SELECT daily_quiz FROM group_quiet_policy WHERE chat_id=?').bind(chatId).first<{daily_quiz:number}>())?.daily_quiz===1
}
async function setGroupQuietOption(env:Env,chatId:number,option:'daily_quiz'|'announcements',enabled:boolean){
  await ensureGroupQuietPolicy(env)
  await env.DB.prepare(`INSERT INTO group_quiet_policy(chat_id,${option}) VALUES(?,?) ON CONFLICT(chat_id) DO UPDATE SET ${option}=excluded.${option}`).bind(String(chatId),enabled?1:0).run()
}
async function clearOldGroupKeyboard(env:Env,chatId:number){
  await ensureGroupSettings(env)
  const row=await env.DB.prepare('SELECT keyboard_cleared FROM group_quiet_policy WHERE chat_id=?').bind(String(chatId)).first<{keyboard_cleared:number}>()
  if(row?.keyboard_cleared)return
  // Only established groups could have the old persistent /start keyboard.
  const old=await env.DB.prepare('SELECT 1 AS ok FROM group_test_settings WHERE chat_id=? UNION SELECT 1 FROM group_test_drafts WHERE chat_id=? LIMIT 1').bind(String(chatId),String(chatId)).first()
  if(old){
    const sent=await telegramRequest(env,'sendMessage',{chat_id:chatId,text:'🔕 Guruh rejimi: bot faqat administrator buyruqlariga javob beradi.',reply_markup:removeKeyboard(),disable_notification:true})
    if(!sent)return
  }
  await env.DB.prepare('INSERT INTO group_quiet_policy(chat_id,keyboard_cleared) VALUES(?,1) ON CONFLICT(chat_id) DO UPDATE SET keyboard_cleared=1').bind(String(chatId)).run()
}

/* Daily announcements: verified private chats only; groups require renewed admin opt-in. */
const VERIFIED_ANNOUNCEMENT_RECIPIENT_SQL = `((s.kind='group' AND EXISTS (SELECT 1 FROM group_quiet_policy p WHERE p.chat_id=s.chat_id AND p.announcements=1)) OR (s.kind='private' AND EXISTS (
  SELECT 1 FROM bot_users u WHERE u.telegram_id=CAST(s.chat_id AS INTEGER)
    AND length(CASE WHEN substr(u.phone,1,1)='+' THEN substr(u.phone,2) ELSE u.phone END) BETWEEN 7 AND 15
    AND (CASE WHEN substr(u.phone,1,1)='+' THEN substr(u.phone,2) ELSE u.phone END) NOT GLOB '*[^0-9]*'
)))`;
async function requireAnnouncementPhone(env:Env,chatId:number){
  await ensureAccessTables(env);
  if((await getAccessStatus(env,chatId)).phoneVerified)return true;
  await sendMessage(env,chatId,'📱 Avval o‘zingizning telefon raqamingizni tasdiqlang.',phoneKeyboard());
  return false;
}
async function ensureAnnouncements(env:Env){
  await ensureGroupQuietPolicy(env);
  await env.DB.batch([
    env.DB.prepare("CREATE TABLE IF NOT EXISTS bot_announcement_subscriptions (chat_id TEXT PRIMARY KEY,kind TEXT NOT NULL CHECK(kind IN ('private','group')),enabled INTEGER NOT NULL DEFAULT 0,updated_at INTEGER NOT NULL,last_attempt_day TEXT,next_attempt_at INTEGER NOT NULL DEFAULT 0,last_sent_day TEXT)"),
    env.DB.prepare("CREATE INDEX IF NOT EXISTS bot_announcement_queue ON bot_announcement_subscriptions(enabled,last_attempt_day,next_attempt_at,updated_at)"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS bot_announcement_dispatch (id INTEGER PRIMARY KEY CHECK(id=1),paused_until INTEGER NOT NULL DEFAULT 0,official_check_day TEXT)"),
    env.DB.prepare("CREATE TABLE IF NOT EXISTS bot_feature_announcement_delivery (campaign TEXT NOT NULL,chat_id TEXT NOT NULL,kind TEXT NOT NULL,state TEXT NOT NULL,updated_at INTEGER NOT NULL,PRIMARY KEY(campaign,chat_id))")
  ]);
}
async function setAnnouncementSubscription(env:Env,chatId:number,kind:'private'|'group',enabled:boolean){
  await ensureAnnouncements(env);
  if(kind==='group')await setGroupQuietOption(env,chatId,'announcements',enabled);
  await env.DB.prepare(`INSERT INTO bot_announcement_subscriptions(chat_id,kind,enabled,updated_at)
    VALUES(?,?,?,?) ON CONFLICT(chat_id) DO UPDATE SET enabled=excluded.enabled,updated_at=excluded.updated_at`).bind(String(chatId),kind,enabled?1:0,Date.now()).run();
}
function announcementKeyboard(kind:'private'|'group'){
  const primary=kind==='private'?[{text:'🚀 Botni ochish',web_app:{url:MINI_APP_URL}}]:[];
  const stop=kind==='private'?[{text:'🔕 E’lonlarni o‘chirish',callback_data:'announce:off'}]:[{text:'📖 Botni ochish',url:GROWTH_URL}];
  return {inline_keyboard:kind==='group'?[stop]:[primary,...growthButtons(),stop]};
}
function announcementText(date:string,kind:'private'|'group'){
  return dailyAnnouncement(date)+(kind==='group'?'\n\nE’lonlarni o‘chirish: admin /elon_ochir.':'\n\nE’lonlar ixtiyoriy: istalgan vaqtda o‘chirishingiz mumkin.');
}
async function showAnnouncementSettings(env:Env,chatId:number,kind:'private'|'group'){
  if(kind==='private'&&!await requireAnnouncementPhone(env,chatId))return;
  await ensureAnnouncements(env);
  const row=await env.DB.prepare("SELECT s.enabled FROM bot_announcement_subscriptions s WHERE s.chat_id=? AND "+VERIFIED_ANNOUNCEMENT_RECIPIENT_SQL).bind(String(chatId)).first<{enabled:number}>();
  const text='🔔 <b>Kunlik musobaqa e’lonlari</b>\n\n'+(row?.enabled?'✅ Obuna yoqilgan.':'🔕 Obuna o‘chirilgan.')+'\nKuniga bir marta, soat 10:00 dan boshlab.\n\n'+announcementText(getTashkentParts().date,kind);
  const controls=kind==='private'?{inline_keyboard:[[ {text:'🔔 Obuna bo‘lish',callback_data:'announce:on'},{text:'🔕 O‘chirish',callback_data:'announce:off'}],...growthButtons()]}:announcementKeyboard(kind);
  await sendMessage(env,chatId,text,controls);
}
async function sendVerifiedWelcomeAnnouncement(env:Env,chatId:number){
  if(!await requireAnnouncementPhone(env,chatId))return;
  await ensureAnnouncements(env);
  const date=getTashkentParts().date;
  await env.DB.prepare("INSERT OR IGNORE INTO bot_announcement_subscriptions(chat_id,kind,enabled,updated_at) VALUES(?,'private',0,?)").bind(String(chatId),Date.now()).run();
  const claimed=await env.DB.prepare("UPDATE bot_announcement_subscriptions SET last_attempt_day=? WHERE chat_id=? AND kind='private' AND (last_attempt_day IS NULL OR last_attempt_day<>?)").bind(date,String(chatId),date).run();
  if(!claimed.meta.changes)return;
  const sent=await sendMessage(env,chatId,announcementText(date,'private')+'\n\n🔔 Istasangiz, har kunlik musobaqa e’lonlariga obuna bo‘ling.',{inline_keyboard:[[{text:'🚀 Botni ochish',web_app:{url:MINI_APP_URL}}],...growthButtons(),announcementOptInRow()]});
  if(sent!==null)await env.DB.prepare('UPDATE bot_announcement_subscriptions SET last_sent_day=? WHERE chat_id=? AND last_attempt_day=?').bind(date,String(chatId),date).run();
}
// One-time product update. Never enroll a chat automatically or repeat the update.
const FEATURE_CAMPAIGN='certificates-market-20261230'
const featureWindow=(date:string)=>date>='2026-12-30'&&date<'2027-01-04'
const FEATURE_MESSAGE='🎉 <b>BILIM AI — IKKITA YANGILIK!</b>\n\n🎓 <b>Sertifikat va diplomlaringiz bir joyda!</b>\nBot ilovasidagi «Sertifikatlarim» bo‘limiga kiring. Testda 70% dan yuqori natija bilan olingan sertifikatlarni kichik rasmlarda ko‘ring, kattalashtiring va PDFni bot orqali oling. Olimpiada diplomlari ham alohida saqlanadi.\n\n🛍 <b>Bilim Market — ijodingizni qadrlang!</b>\nMaktab, MTT va texnikum yo‘nalishlarida o‘zingiz yaratgan qo‘l mehnati mahsulotlari, ijodiy ishlar va loyihalarni joylashtiring. Narxni so‘mda belgilang yoki auksion orqali takliflar qabul qiling. Savdo uchun telefon raqamingizni tasdiqlang.\n\n🚀 Yangiliklarni sinab ko‘ring: https://t.me/topmenejerbot'
function featureAnnouncementText(kind:'private'|'group'){
 return FEATURE_MESSAGE+(kind==='group'?'\n\nE’lonlarni o‘chirish: admin /elon_ochir.':'\n\nE’lonlar ixtiyoriy: istalgan vaqtda o‘chirishingiz mumkin.')
}
type AnnouncementRecipient={chat_id:string;kind:'private'|'group'};
async function postDailyAnnouncement(env:Env,row:AnnouncementRecipient,date:string,feature=false){
  // Do not retry network-ambiguous sends; Telegram may already have accepted them.
  try {
    const response=await fetch('https://api.telegram.org/bot'+env.TELEGRAM_BOT_TOKEN+'/sendMessage',{
      method:'POST',headers:{'content-type':'application/json'},signal:AbortSignal.timeout(8000),
      body:JSON.stringify(telegramAlphabet({chat_id:row.chat_id,text:feature?featureAnnouncementText(row.kind):announcementText(date,row.kind),parse_mode:'HTML',disable_web_page_preview:true,disable_notification:row.kind==='group',reply_markup:announcementKeyboard(row.kind)}))
    });
    const body=await response.json() as {ok?:boolean;error_code?:number;description?:string;parameters?:{retry_after?:number}};
    if(body.ok===true)return {state:'sent' as const};
    if(response.status===429||body.error_code===429)return {state:'retry' as const,delay:Math.min(3600,Math.max(60,Number(body.parameters?.retry_after)||60))*1000};
    if(response.status===403||body.error_code===403||((response.status===400||body.error_code===400)&&/chat not found/i.test(body.description??'')))return {state:'disabled' as const};
  }catch{}
  return {state:'unknown' as const};
}
async function announcementHealth(env:Env){
  try{
    await ensureAnnouncements(env);
    const row=await env.DB.prepare(`SELECT COALESCE(SUM(CASE WHEN enabled=1 THEN 1 ELSE 0 END),0) AS subscribed,COALESCE(SUM(CASE WHEN last_sent_day=? THEN 1 ELSE 0 END),0) AS deliveredToday FROM bot_announcement_subscriptions s WHERE ${VERIFIED_ANNOUNCEMENT_RECIPIENT_SQL}`).bind(getTashkentParts().date).first<{subscribed:number;deliveredToday:number}>();
    const feature=await env.DB.prepare("SELECT COALESCE(SUM(CASE WHEN state='sent' AND kind='private' THEN 1 ELSE 0 END),0) privateSent,COALESCE(SUM(CASE WHEN state='sent' AND kind='group' THEN 1 ELSE 0 END),0) groupSent,COALESCE(SUM(CASE WHEN state IN ('unknown','claimed') THEN 1 ELSE 0 END),0) uncertain FROM bot_feature_announcement_delivery WHERE campaign=?").bind(FEATURE_CAMPAIGN).first<{privateSent:number;groupSent:number;uncertain:number}>();
    return {subscribed:row?.subscribed??0,deliveredToday:row?.deliveredToday??0,startHour:ANNOUNCE_START_HOUR,endHour:ANNOUNCE_END_HOUR,templates:14,feature:{id:FEATURE_CAMPAIGN,privateSent:feature?.privateSent??0,groupSent:feature?.groupSent??0,uncertain:feature?.uncertain??0}};
  }catch{return null}
}
// A requested one-off update is distinct from daily promotions. Existing consent,
 // quiet hours, busy-group policy, and Telegram rate limits still apply.
async function runFeatureAnnouncements(env:Env){
 if(!env.TELEGRAM_BOT_TOKEN)return
 const {date,hour,minute}=getTashkentParts()
 if(!featureWindow(date)||hour<ANNOUNCE_START_HOUR||hour>=ANNOUNCE_END_HOUR||minute===0)return
 await ensureAnnouncements(env)
 const now=Date.now()
 const rows=(await env.DB.prepare(`SELECT s.chat_id,s.kind FROM bot_announcement_subscriptions s
 WHERE s.enabled=1 AND s.next_attempt_at<=? AND ${VERIFIED_ANNOUNCEMENT_RECIPIENT_SQL}
 AND NOT EXISTS(SELECT 1 FROM bot_feature_announcement_delivery d WHERE d.campaign=? AND d.chat_id=s.chat_id)
 AND NOT EXISTS(SELECT 1 FROM bot_announcement_dispatch p WHERE p.id=1 AND p.paused_until>?)
 AND (s.kind='private' OR NOT EXISTS(SELECT 1 FROM group_math_rounds r WHERE r.chat_id=s.chat_id AND r.status IN ('open','paused','closing')) AND NOT EXISTS(SELECT 1 FROM group_quiz_rounds r WHERE r.chat_id=s.chat_id AND r.status IN ('sending','open','closing')))
 ORDER BY s.updated_at,s.chat_id LIMIT 8`).bind(now,FEATURE_CAMPAIGN,now).all<AnnouncementRecipient>()).results??[]
 for(const row of rows){
  const claim=await env.DB.prepare(`INSERT OR IGNORE INTO bot_feature_announcement_delivery(campaign,chat_id,kind,state,updated_at)
   SELECT ?,s.chat_id,s.kind,'claimed',? FROM bot_announcement_subscriptions s WHERE s.chat_id=? AND s.enabled=1 AND ${VERIFIED_ANNOUNCEMENT_RECIPIENT_SQL}`).bind(FEATURE_CAMPAIGN,Date.now(),row.chat_id).run()
  if(!claim.meta.changes)continue
  const result=await postDailyAnnouncement(env,row,date,true)
  if(result.state==='retry'){
   await env.DB.batch([env.DB.prepare('DELETE FROM bot_feature_announcement_delivery WHERE campaign=? AND chat_id=?').bind(FEATURE_CAMPAIGN,row.chat_id),env.DB.prepare('UPDATE bot_announcement_subscriptions SET next_attempt_at=? WHERE chat_id=?').bind(Date.now()+result.delay,row.chat_id),env.DB.prepare('INSERT INTO bot_announcement_dispatch(id,paused_until) VALUES(1,?) ON CONFLICT(id) DO UPDATE SET paused_until=MAX(paused_until,excluded.paused_until)').bind(Date.now()+result.delay)])
   break
  }
  const writes=[env.DB.prepare('UPDATE bot_feature_announcement_delivery SET state=?,updated_at=? WHERE campaign=? AND chat_id=?').bind(result.state,Date.now(),FEATURE_CAMPAIGN,row.chat_id)]
  if(result.state==='sent')writes.push(env.DB.prepare('UPDATE bot_announcement_subscriptions SET last_attempt_day=?,last_sent_day=? WHERE chat_id=?').bind(date,date,row.chat_id))
  if(result.state==='disabled')writes.push(env.DB.prepare('UPDATE bot_announcement_subscriptions SET enabled=0 WHERE chat_id=?').bind(row.chat_id))
  if(result.state==='unknown')writes.push(env.DB.prepare('UPDATE bot_announcement_subscriptions SET last_attempt_day=? WHERE chat_id=?').bind(date,row.chat_id))
  await env.DB.batch(writes)
 }
}
async function runDailyAnnouncements(env:Env){
  if(!env.TELEGRAM_BOT_TOKEN)return;
  const {date,hour,minute}=getTashkentParts();
  if(hour<ANNOUNCE_START_HOUR||hour>=ANNOUNCE_END_HOUR||minute===0)return;
  await ensureAnnouncements(env);
  const now=Date.now();
  // Do not subscribe any group automatically. Only its admin can opt in.
  const claimed=(await env.DB.prepare(`UPDATE bot_announcement_subscriptions SET last_attempt_day=?
    WHERE chat_id IN (SELECT chat_id FROM bot_announcement_subscriptions s WHERE enabled=1 AND (last_attempt_day IS NULL OR last_attempt_day<>?) AND next_attempt_at<=?
      AND ${VERIFIED_ANNOUNCEMENT_RECIPIENT_SQL}
      AND NOT EXISTS(SELECT 1 FROM bot_announcement_dispatch WHERE id=1 AND paused_until>?)
      ORDER BY updated_at,chat_id LIMIT ?) RETURNING chat_id,kind`).bind(date,date,now,now,ANNOUNCE_BATCH).all<AnnouncementRecipient>()).results??[];
  if(!claimed.length)return;
  for(let i=0;i<claimed.length;i+=4){
    const chunk=claimed.slice(i,i+4);
    const active=(await env.DB.prepare('SELECT chat_id FROM bot_announcement_subscriptions s WHERE enabled=1 AND last_attempt_day=? AND '+VERIFIED_ANNOUNCEMENT_RECIPIENT_SQL+' AND chat_id IN ('+chunk.map(()=>'?').join(',')+')').bind(date,...chunk.map(r=>r.chat_id)).all<{chat_id:string}>()).results??[];
    const activeSet=new Set(active.map(r=>r.chat_id));
    const writes:D1PreparedStatement[]=[];
    const sendable:AnnouncementRecipient[]=[];
    const groupIds=chunk.filter(r=>r.kind==='group'&&activeSet.has(r.chat_id)).map(r=>r.chat_id);
    let busyGroups=new Set(groupIds);
    if(groupIds.length){
      const slots=groupIds.map(()=>'?').join(',');
      try{
        const open=await env.DB.prepare("SELECT chat_id FROM group_math_rounds WHERE chat_id IN ("+slots+") AND status IN ('open','paused','closing') UNION SELECT chat_id FROM group_quiz_rounds WHERE chat_id IN ("+slots+") AND status IN ('sending','open','closing')").bind(...groupIds,...groupIds).all<{chat_id:string}>();
        busyGroups=new Set((open.results??[]).map(r=>r.chat_id));
      }catch{} // Defer groups when current quiz state cannot be checked.
    }
    for(const row of chunk){
      if(!activeSet.has(row.chat_id))continue;
      if(busyGroups.has(row.chat_id)){writes.push(env.DB.prepare('UPDATE bot_announcement_subscriptions SET last_attempt_day=NULL,next_attempt_at=? WHERE chat_id=? AND last_attempt_day=?').bind(Date.now()+600000,row.chat_id,date));continue;}
      sendable.push(row);
    }
    const results=await Promise.all(sendable.map(async row=>({row,result:await postDailyAnnouncement(env,row,date)})));
    let delay=0;
    for(const {row,result} of results){
      if(result.state==='sent')writes.push(env.DB.prepare('UPDATE bot_announcement_subscriptions SET last_sent_day=? WHERE chat_id=? AND last_attempt_day=?').bind(date,row.chat_id,date));
      if(result.state==='disabled')writes.push(env.DB.prepare('UPDATE bot_announcement_subscriptions SET enabled=0 WHERE chat_id=? AND last_attempt_day=?').bind(row.chat_id,date));
      if(result.state==='retry'){delay=Math.max(delay,result.delay);writes.push(env.DB.prepare('UPDATE bot_announcement_subscriptions SET last_attempt_day=NULL,next_attempt_at=? WHERE chat_id=? AND last_attempt_day=?').bind(Date.now()+result.delay,row.chat_id,date))}
    }
    if(delay){
      writes.push(env.DB.prepare('INSERT INTO bot_announcement_dispatch(id,paused_until) VALUES(1,?) ON CONFLICT(id) DO UPDATE SET paused_until=MAX(paused_until,excluded.paused_until)').bind(Date.now()+delay));
      for(const row of claimed.slice(i+4))writes.push(env.DB.prepare('UPDATE bot_announcement_subscriptions SET last_attempt_day=NULL,next_attempt_at=? WHERE chat_id=? AND last_attempt_day=?').bind(Date.now()+delay,row.chat_id,date));
    }
    if(writes.length)await env.DB.batch(writes);
    if(delay)break;
  }
}

/* =========================================================
   DATABASE — ACCESS TABLES
========================================================= */

async function ensureAccessTables(
  env: Env
) {
  await env.DB
    .prepare(`
      CREATE TABLE IF NOT EXISTS bot_users (
        telegram_id INTEGER PRIMARY KEY,
        first_name TEXT,
        last_name TEXT,
        username TEXT,
        phone TEXT,
        referred_by INTEGER,
        registered_at INTEGER NOT NULL,
        updated_at INTEGER NOT NULL
      )
    `)
    .run();

  await env.DB
    .prepare(`
      CREATE TABLE IF NOT EXISTS bot_pending_referrals (
        telegram_id INTEGER PRIMARY KEY,
        referrer_id INTEGER NOT NULL,
        created_at INTEGER NOT NULL
      )
    `)
    .run();

  await env.DB
    .prepare(`
      CREATE TABLE IF NOT EXISTS bot_referrals (
        referred_id INTEGER PRIMARY KEY,
        referrer_id INTEGER NOT NULL,
        created_at INTEGER NOT NULL
      )
    `)
    .run();

  await env.DB
    .prepare(`
      CREATE INDEX IF NOT EXISTS idx_bot_referrals_referrer
      ON bot_referrals(referrer_id)
    `)
    .run();

  await env.DB
    .prepare(`
      CREATE INDEX IF NOT EXISTS idx_bot_users_username
      ON bot_users(username)
    `)
    .run();
}


/* =========================================================
   DATABASE — CHALLENGE TABLES
========================================================= */

async function ensureChallengeTables(
  env: Env
) {
  await env.DB
    .prepare(`
      CREATE TABLE IF NOT EXISTS daily_challenges (
        id TEXT PRIMARY KEY,
        challenge_date TEXT NOT NULL,
        hour INTEGER NOT NULL,
        start_at INTEGER NOT NULL,
        end_at INTEGER NOT NULL,
        status TEXT NOT NULL
      )
    `)
    .run();

  await env.DB
    .prepare(`
      CREATE INDEX IF NOT EXISTS idx_daily_challenges_date
      ON daily_challenges(challenge_date)
    `)
    .run();

  await env.DB
    .prepare(`
      CREATE INDEX IF NOT EXISTS idx_daily_challenges_status
      ON daily_challenges(status)
    `)
    .run();

  await env.DB
    .prepare(`
      CREATE TABLE IF NOT EXISTS challenge_questions (
        challenge_id TEXT NOT NULL,
        question_index INTEGER NOT NULL,
        question_id TEXT NOT NULL,
        PRIMARY KEY (challenge_id, question_index)
      )
    `)
    .run();

  await env.DB
    .prepare(`
      CREATE INDEX IF NOT EXISTS idx_challenge_questions_challenge
      ON challenge_questions(challenge_id)
    `)
    .run();

  await env.DB
    .prepare(`
      CREATE INDEX IF NOT EXISTS idx_challenge_questions_question
      ON challenge_questions(question_id)
    `)
    .run();

  await env.DB
    .prepare(`
      CREATE TABLE IF NOT EXISTS challenge_participants (
        challenge_id TEXT NOT NULL,
        challenge_date TEXT NOT NULL,
        telegram_id INTEGER NOT NULL,
        score INTEGER NOT NULL DEFAULT 0,
        correct_answers INTEGER NOT NULL DEFAULT 0,
        total_questions INTEGER NOT NULL DEFAULT 0,
        duration_seconds INTEGER NOT NULL DEFAULT 0,
        submitted_at INTEGER NOT NULL,
        PRIMARY KEY (challenge_id, telegram_id)
      )
    `)
    .run();

  await env.DB
    .prepare(`
      CREATE INDEX IF NOT EXISTS idx_challenge_participants_date
      ON challenge_participants(challenge_date)
    `)
    .run();

  await env.DB
    .prepare(`
      CREATE INDEX IF NOT EXISTS idx_challenge_participants_user
      ON challenge_participants(telegram_id)
    `)
    .run();
}


/* =========================================================
   DATABASE — USER
========================================================= */

async function getBotUser(
  env: Env,
  telegramId: number
): Promise<BotUserRow | null> {
  return (
    await env.DB
      .prepare(`
        SELECT *
        FROM bot_users
        WHERE telegram_id = ?
        LIMIT 1
      `)
      .bind(
        telegramId
      )
      .first<BotUserRow>()
  ) ?? null;
}


/* =========================================================
   REFERRALS
========================================================= */



/* =========================================================
   PHONE
========================================================= */

function normalizePhone(
  phone: string
): string {
  const digits =
    phone.replace(
      /\D/g,
      ""
    );

  if (!digits) {
    return "";
  }

  return `+${digits}`;
}


/* =========================================================
   PENDING REFERRAL
========================================================= */



/* =========================================================
   USER REGISTRATION
========================================================= */

async function registerUser(env: Env, telegramUser: TelegramUser, phone: string) {
  const now = Date.now();
  await env.DB.prepare(`
    INSERT INTO bot_users (telegram_id, first_name, last_name, username, phone, registered_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(telegram_id) DO UPDATE SET
      first_name = excluded.first_name, last_name = excluded.last_name,
      username = excluded.username, phone = excluded.phone, updated_at = excluded.updated_at
  `).bind(telegramUser.id, telegramUser.first_name ?? null, telegramUser.last_name ?? null,
    telegramUser.username ?? null, normalizePhone(phone), now, now).run();
}

/* =========================================================
   GROUP MEMBERSHIP
========================================================= */

function getGroupChatId(_env: Env): string {
  return GROUP_USERNAME;
}




/* =========================================================
   ACCESS STATUS
========================================================= */

async function getAccessStatus(env: Env, telegramId: number) {
  const user = await getBotUser(env, telegramId);
  const phoneVerified = Boolean(user?.phone && /^\+?\d{7,15}$/.test(user.phone));
  return {
    registered: Boolean(user), phoneVerified, access: phoneVerified,
    requiredReferrals: 0, remaining: 0,
  };
}

/* =========================================================
   ACCESS PANEL
========================================================= */

async function trackBotActivity(env:Env,user:TelegramUser|undefined) {
  if(!user||user.is_bot||!Number.isSafeInteger(user.id)||user.id<=0)return;
  try {
    await env.DB.prepare('CREATE TABLE IF NOT EXISTS bot_activity (telegram_id INTEGER PRIMARY KEY, last_seen INTEGER NOT NULL)').run();
    const now=Date.now();
    await env.DB.prepare('INSERT INTO bot_activity(telegram_id,last_seen) VALUES(?,?) ON CONFLICT(telegram_id) DO UPDATE SET last_seen=excluded.last_seen WHERE bot_activity.last_seen<?').bind(user.id,now,now-60000).run();
  } catch(error){console.error('Bot activity tracking failed',error);}
}
async function botStatistics(env:Env) {
  await env.DB.prepare('CREATE TABLE IF NOT EXISTS bot_activity (telegram_id INTEGER PRIMARY KEY, last_seen INTEGER NOT NULL)').run();
  const now=Date.now();
  await ensureGroupSettings(env);
  await ensureCertificateProfiles(env);
  const stats=await env.DB.prepare(`WITH activity AS (
    SELECT CAST(telegram_id AS TEXT) id,last_seen,0 AS from_group FROM bot_activity
    UNION ALL SELECT CAST(telegram_id AS TEXT),updated_at,0 FROM bot_users
    UNION ALL SELECT CAST(telegram_id AS TEXT),created_at,0 FROM attempts
    UNION ALL SELECT CAST(telegram_id AS TEXT),updated_at,0 FROM users
    UNION ALL SELECT CAST(user_id AS TEXT),registered_at,0 FROM special_certificate_profiles
    UNION ALL SELECT CAST(user_id AS TEXT),answered_at,1 FROM group_quiz_votes
  ), people AS (SELECT CAST(CAST(id AS INTEGER) AS TEXT) id,MAX(last_seen) last_seen,MAX(from_group) from_group FROM activity WHERE id IS NOT NULL AND id<>'' AND id NOT GLOB '*[^0-9]*' AND CAST(id AS INTEGER)>0 GROUP BY CAST(id AS INTEGER))
  SELECT COUNT(*) tracked,COALESCE(SUM(from_group),0) groupParticipants,COALESCE(SUM(last_seen>=?),0) day,COALESCE(SUM(last_seen>=?),0) week,COALESCE(SUM(last_seen>=?),0) month FROM people`).bind(now-86400000,now-7*86400000,now-30*86400000).first<{tracked:number;groupParticipants:number;day:number;week:number;month:number}>();
  const registered=await env.DB.prepare("SELECT COUNT(*) AS total FROM (SELECT CAST(telegram_id AS TEXT) AS id FROM bot_users WHERE phone IS NOT NULL AND LENGTH(TRIM(phone))>=7 UNION SELECT user_id AS id FROM special_certificate_profiles)").first<{total:number}>();
  let campaign:number|null=null;
  try { const c=await env.DB.prepare('SELECT COUNT(*) AS total FROM growth_campaign_starts').first<{total:number}>(); campaign=c?.total??0; } catch {}
  let groups:number|null=null;
  try { const g=await env.DB.prepare('SELECT COUNT(*) AS total FROM group_test_settings WHERE enabled=1').first<{total:number}>(); groups=g?.total??0; } catch {}
  return {registered:registered?.total??0,totalUsers:stats?.tracked??0,groupParticipants:stats?.groupParticipants??0,day:stats?.day??0,week:stats?.week??0,month:stats?.month??0,groups,campaign};
}
// A chat membership total is audience reach, not a count of distinct humans.
// Only recent counts obtained from the Telegram API while this bot is a member are included.
const AUDIENCE_FRESH_MS=24*60*60*1000
async function ensureAudienceTable(env:Env){
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS group_audience (
    chat_id TEXT PRIMARY KEY,present INTEGER NOT NULL DEFAULT 1,member_count INTEGER,checked_at INTEGER NOT NULL DEFAULT 0,
    next_check INTEGER NOT NULL DEFAULT 0,seen_at INTEGER NOT NULL DEFAULT 0
  )`).run()
}
async function seedGroupAudience(env:Env){
  await ensureAudienceTable(env);await ensureGroupSettings(env);await ensureAnnouncements(env)
  await env.DB.prepare(`INSERT OR IGNORE INTO group_audience(chat_id) SELECT chat_id FROM (
    SELECT chat_id FROM group_test_settings UNION SELECT chat_id FROM group_test_drafts UNION SELECT chat_id FROM group_quiet_policy
    UNION SELECT chat_id FROM bot_announcement_subscriptions WHERE kind='group'
  ) WHERE CAST(chat_id AS INTEGER)<0`).run()
}
async function observeGroupAudience(env:Env,chatId:number,present:boolean){
  if(!Number.isSafeInteger(chatId)||chatId>=0)return
  await ensureAudienceTable(env)
  await env.DB.prepare(`INSERT INTO group_audience(chat_id,present,seen_at) VALUES(?,?,?)
    ON CONFLICT(chat_id) DO UPDATE SET present=excluded.present,seen_at=excluded.seen_at,
    member_count=CASE WHEN excluded.present=0 OR group_audience.present=0 THEN NULL ELSE group_audience.member_count END,
    checked_at=CASE WHEN excluded.present=0 OR group_audience.present=0 THEN 0 ELSE group_audience.checked_at END,
    next_check=CASE WHEN excluded.present=0 OR group_audience.present=0 THEN 0 ELSE group_audience.next_check END`).bind(String(chatId),present?1:0,Date.now()).run()
}
async function refreshGroupAudience(env:Env){
  await seedGroupAudience(env)
  const now=Date.now(),rows=(await env.DB.prepare('SELECT chat_id,seen_at FROM group_audience WHERE present=1 AND next_check<=? ORDER BY next_check LIMIT 4').bind(now).all<{chat_id:string;seen_at:number}>()).results??[]
  if(!rows.length)return
  const me=await telegramRequest<{id:number}>(env,'getMe')
  if(!me)return
  await Promise.all(rows.map(async row=>{
    // Per-chat lease: repeated cron invocations cannot overlap API checks.
    const claim=await env.DB.prepare('UPDATE group_audience SET next_check=? WHERE chat_id=? AND present=1 AND next_check<=? AND seen_at=?').bind(now+10*60000,row.chat_id,now,row.seen_at).run()
    if(!claim.meta.changes)return
    const member=await telegramRequest<{status:string;is_member?:boolean}>(env,'getChatMember',{chat_id:row.chat_id,user_id:me.id})
    if(member&&(member.status==='left'||member.status==='kicked'||member.status==='restricted'&&!member.is_member)){
      await env.DB.prepare('UPDATE group_audience SET present=0,member_count=NULL,checked_at=0 WHERE chat_id=? AND present=1 AND seen_at=?').bind(row.chat_id,row.seen_at).run();return
    }
    if(!member)return
    const count=await telegramRequest<number>(env,'getChatMemberCount',{chat_id:row.chat_id})
    if(typeof count!=='number'||!Number.isSafeInteger(count)||count<1)return
    // Telegram returns memberships including bots; exclude this bot only (other bots are unknown).
    await env.DB.prepare('UPDATE group_audience SET member_count=?,checked_at=?,next_check=? WHERE chat_id=? AND present=1 AND seen_at=?').bind(Math.max(0,count-1),Date.now(),Date.now()+6*60*60000,row.chat_id,row.seen_at).run()
  }))
}
async function sendAudienceStats(env:Env,chatId:number){
  try{
    const stats=await botStatistics(env)
    await seedGroupAudience(env)
    const reach=await env.DB.prepare('SELECT COALESCE(SUM(CASE WHEN checked_at>=? THEN member_count ELSE 0 END),0) AS memberships,COALESCE(SUM(CASE WHEN checked_at>=? AND member_count IS NOT NULL THEN 1 ELSE 0 END),0) AS counted,COUNT(*) AS known FROM group_audience WHERE present=1').bind(Date.now()-AUDIENCE_FRESH_MS,Date.now()-AUDIENCE_FRESH_MS).first<{memberships:number;counted:number;known:number}>()
    const n=stats.totalUsers.toLocaleString('uz-UZ'),members=reach?.counted?String(reach.memberships.toLocaleString('uz-UZ')):reach?.known===0?'0':'hisoblanmoqda'
    const suffix=reach&&reach.counted<reach.known?' (tekshirilgan guruhlar)':''
    await sendMessage(env,chatId,'👥 <b>Jami foydalanuvchilar: '+n+'</b>\nBot, sayt/Mini App va guruh testlaridagi noyob hisoblar.\n\n👥 <b>Guruhlardagi jami a’zoliklar: '+members+'</b>'+suffix+'\nBir kishi bir nechta guruhda bo‘lishi mumkin.')
  }catch{await sendMessage(env,chatId,'Statistika vaqtincha mavjud emas.')}
}
async function sendAccessPanel(env: Env, telegramUser: TelegramUser, chatId: number, intro?: string) {
  const status = await getAccessStatus(env, telegramUser.id);
  // Global audience aggregation is expensive on every /start; /stats remains available.
  if (!status.phoneVerified) {
    await sendMessage(env, chatId,
      "<b>🎓 BILIM AI — MENEJERLIK</b>\n\nPlatformadan foydalanish mutlaqo bepul!\n\n📚 Testlar, attestatsiya, olimpiada va AI yordamchi. Barcha bo‘limlar: /imkoniyatlar.\n\nPastdagi «TELEFON RAQAMIMNI YUBORISH» tugmasini bosing. Faqat o‘zingizning Telegram raqamingiz yuboriladi. Raqam ro‘yxatdan o‘tish va natijalarni akkauntingizga bog‘lash uchun saqlanadi.",
      phoneKeyboard());
    return;
  }
  await sendMessage(env, chatId,
    (intro ? intro + "\n\n" : "") + "<b>🎓 BILIM AI | Shaxsiy menyu</b>\n\n✅ Telefon raqamingiz tasdiqlangan.\n\nO‘zingizga kerakli xizmatni tanlang. Testlar, natijalar, sertifikatlar va guruh musobaqalari bir joyda.\n\nJami foydalanuvchilar soni: /stats",
    accessKeyboard());
}

/* =========================================================
   START PAYLOAD
========================================================= */



async function handleStart(env: Env, message: TelegramMessage) {
  if (!message.from || message.chat.type !== "private") return;
  await ensureAccessTables(env);
  const certificatePayload=message.text?.trim().split(/\s+/)[1]??''
  if(/^verify_[a-f0-9]{32}$/i.test(certificatePayload)){await verifySpecialCertificate(env,message.chat.id,certificatePayload.slice(7).toLowerCase());return}
  if(/^cert_[a-f0-9]{32}$/i.test(certificatePayload)){await resendSpecialCertificate(env,message.chat.id,certificatePayload.slice(5).toLowerCase());return}
  if(certificatePayload==='certificates'){await listSpecialCertificates(env,message.chat.id,1);return}
  if(certificatePayload==='certificate'){
    await claimSpecialCertificates(env,message.chat.id);
    return;
  }
  if(message.text?.trim().split(/\s+/)[1]==='week10k'){
    try {
      await env.DB.prepare('CREATE TABLE IF NOT EXISTS growth_campaign_starts (telegram_id INTEGER PRIMARY KEY, first_seen INTEGER NOT NULL)').run();
      await env.DB.prepare('INSERT OR IGNORE INTO growth_campaign_starts(telegram_id,first_seen) VALUES(?,?)').bind(message.from.id,Date.now()).run();
    } catch(error){console.error('Campaign tracking failed',error);}
  }
  await sendAccessPanel(env, message.from, message.chat.id);
}

/* =========================================================
   CONTACT
========================================================= */

async function handleContact(
  env: Env,
  message: TelegramMessage
) {
  const user =
    message.from;

  const contact =
    message.contact;

  if (
    !user || !contact || message.chat.type !== "private"
  ) {
    return;
  }

  /*
   * Faqat Telegram akkaunt egasining
   * o‘z contact'i qabul qilinadi.
   */
  if (
    contact.user_id !== user.id || !/^\+?\d{7,15}$/.test(normalizePhone(contact.phone_number))
  ) {
    await sendMessage(
      env,
      message.chat.id,
`
❌ <b>Telefon raqami tasdiqlanmadi.</b>

Iltimos, aynan Telegram akkauntingizga tegishli telefon raqamini yuboring.
      `.trim(),

      phoneKeyboard()
    );

    return;
  }

  await ensureAccessTables(
    env
  );

  const previouslyVerified=(await getAccessStatus(env,user.id)).phoneVerified;
  await registerUser(
    env,
    user,
    contact.phone_number
  );

  await sendMessage(
    env,
    message.chat.id,
    "✅ Telefon raqamingiz muvaffaqiyatli tasdiqlandi.",

    removeKeyboard()
  );

  await sendAccessPanel(
    env,
    user,
    message.chat.id
  );
  if(!previouslyVerified){
    // The first announcement is onboarding only; recurring messages remain opt-in.
    try{await sendVerifiedWelcomeAnnouncement(env,message.chat.id);}catch(error){console.error('Welcome announcement failed',error);}
  }
}


/* =========================================================
   STATUS
========================================================= */

async function handleStatus(
  env: Env,
  message: TelegramMessage
) {
  const user =
    message.from;

  if (!user) {
    return;
  }

  await ensureAccessTables(
    env
  );

  await sendAccessPanel(
    env,
    user,
    message.chat.id
  );
}


/* =========================================================
   REFERRAL
========================================================= */

async function handleReferral(env: Env, message: TelegramMessage) {
  await sendGrowthGuide(env,message.chat.id);
}

/* =========================================================
   TEXT HANDLER
========================================================= */

async function sendPersonalPanel(env:Env,user:TelegramUser,chatId:number,rawPeriod:unknown,plan=false,messageId?:number){
  if(user.is_bot||user.id!==chatId)return
  if(!await requireAnnouncementPhone(env,chatId))return
  const period=personalPeriod(rawPeriod)
  try{
    await ensureGroupSettings(env);await ensureGroupMath(env)
    const result=await personalHistory(new Request('https://internal/my-history?period='+period+(plan?'&summary=1':'')),env.DB,String(user.id),appAwardLabel,timedGroupLabel)
    if(!result.ok)throw new Error('Personal history unavailable')
    const summary=await result.json() as PersonalSummary
    const text=personalPanel(summary,period,plan),keyboard=personalPanelKeyboard(period,MINI_APP_URL,plan)
    if(messageId&&await telegramRequest(env,'editMessageText',{chat_id:chatId,message_id:messageId,text,parse_mode:'HTML',reply_markup:keyboard},false,true))return
    await sendMessage(env,chatId,text,keyboard)
  }catch(error){
    console.error('Private dashboard failed',error)
    await sendMessage(env,chatId,'Natijalarni hozir yuklab bo‘lmadi. Birozdan so‘ng yana urinib ko‘ring.',accessKeyboard())
  }
}
async function showPrivateServices(env:Env,chatId:number){
 await sendMessage(env,chatId,'<b>📚 BILIM AI — imkoniyatlar</b>\n\n• 1–11-sinf fanlari, PISA, mantiq, IQ va Prezident maktabi\n• Pedagoglar attestatsiyasi va MTT tarbiyachilari\n• Maktab, MTT va texnikum rahbarlari\n• MTT hamshiralari uchun kasbiy testlar\n• Olimpiada, reyting, sertifikat va diplomlar\n• AI yordamchi, taqdimotlar va Bilim Market',accessKeyboard())
}

async function handleText(
  env: Env,
  message: TelegramMessage
) {
  const text =
    message.text?.trim() ??
    "";

  if (!text) {
    return;
  }

  if (message.chat.type !== "private") return;

  await ensureAccessTables(env);

  const command =
    text
      .split(/\s+/)[0]
      .split("@")[0]
      .toLowerCase();

  if(!ownPrivateChat(message.chat,message.from))return;
  // Slash commands do not need to initialize or read certificate drafts.
  if((!text.startsWith('/')||command==='/cancel')&&await handleCertDraft(env,message,text))return;
  switch (command) {
    case "/sertifikat": {
      const code=text.split(/\s+/)[1]?.toLowerCase()
      if(code){if(/^[a-f0-9]{32}$/.test(code))await resendSpecialCertificate(env,message.chat.id,code);else await sendMessage(env,message.chat.id,'Sertifikat kodi 32 ta belgidan iborat. /sertifikatlar orqali kodni toping.')}
      else await claimSpecialCertificates(env,message.chat.id)
      return
    }
    case "/sertifikatlar":
      await listSpecialCertificates(env,message.chat.id,Math.max(1,Math.min(100,Math.floor(Number(text.split(/\s+/)[1])||1))))
      return
    case "/tekshir":{
      const code=text.split(/\s+/)[1]?.toLowerCase()
      if(!code||!(/^[a-f0-9]{32}$/.test(code)))await sendMessage(env,message.chat.id,'Tekshirish: /tekshir SERTIFIKAT_KODI')
      else await verifySpecialCertificate(env,message.chat.id,code)
      return
    }
    case "/olimpiada":
      if(!await requireAnnouncementPhone(env,message.chat.id))return;
      await sendMessage(env,message.chat.id,'🏆 <b>BILIM AI olimpiadasi</b>\n\nDushanba — maktab, seshanba — tuman, chorshanba — viloyat, payshanba — respublika finali.\n09:00–22:00. Bepul 30 ta test, kuchli uchlik keyingi bosqichga o‘tadi.\n\nDasturga kirib «Olimpiada» bo‘limini tanlang.',accessKeyboard());
      return;
    case "/elon":
      await showAnnouncementSettings(env,message.chat.id,'private');
      return;
    case "/elon_yoq":
    case "/elon_ochir":
      if(command==='/elon_yoq'&&!await requireAnnouncementPhone(env,message.chat.id))return;
      await setAnnouncementSubscription(env,message.chat.id,'private',command==='/elon_yoq');
      await sendMessage(env,message.chat.id,command==='/elon_yoq'?'✅ Kunlik e’lonlar yoqildi. O‘chirish: /elon_ochir.':'🔕 Kunlik e’lonlar o‘chirildi. Qayta yoqish: /elon_yoq.');
      return;
    case "/start":
      await handleStart(
        env,
        message
      );
      return;

    case "/stats":
    case "/statistika":
      await sendAudienceStats(env,message.chat.id);
      return;

    case "/status":
      await handleStatus(
        env,
        message
      );
      return;

    case "/guruh":
    case "/ref":
    case "/referral":
      await handleReferral(
        env,
        message
      );
      return;

    case "/natijalar":
    case "/reja":
      if(message.from)await sendPersonalPanel(env,message.from,message.chat.id,text.split(/\s+/)[1]??'7',command==='/reja');
      return;
    case "/menu":
      if(message.from)await sendAccessPanel(env,message.from,message.chat.id);
      return;
    case "/cancel":
      await sendMessage(env,message.chat.id,'Faol sertifikat anketasi yo‘q. /menu — asosiy menyu.');
      return;
    case "/imkoniyatlar":
    case "/bilim": {
      const verified=(await getAccessStatus(env,message.chat.id)).phoneVerified;
      await sendMessage(env,message.chat.id,`<b>🎓 Bilim AI — imkoniyatlar</b>\n\n📚 1–11-sinflar: fan testlari, PISA, mantiq va IQ, Prezident maktabiga tayyorgarlik.\n👩‍🏫 Pedagoglar: attestatsiya, malaka va kasbiy mashqlar.\n🏫 Rahbarlar: maktab, MTT va texnikum menejerligi.\n🩺 MTT hamshiralari: kasbiy testlar.\n🏆 Olimpiadalar, natijalar, reyting va mezonga mos sertifikatlar.\n🤖 AI yordamchi va taqdimot tayyorlash.\n\nGuruhda test musobaqasi: /guruh\nSertifikatlar: /sertifikat\n${verified?"Dasturga kirib o‘zingizga mos bo‘limni tanlang.":"Boshlash uchun Telegram raqamingizni tasdiqlang."}`,verified?accessKeyboard():phoneKeyboard());
      return;
    }
    case "/help":
      await sendMessage(
        env,
        message.chat.id,
`
<b>🎓 ${BOT_NAME}</b>

<b>Buyruqlar:</b>

/start — boshlash
/status — holatni ko‘rish
/stats — foydalanuvchilar soni
/guruh — guruhga qo‘shish va musobaqa yo‘riqnomasi
/ref — botni ulashish
/elon — kunlik e’lonlar obunasi
/olimpiada — haftalik bilim bellashuvi
/sertifikat — yuqori natija sertifikatlarini olish
/test — platformani ochish
/testlar — test yo‘nalishlarini bevosita ochish
/taqdimot — taqdimot studiyasi
/imkoniyatlar — barcha xizmatlar
/reja — shaxsiy tayyorgarlik rejasi
/natijalar — shaxsiy natijalar
/sertifikatlar — sertifikatlar ro‘yxati
/menu — asosiy menyu
/help — yordam

Kirish bepul. Shaxsiy platforma uchun telefon raqamingizni tasdiqlang; guruh testlari uchun botni administrator qiling.
`.trim(), (await getAccessStatus(env,message.chat.id)).phoneVerified?{inline_keyboard:growthButtons()}:phoneKeyboard()
      );
      return;

    case "📊 STATUS":
      await handleStatus(
        env,
        message
      );
      return;

    case "🔗 TAKLIF HAVOLASI":
    case "🔗 TAKLIF LINKI":
      await handleReferral(
        env,
        message
      );
      return;

    case "/taqdimot": {
      if(await requireAnnouncementPhone(env,message.chat.id))await sendMessage(env,message.chat.id,'<b>📽 Taqdimot studiyasi</b>\n\n12 slayd · AI yoki tahrirlanuvchi qolip · PowerPoint yuklash',{inline_keyboard:[[{text:'Taqdimot studiyasini ochish',web_app:{url:MINI_APP_URL+'?section=presentation'}}]]});
      return;
    }
    case "/testlar": {
      if(await requireAnnouncementPhone(env,message.chat.id))await sendMessage(env,message.chat.id,"📝 <b>Test yo‘nalishini tanlang</b>\n\nKerakli bo‘limni bevosita oching.",shortcutKeyboard(MINI_APP_URL));
      return;
    }
    case "/test": {
      const user =
        message.from;

      if (!user) {
        return;
      }

      const status =
        await getAccessStatus(
          env,
          user.id
        );

      if (!status.access) {
        await sendAccessPanel(
          env,
          user,
          message.chat.id,
          "🔒 <b>Testlarga kirish uchun talablar bajarilmagan.</b>"
        );

        return;
      }

      await sendMessage(
        env,
        message.chat.id,
`
🚀 <b>Test platformasi</b>

Testlarni boshlash uchun quyidagi tugmani bosing.
`.trim(),

        {
          inline_keyboard: [
            [
              {
                text:
                  "🚀 TESTLARNI OCHISH",

                web_app: { url: MINI_APP_URL },
              },
            ],
          ],
        }
      );

      return;
    }

    default:
      if (
        message.chat.type ===
        "private"
      ) {
        if (
          message.from
        ) {
          await sendAccessPanel(
            env,
            message.from,
            message.chat.id,
            "ℹ️ Quyidagi menyudan kerakli bo‘limni tanlang."
          );
        }
      }
  }
}


/* =========================================================
   CALLBACK
========================================================= */

async function handleCallback(
  env: Env,
  query: TelegramCallbackQuery
) {
  const data =
    query.data ?? "";

  const user =
    query.from;

  if(data.startsWith('pm:')){
    if(!ownPrivateChat(query.message?.chat,user)){await answerCallback(env,query.id,'Faqat shaxsiy botda ishlaydi.');return}
    const chatId=user.id
    await answerCallback(env,query.id)
    await ensureAccessTables(env)
    if(data==='pm:home'){await sendAccessPanel(env,user,chatId);return}
    if(!await requireAnnouncementPhone(env,chatId))return
    const result=data.match(/^pm:(results|plan):(7|30|all)$/)
    if(result){await sendPersonalPanel(env,user,chatId,result[2],result[1]==='plan',query.message?.message_id);return}
    const page=data.match(/^pm:certs:([1-9][0-9]{0,2})$/)
    if(page){await listSpecialCertificates(env,chatId,Math.min(100,Number(page[1])));return}
    const award=data.match(/^pm:award:([a-f0-9]{32})$/)
    if(award){await resendSpecialCertificate(env,chatId,award[1]);return}
    if(data==='pm:claim'){await claimSpecialCertificates(env,chatId);return}
    if(data==='pm:announcements'){await showAnnouncementSettings(env,chatId,'private');return}
    if(data==='pm:tests'){await sendMessage(env,chatId,'📝 <b>Test yo‘nalishini tanlang</b>\n\nKerakli bo‘limni bevosita oching.',shortcutKeyboard(MINI_APP_URL));return}
    if(data==='pm:services'){await showPrivateServices(env,chatId);return}
    if(data==='pm:olympiad'){await sendMessage(env,chatId,'🏆 <b>BILIM AI olimpiadasi</b>\n\nDushanba — maktab, seshanba — tuman, chorshanba — viloyat, payshanba — respublika finali.\n09:00–22:00. Dasturga kirib «Olimpiada» bo‘limini tanlang.',accessKeyboard());return}
    return
  }
  if(data.startsWith('cert:')){await handleCertCallback(env,query);return}

  if(data==='announce:on'||data==='announce:off'){
    if(!query.message||query.message.chat.type!=='private'||query.message.chat.id!==user.id||user.is_bot){await answerCallback(env,query.id,'Bu tugma faqat shaxsiy botda ishlaydi.');return;}
    const enabled=data==='announce:on';
    if(enabled&&!await requireAnnouncementPhone(env,query.message.chat.id)){await answerCallback(env,query.id,'Avval telefon raqamingizni tasdiqlang.');return;}
    await setAnnouncementSubscription(env,query.message.chat.id,'private',enabled);
    await answerCallback(env,query.id,enabled?'Kunlik e’lonlar yoqildi.':'Kunlik e’lonlar o‘chirildi.');
    await sendMessage(env,query.message.chat.id,enabled?'✅ Har kuni bitta yangi musobaqa e’loni yuboriladi. O‘chirish: /elon_ochir.':'🔕 Kunlik e’lonlar o‘chirildi. Qayta yoqish: /elon_yoq.');
    return;
  }

  if (
    data ===
      "check_membership" ||
    data ===
      "refresh_status" || data === "check_access"
  ) {
    await answerCallback(
      env,
      query.id,
      "🔄 Holat tekshirilmoqda..."
    );

    await ensureAccessTables(
      env
    );

    if (
      !query.message || query.message.chat.type !== "private"
    ) {
      return;
    }

    await sendAccessPanel(
      env,
      user,
      query.message.chat.id,
      "🔄 <b>Holat yangilandi</b>"
    );

    return;
  }

  await answerCallback(
    env,
    query.id
  );
}


/* =========================================================
   TELEGRAM UPDATE
========================================================= */

// Group quizzes are opt-in: a group admin can choose any number of directions.
const GROUP_DIRECTIONS = {
  'director-exam': 'Maktab direktorlari — imtihon',
  school: 'Maktab boshqaruvi',
  preschool: 'MTT direktorlar · Maktabgacha ta’lim',
  technical: 'Texnikum',
  matematika: 'Matematika',
  english: 'English Academy',
  'teacher-math': 'O‘qituvchilar · Matematika attestatsiyasi',
} as const
type GroupDirection = keyof typeof GROUP_DIRECTIONS
const GROUP_DIRECTION_IDS = Object.keys(GROUP_DIRECTIONS) as GroupDirection[]
function isGroupDirection(value: unknown): value is GroupDirection {
  return typeof value === 'string' && Object.prototype.hasOwnProperty.call(GROUP_DIRECTIONS,value)
}
function parseGroupDirections(value: string | null | undefined): GroupDirection[] {
  if (!value) return []
  let raw: unknown = value
  try { raw = JSON.parse(value) } catch {} // Existing single-direction settings remain valid.
  const selected = Array.isArray(raw) ? raw : [raw]
  return GROUP_DIRECTION_IDS.filter(id => selected.includes(id))
}
function parseGroupGrade(value:string|null|undefined):number|null {
  try{
    const raw=JSON.parse(value??'[]')
    const selected=Array.isArray(raw)?raw:[raw]
    const found=selected.find(x=>typeof x==='string'&&/^math-grade-(?:[1-9]|10|11)$/.test(x))
    const english=selected.find(x=>typeof x==='string'&&/^english-level-(?:1[2-9])$/.test(x))
    return english&&selected.includes('english')?Number(english.slice(14)):found&&selected.includes('matematika')?Number(found.slice(11)):null
  }catch{return null}
}
function groupSelectionJson(selected:GroupDirection[],grade:number|null){
  return JSON.stringify([...selected,...(selected.includes('english')&&getEnglishLevel(grade)?['english-level-'+grade]:selected.includes('matematika')&&grade&&grade<=11?['math-grade-'+grade]:[])])
}
function groupDirectionLabel(direction:GroupDirection,grade:number|null){
  return direction==='english'?'English Academy · '+(getEnglishLevel(grade)?.title??'darajani tanlang'):direction==='matematika'?grade&&grade<=11?'Matematika · '+grade+'-sinf':'Matematika (sinf tanlang)':GROUP_DIRECTIONS[direction]
}
function directionPool(direction: GroupDirection): Question[] {
  if (direction === 'english') return Object.values(GROUP_ENGLISH_BANK).flat()
  if (direction === 'director-exam') return expandBank(IMTIHON_TESTLARI,'director-exam')
  if (direction === 'school') return expandBank(getStructuredQuestions(),'school-director')
  if (direction === 'teacher-math') return attestationBank('matematika')
  const categories = direction === 'preschool' ? PRESCHOOL_CATEGORIES : direction === 'technical' ? TECHNICAL_CATEGORIES : CATEGORIES.filter(c => c.id === 'matematika')
  const base=categories.flatMap(c => c.topics.flatMap(t => getTopicQuestions(t)))
  return direction==='technical'?technicalCompetitionBank(base):expandBank(base,direction)
}
function validGroupPool(direction: GroupDirection) {
  return directionPool(direction).filter(q=>q.options.length===4 && Number.isInteger(q.answer) && q.answer>=0 && q.answer<4 && q.question.length+q.options.join('').length<3200)
}
// Student group competitions: independent grade and subject selection.
// New original practice banks are age-banded, not official textbook reproductions.
async function ensureGroupSettings(env: Env) {
  await ensureGroupQuietPolicy(env);
  await env.DB.batch([
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS group_test_settings (
      chat_id TEXT PRIMARY KEY, direction TEXT NOT NULL, enabled INTEGER NOT NULL DEFAULT 0,
      last_sent_date TEXT, updated_at INTEGER NOT NULL
    )`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS group_test_drafts (
      chat_id TEXT PRIMARY KEY, token TEXT NOT NULL, directions TEXT NOT NULL, updated_at INTEGER NOT NULL
    )`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS group_quiz_rounds (
      id TEXT PRIMARY KEY, chat_id TEXT NOT NULL, quiz_date TEXT NOT NULL,
      status TEXT NOT NULL, ends_at INTEGER NOT NULL, lease_at INTEGER NOT NULL DEFAULT 0,
      UNIQUE(chat_id,quiz_date)
    )`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS group_quiz_questions (
      round_id TEXT NOT NULL, position INTEGER NOT NULL, answer INTEGER NOT NULL,
      message_id INTEGER, PRIMARY KEY(round_id,position)
    )`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS group_quiz_votes (
      round_id TEXT NOT NULL, position INTEGER NOT NULL, user_id TEXT NOT NULL,
      display_name TEXT NOT NULL, choice INTEGER NOT NULL, answered_at INTEGER NOT NULL,
      PRIMARY KEY(round_id,position,user_id)
    )`),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS group_quiz_due ON group_quiz_rounds(status,ends_at)')
  ])
}
function isGroup(chat: TelegramChat) { return chat.type === 'group' || chat.type === 'supergroup' }
function isAdmin(status?: string) { return status === 'administrator' || status === 'creator' }
function welcomeGroupKeyboard() {
  return removeKeyboard()
}
function groupStartKeyboard(){return removeKeyboard()}
function savedGroupStartKeyboard(){return {inline_keyboard:[[{text:'▶️ Hozir boshlash',callback_data:'gstart'}],[{text:'⚙️ Sozlamalar',callback_data:'gmenu'}]]}}
// Joining or promoting the bot is silent; the administrator opens /start when needed.
async function groupAdmin(env: Env, chatId: number, userId: number) {
  const member=await telegramRequest<{status:string}>(env,'getChatMember',{chat_id:chatId,user_id:userId})
  return isAdmin(member?.status)
}
function readAttestationSelection(raw:string|null|undefined){try{const values=JSON.parse(raw??'[]');if(!Array.isArray(values))return null;const id=values.find(x=>typeof x==='string'&&x.startsWith('attestation-'));return id?attestationTrack(id.slice(12))??null:null}catch{return null}}
function groupMenuView(token:string,raw:string,screen:string,settings=false,savedDirection:string|null=null){
  const selected=parseGroupDirections(raw),grade=parseGroupGrade(raw),student=readSchoolSelection(raw),att=readAttestationSelection(raw),challenge=readChallenge(raw)
  const button=(text:string,action:string)=>({text,callback_data:'gtest:'+token+':'+action})
  const back=(action='root')=>[button('⬅️ Orqaga',action)]
  const confirm=()=>[[button('▶️ Hozir boshlash','save-start')],[button('💾 Testni saqlash','save')]]
  const make=(text:string,rows:{text:string;callback_data:string}[][])=>({text,keyboard:{inline_keyboard:rows}})
  if(screen==='school')return make('🏫 <b>Maktab</b>\nKimlar uchun test?',[
    [button('🎒 O‘quvchilar','grades')],[button('👩‍🏫 O‘qituvchilar','teacher')],[button('🎓 Direktorlar','director')],[button('🇬🇧 English Academy','academy')],[button('🧠 Mantiq · Olimpiada','challenge-menu')],back()])
  if(screen==='challenge-menu')return make('🏆 <b>Maxsus o‘quvchi testlari</b>\nMusobaqa turini tanlang:',[...challengeKinds.map(k=>[button(CHALLENGE_TYPES[k],'challenge-kind-'+k)]),back('school')])
  if(screen.startsWith('challenge-level-')){
    const kind=screen.slice('challenge-level-'.length) as ChallengeKind
    if(challengeKinds.includes(kind))return make('🎯 <b>'+CHALLENGE_TYPES[kind]+'</b>\nMurakkablikni tanlang. 30 ta mashq savoli. Aralash: har darajadan 10 tadan.',[...challengeLevels.map(l=>[button(CHALLENGE_LEVELS[l],'challenge-set-'+kind+'-'+l)]),back('challenge-menu')])
  }
  if(screen==='preschool-roles')return make('🧸 <b>Bog‘cha (MTT)</b>\nKimlar uchun test?',[[button('🎓 Direktorlar','mtt-director')],[button('👩‍🏫 Pedagoglar · Toifa','mtt-teachers')],back()])
  if(screen==='teacher-tracks'||screen==='mtt-tracks'){
    const area=screen==='teacher-tracks'?'school':'preschool'
    const tracks=ATTESTATION_TRACKS.filter(t=>t.area===area)
    return make('👩‍🏫 <b>Attestatsiyaga tayyorgarlik</b>\n'+(area==='school'?'Fanni tanlang.':'Pedagogik yo‘nalishni tanlang.')+'\n30 ta mashq savoli.',[...Array.from({length:Math.ceil(tracks.length/2)},(_,i)=>tracks.slice(i*2,i*2+2).map(t=>button(t.title,'att-'+t.code))),back(area==='school'?'school':'preschool')])
  }
  if(screen==='grades')return make('🎒 <b>O‘quvchilar</b>\nSinfni tanlang:',[
    ...Array.from({length:4},(_,r)=>Array.from({length:Math.min(3,11-r*3)},(_,i)=>{const n=r*3+i+1;return button(n+'-sinf','grade-'+n)})),back('school')])
  if(screen==='subjects'&&student){
    const subjects=schoolSubjects(student.grade)
    const rows=Array.from({length:Math.ceil(subjects.length/2)},(_,i)=>subjects.slice(i*2,i*2+2).map(s=>button((student.subjects.includes(s)?'✅ ':'')+SCHOOL_SUBJECTS[s],'subject-'+s)))
    return make('📚 <b>'+student.grade+'-sinf · Fanlar</b>\nBir yoki bir nechta fanni tanlang. Jami 30 ta savol, har biriga 60 soniya.\n\nTanlangan: '+(student.subjects.map(s=>SCHOOL_SUBJECTS[s]).join(', ')||'hali yo‘q'),[...rows,[button('Hammasi','subjects-all'),button('Tozalash','subjects-clear')],...(student.subjects.length?confirm():[]),back('grades')])
  }
  if(screen==='director'){
    return make('🎓 <b>Maktab direktorlari</b>\nKerakli yo‘nalishlarni tanlang. 30 ta savol.',[
      ...(['director-exam','school'] as GroupDirection[]).map(s=>[button((selected.includes(s)?'✅ ':'')+GROUP_DIRECTIONS[s],'director-toggle-'+s)]),...(selected.some(s=>s==='director-exam'||s==='school')?confirm():[]),back('school')])
  }
  if(screen==='academy')return make('🇬🇧 <b>English Academy</b>\nBosqichni tanlang:',[...Array.from({length:4},(_,i)=>ENGLISH_LEVELS.slice(i*2,i*2+2).map(l=>button(l.title,'eng-'+l.code))),back('school')])
  if(screen==='confirm')return make('📋 <b>Test sozlamasi</b>\n'+(challenge?challengeLabel(challenge):att?'Attestatsiya · '+att.title:student?schoolSelectionLabel(student):selected.map(s=>groupDirectionLabel(s,grade)).join('\n'))+'\n\nHar savolga 60 soniya. Natijalar alohida hisoblanadi. «Hozir boshlash» — darhol testni boshlaydi. «Testni saqlash» — keyin boshlash uchun. Avtomatik 09:00 test alohida: /avto_yoq.',[...confirm(),back(challenge?'challenge-kind-'+challenge.kind:att?att.area==='school'?'teacher':'mtt-teachers':selected.includes('preschool')?'preschool':selected.includes('english')?'academy':selected.includes('teacher-math')?'school':'root')])
  const savedStudent=readSchoolSelection(savedDirection),savedAtt=readAttestationSelection(savedDirection),savedGrade=parseGroupGrade(savedDirection),savedChallenge=readChallenge(savedDirection),savedLabel=savedChallenge?challengeLabel(savedChallenge):savedAtt?'Attestatsiya · '+savedAtt.title:savedStudent?schoolSelectionLabel(savedStudent):parseGroupDirections(savedDirection).map(s=>groupDirectionLabel(s,savedGrade)).join(', ')
  return make('📚 <b>Guruh testlari · Admin boshqaruvi</b>\nYo‘nalishni tanlang.'+(savedLabel?'\n\nSaqlangan: '+savedLabel+'\nSaqlangan testni hozir boshlash yoki yangi yo‘nalish tanlash mumkin.':''),[...(savedLabel?[[button('▶️ Saqlangan testni hozir boshlash','saved')]]:[]),[button('🏫 Maktab','school')],[button('🧸 Bog‘cha (MTT)','preschool')],[button('🏛 Texnikum','technical')],...(settings&&savedLabel?[[button('⏸ Saqlangan testni o‘chirish','stop')]]:[])])
}
async function groupMenu(env:Env,chatId:number,settings=false){
  await ensureGroupSettings(env)
  const token=crypto.randomUUID().replace(/-/g,'').slice(0,12),raw='[]'
  await env.DB.prepare(`INSERT INTO group_test_drafts(chat_id,token,directions,updated_at) VALUES(?,?,?,?)
    ON CONFLICT(chat_id) DO UPDATE SET token=excluded.token,directions=excluded.directions,updated_at=excluded.updated_at`).bind(String(chatId),token,raw,Date.now()).run()
  const saved=await env.DB.prepare('SELECT direction FROM group_test_settings WHERE chat_id=? AND enabled=1').bind(String(chatId)).first<{direction:string}>()
  const menu=groupMenuView(token,raw,'root',settings,saved?.direction??null)
  await showGroupAdminPanel(env,chatId,menu)
}
async function showGroupAdminPanel(env:Env,chatId:number,menu:{text:string;keyboard:unknown}){
  await ensureGroupQuietPolicy(env)
  const previous=await env.DB.prepare('SELECT menu_id,menu_at FROM group_quiet_policy WHERE chat_id=?').bind(String(chatId)).first<{menu_id:number|null;menu_at:number}>()
  const now=Date.now()
  // Explicitly opened menus are new messages; keep previous menu text in chat history.
  if(previous?.menu_id)await clearGroupQuestionButtons(env,String(chatId),previous.menu_id)
  const sent=await telegramRequest<{message_id:number}>(env,'sendMessage',{chat_id:chatId,text:menu.text,parse_mode:'HTML',reply_markup:menu.keyboard,disable_notification:true})
  if(sent?.message_id)await env.DB.prepare('INSERT INTO group_quiet_policy(chat_id,menu_id,menu_at) VALUES(?,?,?) ON CONFLICT(chat_id) DO UPDATE SET menu_id=excluded.menu_id,menu_at=excluded.menu_at').bind(String(chatId),sent.message_id,now).run()
}
function nextGroupMenu(raw:string,action:string):{raw:string;screen:string}|null{
  const student=readSchoolSelection(raw)
  if(['root','school','grades','academy','challenge-menu'].includes(action))return {raw:'[]',screen:action}
  if(action.startsWith('challenge-kind-')){
    const kind=action.slice('challenge-kind-'.length) as ChallengeKind
    if(challengeKinds.includes(kind))return {raw:'[]',screen:'challenge-level-'+kind}
  }
  if(action.startsWith('challenge-set-')){
    const selection=action.slice('challenge-set-'.length)
    for(const kind of challengeKinds)for(const level of challengeLevels)if(selection===kind+'-'+level)return {raw:challengeJson(kind,level),screen:'confirm'}
    return null
  }
  if(action==='director')return {raw:groupSelectionJson(['director-exam','school'],null),screen:'director'}
  if(action==='teacher')return {raw:'[]',screen:'teacher-tracks'}
  if(action==='preschool')return {raw:'[]',screen:'preschool-roles'}
  if(action==='mtt-teachers')return {raw:'[]',screen:'mtt-tracks'}
  if(action==='mtt-director')return {raw:groupSelectionJson(['preschool'],null),screen:'confirm'}
  if(action==='technical')return {raw:groupSelectionJson(['technical'],null),screen:'confirm'}
  const match=action.match(/^att-(\d+)$/)
  if(match){const t=attestationTrack(Number(match[1]));if(t)return {raw:JSON.stringify(['attestation-'+t.id]),screen:'confirm'}}
  const gradeMatch=action.match(/^grade-([1-9]|10|11)$/)
  if(gradeMatch)return {raw:schoolSelectionJson({grade:Number(gradeMatch[1]),subjects:[]}),screen:'subjects'}
  const englishMatch=action.match(/^eng-(1[2-9])$/)
  if(englishMatch)return {raw:groupSelectionJson(['english'],Number(englishMatch[1])),screen:'confirm'}
  if(action.startsWith('director-toggle-')){
    const chosen=action.slice(16)
    if(chosen!=='director-exam'&&chosen!=='school')return null
    const current=parseGroupDirections(raw).filter(s=>s==='director-exam'||s==='school')
    const next=current.includes(chosen)?current.filter(s=>s!==chosen):[...current,chosen]
    return {raw:groupSelectionJson(next,null),screen:'director'}
  }
  if(student){
    const allowed=schoolSubjects(student.grade)
    if(action==='subjects-all')return {raw:schoolSelectionJson({...student,subjects:allowed}),screen:'subjects'}
    if(action==='subjects-clear')return {raw:schoolSelectionJson({...student,subjects:[]}),screen:'subjects'}
    if(action.startsWith('subject-')){
      const subject=action.slice(8) as SchoolSubject
      if(!allowed.includes(subject))return null
      return {raw:schoolSelectionJson({...student,subjects:allowed.filter(s=>s===subject?!student.subjects.includes(s):student.subjects.includes(s))}),screen:'subjects'}
    }
  }
  return null
}

function shuffleGroup<T>(items:T[]):T[] {
  const list=[...items]
  for(let i=list.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]]}
  return list
}
function selectGroupQuestions(directions:GroupDirection[],date:string,requestedCount?:number) {
  const offset=Math.floor(Date.parse(date+'T00:00:00Z')/86400000)%Math.max(1,directions.length)
  const rotated=[...directions.slice(offset),...directions.slice(0,offset)]
  const pools=rotated.map(direction=>({direction,items:shuffleGroup(validGroupPool(direction))}))
  const total=requestedCount??Math.max(3,directions.length), picked:{direction:GroupDirection;q:Question}[]=[], used=new Set<string>(),usedText=new Set<string>()
  // Round robin: one question from every selected direction before extra questions.
  while(picked.length<total){
    let added=false
    for(const {direction,items} of pools){
      if(picked.length>=total)break
      let q=items.shift()
      while(q&&(used.has(q.id)||usedText.has(q.question.trim().replace(/\s+/g,' ').toLowerCase())))q=items.shift()
      if(!q)continue
      used.add(q.id);usedText.add(q.question.trim().replace(/\s+/g,' ').toLowerCase());picked.push({direction,q});added=true
    }
    if(!added)break
  }
  return picked
}
const GROUP_QUIZ_DURATION_MS = 60 * 1000
const GROUP_QUIZ_LEASE_MS = 3 * 60 * 1000
type GroupQuizRound = {id:string;chat_id:string;quiz_date:string;status:string;ends_at:number;lease_at:number}
async function groupRoundStatus(env:Env,kind:'timed'|'short',id:string,chatId:string){
  const table=kind==='timed'?'group_math_rounds':'group_quiz_rounds'
  return (await env.DB.prepare(`SELECT status FROM ${table} WHERE id=? AND chat_id=?`).bind(id,chatId).first<{status:string}>())?.status
}
async function clearGroupQuestionButtons(env:Env,chatId:string,messageId:number){
  await telegramRequest(env,'editMessageReplyMarkup',{chat_id:chatId,message_id:messageId,reply_markup:{inline_keyboard:[]}})
}
function groupInviteKeyboard() {
  return {inline_keyboard:[[{text:'🎓 Sertifikatni olish',url:'https://t.me/'+BOT_USERNAME+'?start=certificate'}],[{text:'🏆 Bilim AI botini ochish',url:getMiniAppStartLink()}]]}
}
async function sendStandardGroupBatch(env: Env, chatId: string, rawDirections: string, date: string, manual=false) {
  const directions=parseGroupDirections(rawDirections).filter(d=>d==='technical')
  const picked=selectGroupQuestions(directions,date,30)
  if(!picked.length)return false
  const id=crypto.randomUUID().replace(/-/g,'').slice(0,20)
  const now=Date.now()
  // The unique round is the daily claim, including the manual command.
  const inserted=await env.DB.prepare(`INSERT OR IGNORE INTO group_quiz_rounds(id,chat_id,quiz_date,status,ends_at)
    SELECT ?,chat_id,?,'sending',? FROM group_test_settings
    WHERE chat_id=? AND enabled=1 AND direction=? AND (?=1 OR last_sent_date IS NULL OR last_sent_date<?)
    AND NOT EXISTS(SELECT 1 FROM group_quiz_rounds WHERE chat_id=? AND status IN ('sending','open','closing'))
    AND NOT EXISTS(SELECT 1 FROM group_math_rounds WHERE chat_id=? AND status IN ('open','closing','paused'))`)
    .bind(id,manual?date+'-manual-'+id:date,now+GROUP_QUIZ_DURATION_MS,chatId,rawDirections,manual?1:0,date,chatId,chatId).run()
  if(!inserted.meta.changes)return false
  let delivered=0
  for(const [i,{direction,q}] of picked.entries()){
    if(await groupRoundStatus(env,'short',id,chatId)!=='sending')return false
    const options=shuffleGroup(q.options.map((value,index)=>({value,index})))
    const answer=options.findIndex(v=>v.index===q.answer)
    const position=i+1
    await env.DB.prepare('INSERT INTO group_quiz_questions(round_id,position,answer) VALUES(?,?,?)').bind(id,position,answer).run()
    const message=['📝 '+GROUP_DIRECTIONS[direction]+' · '+position+'/'+picked.length,q.question,options.map((v,j)=>String.fromCharCode(65+j)+') '+v.value).join('\n'),'👇 Javobingizni belgilang. Har savolga faqat bir marta javob beriladi.'].join('\n\n')
    const buttons=['A','B','C','D'].map((letter,j)=>({text:letter,callback_data:'gans:'+id+':'+position+':'+j}))
    const sent=await telegramRequest<{message_id:number}>(env,'sendMessage',{chat_id:chatId,text:message,reply_markup:{inline_keyboard:[buttons]}},preserveQuestion(q)||direction==='english')
    if(sent&&Number.isInteger(sent.message_id)){
      await env.DB.prepare('UPDATE group_quiz_questions SET message_id=? WHERE round_id=? AND position=?').bind(sent.message_id,id,position).run()
      if(await groupRoundStatus(env,'short',id,chatId)!=='sending'){
        await clearGroupQuestionButtons(env,chatId,sent.message_id);return false
      }
      delivered++
    }
  }
  if(await groupRoundStatus(env,'short',id,chatId)!=='sending')return false
  if(!delivered){
    await env.DB.batch([env.DB.prepare('DELETE FROM group_quiz_questions WHERE round_id=?').bind(id),env.DB.prepare("DELETE FROM group_quiz_rounds WHERE id=? AND status='sending'").bind(id)])
    return false
  }
  const opened=await env.DB.batch([
    env.DB.prepare("UPDATE group_quiz_rounds SET status='open',ends_at=? WHERE id=? AND status='sending'").bind(Date.now()+GROUP_QUIZ_DURATION_MS,id),
    env.DB.prepare('UPDATE group_test_settings SET last_sent_date=? WHERE chat_id=? AND ?=0 AND (last_sent_date IS NULL OR last_sent_date<?) AND EXISTS(SELECT 1 FROM group_quiz_rounds WHERE id=? AND status=\'open\')').bind(date,chatId,manual?1:0,date,id)
  ])
  if(!opened[0].meta.changes||await groupRoundStatus(env,'short',id,chatId)!=='open')return false
  await wakeGroupQuizClock(env,chatId)
  if(await groupRoundStatus(env,'short',id,chatId)!=='open')return false
  await telegramRequest(env,'sendMessage',{chat_id:chatId,text:'⏳ Test boshlandi! '+delivered+' ta savolga 1 daqiqa ichida javob bering. Vaqt tugashi bilan to‘g‘ri javoblar va g‘oliblarni e’lon qilaman.'})
  return true
}
async function groupAnswer(env:Env,cb:TelegramCallbackQuery) {
  if(!cb.message||!isGroup(cb.message.chat)||cb.from.is_bot){await answerCallback(env,cb.id,'Guruhdagi testga javob bering.');return}
  const match=cb.data?.match(/^gans:([a-f0-9]{20}):([1-9]|[12][0-9]|30):([0-3])$/)
  if(!match){await answerCallback(env,cb.id,'Test tugmasi yaroqsiz.');return}
  const [,id,posStr,choiceStr]=match,position=Number(posStr),choice=Number(choiceStr),chatId=String(cb.message.chat.id),now=Date.now()
  await ensureGroupSettings(env)
  const quiz=await env.DB.prepare(`SELECT r.status,r.ends_at,q.message_id FROM group_quiz_rounds r JOIN group_quiz_questions q ON q.round_id=r.id
    WHERE r.id=? AND r.chat_id=? AND q.position=?`).bind(id,chatId,position).first<{status:string;ends_at:number;message_id:number|null}>()
  if(quiz?.status==='sending'){await answerCallback(env,cb.id,'Test hozir tayyorlanmoqda. Bir ozdan so‘ng bosing.');return}
  if(!quiz||quiz.status!=='open'||quiz.ends_at<=now||quiz.message_id!==cb.message.message_id){await answerCallback(env,cb.id,'Bu test yakunlangan yoki mavjud emas.');return}
  const displayName=[cb.from.first_name,cb.from.last_name].filter(Boolean).join(' ').replace(/[\r\n\t]+/g,' ').slice(0,80)||cb.from.username||'Ishtirokchi'
  const vote=await env.DB.prepare(`INSERT OR IGNORE INTO group_quiz_votes(round_id,position,user_id,display_name,choice,answered_at)
    SELECT r.id,q.position,?,?,?,? FROM group_quiz_rounds r JOIN group_quiz_questions q ON q.round_id=r.id
    WHERE r.id=? AND r.chat_id=? AND r.status='open' AND r.ends_at>? AND q.position=? AND q.message_id=?`)
    .bind(String(cb.from.id),displayName,choice,now,id,chatId,now,position,cb.message.message_id).run()
  await answerCallback(env,cb.id,vote.meta.changes?'✅ Javobingiz qabul qilindi. Natija test oxirida.':'Siz javob bergansiz yoki vaqt tugagan.')
}
async function closeGroupQuizzes(env:Env,ready=false,onlyChatId?:string){
  if(!ready)await ensureGroupSettings(env)
  const now=Date.now()
  const due=await env.DB.prepare(`SELECT * FROM group_quiz_rounds WHERE ((status='open' AND ends_at<=?) OR (status IN ('closing','sending') AND ends_at<=? AND lease_at<?)) AND (? IS NULL OR chat_id=?) ORDER BY ends_at LIMIT 15`).bind(now,now,now-GROUP_QUIZ_LEASE_MS,onlyChatId??null,onlyChatId??null).all<GroupQuizRound>()
  for(const round of due.results??[]){
    try{
      const claim=await env.DB.prepare(`UPDATE group_quiz_rounds SET status='closing',lease_at=? WHERE id=? AND ends_at<=? AND (status='open' OR (status IN ('closing','sending') AND lease_at<?))`).bind(now,round.id,now,now-GROUP_QUIZ_LEASE_MS).run()
      if(!claim.meta.changes)continue
      const questions=(await env.DB.prepare('SELECT position,answer,message_id FROM group_quiz_questions WHERE round_id=? AND message_id IS NOT NULL ORDER BY position').bind(round.id).all<{position:number;answer:number;message_id:number}>()).results??[]
      if(!questions.length){await env.DB.prepare("UPDATE group_quiz_rounds SET status='closed' WHERE id=? AND status='closing'").bind(round.id).run();continue}
      const count=await env.DB.prepare('SELECT COUNT(DISTINCT user_id) AS n FROM group_quiz_votes WHERE round_id=?').bind(round.id).first<{n:number}>()
      const results=(await env.DB.prepare(`SELECT v.user_id,MAX(v.display_name) AS display_name,COUNT(*) AS answered,
        SUM(CASE WHEN v.choice=q.answer THEN 1 ELSE 0 END) AS correct,MAX(v.answered_at) AS finished_at
        FROM group_quiz_votes v JOIN group_quiz_questions q ON q.round_id=v.round_id AND q.position=v.position
        WHERE v.round_id=? AND q.message_id IS NOT NULL GROUP BY v.user_id
        ORDER BY correct DESC,answered DESC,finished_at ASC,v.user_id ASC LIMIT 10`).bind(round.id).all<{display_name:string;answered:number;correct:number}>()).results??[]
      const medals=['🥇','🥈','🥉']
      const lines=results.map((row,i)=>(medals[i]??(i+1)+'.')+' '+row.display_name+' — '+row.correct+'/'+questions.length+' to‘g‘ri')
      const key=questions.map(q=>q.position+'-'+String.fromCharCode(65+q.answer)).join(', ')
      const text=['🏆 TEST YAKUNLANDI','👥 Ishtirokchilar: '+(count?.n??0),'✅ To‘g‘ri javoblar: '+key,results.length?'🏅 Guruh reytingi:\n'+lines.join('\n'):'Bu safar hech kim javob bermadi.',results.length?'Natijasi teng bo‘lsa, ko‘proq savolga javob bergan va tezroq yakunlagan ishtirokchi yuqori o‘rinda.':'','🎓 Sertifikat va umumiy reyting: @topmenejerbot'].filter(Boolean).join('\n\n')
      if(await groupRoundStatus(env,'short',round.id,round.chat_id)!=='closing')continue
      const sent=await telegramRequest(env,'sendMessage',{chat_id:round.chat_id,text,disable_notification:true,reply_markup:groupInviteKeyboard()})
      if(!sent)continue // retry after lease; votes already locked
      await queueGroupCertificates(env,round.id,null,round.quiz_date)
      await env.DB.prepare("UPDATE group_quiz_rounds SET status='closed' WHERE id=? AND status='closing'").bind(round.id).run()
      for(const q of questions)await telegramRequest(env,'editMessageReplyMarkup',{chat_id:round.chat_id,message_id:q.message_id,reply_markup:{inline_keyboard:[]}})
    }catch(error){console.error('Group quiz finalization failed',error)}
  }
}
// One distinct, grade-specific mathematics contest per group/grade/day.
type GroupMathRound={id:string;chat_id:string;quiz_date:string;grade:number;status:string;next_pos:number;next_at:number;lease_at:number}
async function ensureGroupMath(env:Env){
  await env.DB.batch([
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS group_math_rounds(
      id TEXT PRIMARY KEY,chat_id TEXT NOT NULL,quiz_date TEXT NOT NULL,grade INTEGER NOT NULL,
      status TEXT NOT NULL,next_pos INTEGER NOT NULL DEFAULT 1,next_at INTEGER NOT NULL,lease_at INTEGER NOT NULL DEFAULT 0,
      UNIQUE(chat_id,quiz_date,grade))`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS group_math_items(
      round_id TEXT NOT NULL,position INTEGER NOT NULL,question TEXT NOT NULL,options TEXT NOT NULL,
      answer INTEGER NOT NULL,message_id INTEGER,deadline INTEGER,PRIMARY KEY(round_id,position))`),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS group_math_due ON group_math_rounds(status,next_at)'),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS group_native_poll_questions(round_id TEXT NOT NULL,position INTEGER NOT NULL,explanation TEXT NOT NULL DEFAULT '',PRIMARY KEY(round_id,position))`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS group_native_polls(poll_id TEXT PRIMARY KEY,round_id TEXT NOT NULL,position INTEGER NOT NULL,chat_id TEXT NOT NULL,message_id INTEGER NOT NULL,opened_at INTEGER NOT NULL,deadline INTEGER NOT NULL,status TEXT NOT NULL DEFAULT 'open',voter_count INTEGER NOT NULL DEFAULT 0)`),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS group_native_poll_item ON group_native_polls(round_id,position,message_id)'),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS group_quiz_pauses(round_id TEXT NOT NULL,position INTEGER NOT NULL,PRIMARY KEY(round_id,position))`)
  ])
}
function nextMinute(now=Date.now()){return (Math.floor(now/60000)+1)*60000}
// Grade zero marks the director test; grades 1–11 remain mathematics contests.
function timedGroupLabel(grade:number){const challenge=challengeFromCode(grade);if(challenge)return challengeLabel(challenge);const att=attestationTrack(grade);if(att)return (att.area==='school'?'O‘qituvchilar':'MTT pedagoglari')+' · '+att.title;return grade>=31&&grade<=41?(grade-30)+'-sinf · O‘quvchilar':grade===22?'O‘qituvchilar · Matematika attestatsiyasi':grade===21?'Texnikum rahbarlari · Menejerlik':grade===20?'MTT direktorlar · Menejerlik':grade===0?'Direktorlar · Menejerlik':getEnglishLevel(grade)?'English Academy · '+getEnglishLevel(grade)!.title:grade+'-sinf · Matematika'}
function directorDirections(raw:string){return parseGroupDirections(raw).filter(d=>d==='director-exam'||d==='school')}
async function queueMathRound(env:Env,chatId:string,rawDirections:string,date:string,grade:number,manual=false){
  const student=readSchoolSelection(rawDirections),att=readAttestationSelection(rawDirections),challenge=readChallenge(rawDirections)
  const pool=challenge?selectChallenge(challenge):att?createAttestationQuestions(att.id,30):student?selectSchoolQuestions(student):grade===22?selectGroupQuestions(['teacher-math'],date,30).map(x=>x.q):grade===21?selectGroupQuestions(['technical'],date,30).map(x=>x.q):grade===20?takePreschoolQuestions(30):grade===0?selectGroupQuestions(directorDirections(rawDirections),date,30).map(x=>x.q):getEnglishLevel(grade)?randomSample(GROUP_ENGLISH_BANK[grade]??[],30):sampleMathQuestions(grade)
  if(!pool||pool.length!==30)return false
  await ensureGroupMath(env)
  if(!await ensureNativePollUpdates(env)){await telegramRequest(env,'sendMessage',{chat_id:chatId,text:'Quiz Poll tizimi sozlanmoqda. Bir ozdan so‘ng /guruh_sinov orqali qayta urinib ko‘ring.'});return false}
  const id=crypto.randomUUID().replace(/-/g,'').slice(0,20),now=Date.now()
  const items=shuffleGroup(pool).map(q=>{
    const options=shuffleGroup(q.options.map((value,index)=>({value,index})))
    return {question:q.question,options:options.map(x=>x.value),answer:options.findIndex(x=>x.index===q.answer),explanation:q.explanation??''}
  })
  // Two statements in one D1 transaction: avoid one database query per question.
  await env.DB.batch([
    env.DB.prepare(`INSERT OR IGNORE INTO group_math_rounds(id,chat_id,quiz_date,grade,status,next_at)
      SELECT ?,g.chat_id,?,?,'open',? FROM group_test_settings g WHERE g.chat_id=? AND g.enabled=1 AND g.direction=?
      AND NOT EXISTS(SELECT 1 FROM group_math_rounds r WHERE r.chat_id=g.chat_id AND r.status IN ('open','closing','paused'))
      AND NOT EXISTS(SELECT 1 FROM group_quiz_rounds r WHERE r.chat_id=g.chat_id AND r.status IN ('sending','open','closing'))`)
      .bind(id,manual?date+'-manual-'+id:date,grade,manual?now:nextMinute(now),chatId,rawDirections),
    env.DB.prepare(`INSERT INTO group_math_items(round_id,position,question,options,answer)
      SELECT r.id,CAST(j.key AS INTEGER)+1,json_extract(j.value,'$.question'),json_extract(j.value,'$.options'),json_extract(j.value,'$.answer')
      FROM group_math_rounds r CROSS JOIN json_each(?) j WHERE r.id=?`).bind(JSON.stringify(items),id),
    env.DB.prepare(`INSERT INTO group_native_poll_questions(round_id,position,explanation) SELECT r.id,CAST(j.key AS INTEGER)+1,COALESCE(json_extract(j.value,'$.explanation'),'') FROM group_math_rounds r CROSS JOIN json_each(?) j WHERE r.id=?`).bind(JSON.stringify(items),id)
  ])
  const created=await env.DB.prepare('SELECT id FROM group_math_rounds WHERE id=? AND status=\'open\'').bind(id).first<{id:string}>()
  if(!created)return false
  await telegramRequest(env,'sendMessage',{chat_id:chatId,text:'🏆 '+(student?schoolSelectionLabel(student):timedGroupLabel(grade))+' musobaqasi!\n\n'+(challenge?'30 ta tanlangan darajadagi mustaqil mashq savoli.':att?'30 ta attestatsiya mashqi: 21 mutaxassislik, 3 kasb standarti, 6 pedagogik mahorat.':student?'30 ta tanlangan fan savoli.':grade===22?'30 ta matematika attestatsiya savoli.':grade===21?pool.length+' ta texnikum boshqaruv savoli.':grade===20?'8 yo‘nalishdan 30 ta aralash MTT boshqaruv savoli.':grade===0?'30 ta aralash savol.':getEnglishLevel(grade)?'30 ta ingliz tili savoli: grammar, vocabulary va reading.':'30 savol: 24 matematika + 6 mantiqiy.')+' Har savolga 60 soniya. Variantni Quiz Poll ichida bosing; javoblar va natija ko‘rinadi. Hech kim javob bermasa keyingi savol kutadi. Natijalar yakunda e’lon qilinadi.\n\nOmad!'})
  await wakeGroupQuizClock(env,chatId)
  if(manual)await tickMathRounds(env,chatId)
  return true
}
type GroupContestFamily='math'|'english'|'director'|'preschool'|'short'|'teacher'
function groupContestFamilies(selected:GroupDirection[]):GroupContestFamily[]{
  const families:GroupContestFamily[]=[]
  if(selected.includes('matematika'))families.push('math')
  if(selected.includes('english'))families.push('english')
  if(selected.some(d=>d==='director-exam'||d==='school'))families.push('director')
  if(selected.includes('preschool'))families.push('preschool')
  if(selected.includes('technical'))families.push('short')
  if(selected.includes('teacher-math'))families.push('teacher')
  return families
}
type ActiveGroupContest={id:string;status:string;grade:number;next_pos:number;kind:string}
async function activeGroupContest(env:Env,chatId:string){
  return env.DB.prepare(`SELECT * FROM (SELECT id,status,grade,next_pos,'timed' AS kind FROM group_math_rounds WHERE chat_id=? AND status IN ('open','closing','paused')
    UNION ALL SELECT id,status,-1 AS grade,0 AS next_pos,'short' AS kind FROM group_quiz_rounds WHERE chat_id=? AND status IN ('sending','open','closing'))
    ORDER BY CASE status WHEN 'paused' THEN 0 ELSE 1 END LIMIT 1`).bind(chatId,chatId).first<ActiveGroupContest>()
}
async function cancelActiveGroupContest(env:Env,chatId:number,expectedId?:string){
  await ensureGroupSettings(env);await ensureGroupMath(env)
  const key=String(chatId),active=await activeGroupContest(env,key)
  if(!active||expectedId&&active.id!==expectedId)return false
  const timed=active.kind==='timed',table=timed?'group_math_rounds':'group_quiz_rounds'
  const stopped=await env.DB.prepare(`UPDATE ${table} SET status='cancelled',lease_at=0 WHERE id=? AND chat_id=? AND status IN ('open','paused','sending','closing')`).bind(active.id,key).run()
  if(!stopped.meta.changes)return false
  // Votes stay stored. A cancelled round cannot accept more votes or be resumed.
  const items=timed?'group_math_items':'group_quiz_questions'
  const messages=(await env.DB.prepare(`SELECT message_id FROM ${items} WHERE round_id=? AND message_id IS NOT NULL ORDER BY position DESC LIMIT ?`).bind(active.id,timed?2:30).all<{message_id:number}>()).results??[]
  for(const message of messages){if(timed)await closeNativePollMessage(env,key,message.message_id,'cancelled');await clearGroupQuestionButtons(env,key,message.message_id)}
  await wakeGroupQuizClock(env,key)
  await sendMessage(env,chatId,'⏹ Joriy test administrator tomonidan to‘xtatildi. G‘oliblar e’lon qilinmaydi.\n\nYangi fan yoki sinf uchun /start bosing. Kunlik test sozlamalari saqlandi.',welcomeGroupKeyboard())
  return true
}
async function sendGroupBatch(env:Env,chatId:string,rawDirections:string,date:string,manual=false){
  if(!manual&&!await groupDailyEnabled(env,chatId))return false
  await ensureGroupMath(env)
  if(await activeGroupContest(env,chatId))return false
  const student=readSchoolSelection(rawDirections),att=readAttestationSelection(rawDirections),challenge=readChallenge(rawDirections)
  if(challenge)return queueMathRound(env,chatId,rawDirections,date,challengeCode(challenge),manual)
  if(att)return queueMathRound(env,chatId,rawDirections,date,att.code,manual)
  if(student)return student.subjects.length?queueMathRound(env,chatId,rawDirections,date,30+student.grade,manual):false
  const selected=parseGroupDirections(rawDirections),grade=parseGroupGrade(rawDirections),families=groupContestFamilies(selected)
  if(!families.length||manual&&families.length!==1)return false
  // For legacy saved settings, rotate the daily choice instead of opening overlapping tests.
  const family=families[Math.floor(Date.parse(date+'T00:00:00Z')/86400000)%families.length]
  if(family==='english'){
    if(grade&&getEnglishLevel(grade))return queueMathRound(env,chatId,rawDirections,date,grade,manual)
    return false
  }
  if(family==='math'){
    if(grade&&grade<=11)return queueMathRound(env,chatId,rawDirections,date,grade,manual)
    const claim=await env.DB.prepare("UPDATE group_test_settings SET last_sent_date=? WHERE chat_id=? AND (last_sent_date IS NULL OR last_sent_date<?)").bind(date,chatId,date).run()
    if(claim.meta.changes||manual)await telegramRequest(env,'sendMessage',{chat_id:chatId,text:'Matematika musobaqasi uchun sinfni belgilang: /start → Matematika → 1–11-sinf → Saqlash.'})
    return false
  }
  if(family==='teacher')return queueMathRound(env,chatId,rawDirections,date,22,manual)
  if(family==='preschool')return queueMathRound(env,chatId,rawDirections,date,20,manual)
  return family==='director'?queueMathRound(env,chatId,rawDirections,date,0,manual):queueMathRound(env,chatId,rawDirections,date,21,manual)
}
async function groupMathAnswer(env:Env,cb:TelegramCallbackQuery){
  if(!cb.message||!isGroup(cb.message.chat)||cb.from.is_bot){await answerCallback(env,cb.id,'Guruhdagi testga javob bering.');return}
  const match=cb.data?.match(/^mga:([a-f0-9]{20}):([1-9]|[12][0-9]|30):([0-3])$/)
  if(!match){await answerCallback(env,cb.id,'Tugma yaroqsiz.');return}
  await ensureGroupMath(env)
  const [,id,pos,choice]=match,now=Date.now(),position=Number(pos),chat=String(cb.message.chat.id)
  const name=[cb.from.first_name,cb.from.last_name].filter(Boolean).join(' ').replace(/[\r\n\t]+/g,' ').slice(0,80)||cb.from.username||'Ishtirokchi'
  const vote=await env.DB.prepare(`INSERT OR IGNORE INTO group_quiz_votes(round_id,position,user_id,display_name,choice,answered_at)
    SELECT r.id,q.position,?,?,?,? FROM group_math_rounds r JOIN group_math_items q ON q.round_id=r.id
    WHERE r.id=? AND r.chat_id=? AND r.status='open' AND q.position=? AND r.next_pos=q.position+1 AND q.message_id=? AND q.deadline>?
   `)
    .bind(String(cb.from.id),name,Number(choice),now,id,chat,position,cb.message.message_id,now).run()
  await answerCallback(env,cb.id,vote.meta.changes?'✅ Javob qabul qilindi!':'Vaqt tugagan yoki siz javob bergansiz.')
}

/* BILIM AI: private certificate registration linked to education ranking. */
type CertificateIdentity={name:string;detail:string}
type CertificateMember=Member & CertificateIdentity
type CertificateDraft={token?:string;step:'name'|'role'|'region'|'district'|'school'|'detail'|'confirm';name?:string;role?:RankRole;region?:string;district?:string;school?:string;detail?:string;existing?:boolean}
const certificateRoles:Record<RankRole,string>={student:'O‘quvchi',teacher:'O‘qituvchi',director:'Maktab direktori','mtt-teacher':'MTT pedagogi','mtt-director':'MTT direktori',technical:'Texnikum'}
const certificateRoleKeys=Object.keys(certificateRoles) as RankRole[]
const certEscape=(value:string)=>value.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
const certNorm=(value:string)=>value.normalize('NFKC').toLocaleLowerCase('uz').replace(/[‘’ʻʼ`']/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim()
function certPick(value:string,items:string[]):string|undefined{
 if(/^\d+$/.test(value))return items[Number(value)-1]
 const n=certNorm(value)
 const exact=items.filter(v=>certNorm(v)===n)
 if(exact.length===1)return exact[0]
 const prefix=items.filter(v=>certNorm(v).startsWith(n+' '))
 return prefix.length===1?prefix[0]:undefined
}
function certSchool(value:string,items:string[]):string|undefined{
 const n=certNorm(value),exact=items.find(v=>certNorm(v)===n);if(exact)return exact
 const number=value.match(/^\s*(\d{1,5})(?:\s*[- ]?\s*(?:sonli|son|maktab|mtt|dmtt))*\s*$/i)?.[1]
 if(number){const matches=items.filter(v=>Number(v.match(/^\d+/)?.[0])===Number(number));return matches.find(v=>/sonli umumta/i.test(v))??matches[0]}
 return undefined
}
async function ensureCertificateProfiles(env:Env){
 await ensureSchoolRanking(env.DB)
 await env.DB.batch([
  env.DB.prepare('CREATE TABLE IF NOT EXISTS special_certificate_profiles(user_id TEXT PRIMARY KEY,name TEXT NOT NULL,detail TEXT NOT NULL,registered_at INTEGER NOT NULL)'),
  env.DB.prepare('CREATE TABLE IF NOT EXISTS special_certificate_drafts(user_id TEXT PRIMARY KEY,draft TEXT NOT NULL,updated_at INTEGER NOT NULL)'),
  env.DB.prepare('CREATE TABLE IF NOT EXISTS special_certificate_personalized(id TEXT PRIMARY KEY,issued_at INTEGER NOT NULL)'),
  env.DB.prepare('CREATE TABLE IF NOT EXISTS special_certificate_issued_details(id TEXT PRIMARY KEY,name TEXT NOT NULL,detail TEXT NOT NULL,role TEXT NOT NULL,region TEXT NOT NULL,district TEXT NOT NULL,school TEXT NOT NULL)'),
  env.DB.prepare('CREATE TABLE IF NOT EXISTS special_certificate_redelivery(id TEXT PRIMARY KEY,last_at INTEGER NOT NULL)')
 ])
}
async function certMember(env:Env,id:string){return getEducationMember(env.DB,await pisaOwner(id,env.TELEGRAM_BOT_TOKEN))}
async function certIdentity(env:Env,id:string):Promise<CertificateMember|null>{
 const member=await certMember(env,id),p=await env.DB.prepare('SELECT name,detail FROM special_certificate_profiles WHERE user_id=?').bind(id).first<CertificateIdentity>()
 if(member?.active&&p)return {...member,...p}
 return null
}
async function getCertDraft(env:Env,id:string):Promise<CertificateDraft|null>{
 const row=await env.DB.prepare('SELECT draft FROM special_certificate_drafts WHERE user_id=? AND updated_at>?').bind(id,Date.now()-86400000).first<{draft:string}>()
 return row?JSON.parse(row.draft) as CertificateDraft:null
}
const CERT_PAGE_SIZE=12
const certCatalogItems=(d:CertificateDraft):string[]=>{
 if(d.step==='role')return certificateRoleKeys.map(x=>certificateRoles[x])
 if(d.step==='region')return Object.keys(schoolsCatalog)
 if(d.step==='district')return Object.keys(schoolsCatalog[d.region!]??{})
 if(d.step!=='school')return []
 const items=schoolsCatalog[d.region!]?.[d.district!]??[]
 if(d.role?.startsWith('mtt-'))return items.filter(x=>/\b(?:mtt|dmtt|dmtm|mtm)\b|maktabgacha|bog[‘’ʻʼ'`]?cha/i.test(x))
 if(d.role==='technical')return items.filter(x=>/texnikum|tehnikum|kasb.hunar|kollej/i.test(x))
 return items
}
const certManualSchoolPrompt=(d:CertificateDraft)=>d.role?.startsWith('mtt-')?'MTT raqamini (masalan 12) yoki MTTning to‘liq nomini yozing.':d.role==='technical'?'Texnikumning to‘liq nomini yozing.':'Maktab raqamini (masalan 54) yoki ro‘yxatdagi to‘liq nomini yozing.'
async function showCertDraft(env:Env,id:string,d:CertificateDraft,page=0){
 const token=crypto.randomUUID().replace(/-/g,'').slice(0,16)
 d.token=token
 await env.DB.prepare('INSERT INTO special_certificate_drafts(user_id,draft,updated_at) VALUES(?,?,?) ON CONFLICT(user_id) DO UPDATE SET draft=excluded.draft,updated_at=excluded.updated_at').bind(id,JSON.stringify(d),Date.now()).run()
 const button=(text:string,action:string)=>({text,callback_data:'cert:'+token+':'+action})
 const items=certCatalogItems(d)
 const pages=Math.max(1,Math.ceil(items.length/CERT_PAGE_SIZE))
 page=Math.max(0,Math.min(page,pages-1))
 let prompt:string
 let keyboard:{text:string;callback_data:string}[][]=[]
 if(d.step==='name')prompt='🎓 Sertifikat uchun ism-familiyangizni to‘liq yozing. Muassasa ma’lumoti profilga saqlanadi; reytingda faqat muassasa bo‘yicha jamlangan faollik ko‘rinadi.'
 else if(d.step==='role')prompt='Kim sifatida qatnashasiz? Tugmani bosing:'
 else if(d.step==='region')prompt='📍 Viloyatingizni tanlang:'
 else if(d.step==='district')prompt='📍 '+certEscape(d.region??'')+' — tuman yoki shaharni tanlang:'
 else if(d.step==='school')prompt='🏫 Muassasangizni tanlang. '+certManualSchoolPrompt(d)
 else if(d.step==='detail')prompt=d.role==='student'?'Nechanchi sinfdasiz? Masalan: 7-A yoki 7': 'Lavozimingiz / kasbiy yo‘nalishingizni yozing. Masalan: matematika o‘qituvchisi, tarbiyachi, direktor.'
 else {
  prompt='Ma’lumotlarni tekshiring:\n'+[d.name,certificateRoles[d.role!],d.region,d.district,d.school,d.detail].map(x=>certEscape(String(x??''))).join('\n')+'\n\nSertifikatga shu ma’lumotlar yoziladi. Muassasa reytingiga qo‘shilishga rozimisiz?'
  keyboard.push([button('✅ Tasdiqlayman','confirm')])
 }
 if(['role','region','district','school'].includes(d.step)){
  const offset=page*CERT_PAGE_SIZE
  for(const [i,name] of items.slice(offset,offset+CERT_PAGE_SIZE).entries())keyboard.push([button(name,'pick:'+String(offset+i))])
  if(pages>1){
   prompt+='\n\nSahifa '+(page+1)+' / '+pages
   const nav=[]
   if(page>0)nav.push(button('⬅️ Oldingi','page:'+(page-1)))
   if(page<pages-1)nav.push(button('Keyingi ➡️','page:'+(page+1)))
   if(nav.length)keyboard.push(nav)
  }
  if(d.step==='school')keyboard.push([button('✍️ Muassasani yozish','manual')])
 }
 if(keyboard.length)keyboard.push([button('❌ Bekor qilish','cancel')])
 await sendMessage(env,Number(id),prompt+'\n\nBekor qilish: /cancel',keyboard.length?{inline_keyboard:keyboard}:removeKeyboard())
}
async function handleCertCallback(env:Env,query:TelegramCallbackQuery){
 const msg=query.message
 if(!msg||msg.chat.type!=='private'||msg.chat.id!==query.from.id||query.from.is_bot){await answerCallback(env,query.id,'Bu tugma faqat shaxsiy botda ishlaydi.');return}
 const match=query.data?.match(/^cert:([a-f0-9]{16}):(confirm|cancel|manual|pick:\d+|page:\d+)$/)
 if(!match){await answerCallback(env,query.id,'Tugma yaroqsiz.');return}
 await ensureCertificateProfiles(env)
 const id=String(query.from.id),d=await getCertDraft(env,id)
 if(!d||d.token!==match[1]){await answerCallback(env,query.id,'Bu eski tugma. Oxirgi xabardagi tugmani bosing yoki /sertifikat.');return}
 const action=match[2],items=certCatalogItems(d)
 if(action.startsWith('page:')){
  const page=Number(action.slice(5))
  if(!Number.isInteger(page)||page<0||page>=Math.ceil(items.length/CERT_PAGE_SIZE)){await answerCallback(env,query.id,'Sahifa mavjud emas.');return}
  await answerCallback(env,query.id)
  await showCertDraft(env,id,d,page);return
 }
 if(action==='manual'&&d.step==='school'){
  await answerCallback(env,query.id)
  await sendMessage(env,msg.chat.id,certManualSchoolPrompt(d),removeKeyboard());return
 }
 let value:string|undefined
 if(action==='cancel')value='/cancel'
 else if(action==='confirm'&&d.step==='confirm')value='TASDIQLAYMAN'
 else if(action.startsWith('pick:')){
  const index=Number(action.slice(5))
  if(items[index]!==undefined)value=d.step==='role'?String(index+1):items[index]
 }
 if(!value){await answerCallback(env,query.id,'Bu tanlov mavjud emas.');return}
 await answerCallback(env,query.id)
 await handleCertDraft(env,{...msg,from:query.from,text:value},value)
}
async function beginCertProfile(env:Env,id:string){
 const draft=await getCertDraft(env,id)
 if(draft){await showCertDraft(env,id,draft);return}
 const member=await certMember(env,id)
 const d:CertificateDraft=member?.active?{step:'name',existing:true,role:member.role,region:member.region,district:member.district,school:member.school}:{step:'name'}
 await showCertDraft(env,id,d)
}
async function creditCertificateHistory(env:Env,id:string){
 const owner=await pisaOwner(id,env.TELEGRAM_BOT_TOKEN)
 const dates=(await env.DB.prepare("SELECT DISTINCT g.quiz_date AS day FROM group_quiz_votes v JOIN group_math_rounds g ON g.id=v.round_id WHERE v.user_id=? AND g.status='closed' UNION SELECT DISTINCT g.quiz_date AS day FROM group_quiz_votes v JOIN group_quiz_rounds g ON g.id=v.round_id WHERE v.user_id=? AND g.status='closed'").bind(id,id).all<{day:string}>()).results??[]
 const cutoff=rankingDay(Date.now()-6*86400000)
 for(const {day} of dates)if(day.slice(0,10)>=cutoff){const time=Date.parse(day.slice(0,10)+'T00:00:00+05:00');if(Number.isFinite(time)&&time<=Date.now())await recordEducationActivity(env.DB,owner,time)}
 const member=await certMember(env,id)
 if(member?.active){const prefix=member.role==='student'?'student:':member.role==='teacher'?'teacher:':member.role==='mtt-teacher'?'mtt-teacher:':null;if(prefix){const attempts=(await env.DB.prepare("SELECT created_at FROM attempts WHERE telegram_id=? AND id LIKE 'ranked:%' AND (category_id LIKE ? OR (?=1 AND category_id LIKE 'president:%')) AND created_at>=? AND correct>=10 AND total IN (10,30,40,50) ORDER BY created_at DESC LIMIT 100").bind(id,prefix+'%',member.role==='student'?1:0,Date.now()-7*86400000).all<{created_at:number}>()).results??[];for(const row of attempts)if(rankingDay(row.created_at)>=cutoff&&row.created_at<=Date.now())await recordEducationActivity(env.DB,owner,row.created_at,{role:member.role})}}
}
async function handleCertDraft(env:Env,message:TelegramMessage,text:string):Promise<boolean>{
 if(!message.from||message.from.is_bot||message.chat.type!=='private'||message.chat.id!==message.from.id)return false
 const id=String(message.from.id)
 await ensureCertificateProfiles(env)
 const d=await getCertDraft(env,id)
 if(!d)return false
 if(text==='/cancel'){await env.DB.prepare('DELETE FROM special_certificate_drafts WHERE user_id=?').bind(id).run();await sendMessage(env,message.chat.id,'Sertifikat ma’lumotlari bekor qilindi. Qayta boshlash: /sertifikat');return true}
 if(text.startsWith('/'))return false
 const invalid=async()=>{await sendMessage(env,message.chat.id,'Qiymatni tekshirib, qayta yuboring.');return true}
 if(d.step==='name'){
  if(!/^[\p{L}\p{M} ’‘ʻʼ'-]{4,110}$/u.test(text)||text.trim().split(/\s+/).length<2)return invalid()
  d.name=text.replace(/\s+/g,' ');d.step=d.existing?'detail':'role'
 }else if(d.step==='role'){
  const role=certificateRoleKeys[Number(text)-1]??certificateRoleKeys.find(key=>certNorm(certificateRoles[key])===certNorm(text));if(!role)return invalid();d.role=role;d.step='region'
 }else if(d.step==='region'){
  const region=certPick(text,Object.keys(schoolsCatalog));if(!region)return invalid();d.region=region;d.step='district'
 }else if(d.step==='district'){
  const district=certPick(text,Object.keys(schoolsCatalog[d.region!]??{}));if(!district)return invalid();d.district=district;d.step='school'
 }else if(d.step==='school'){
  if(d.role?.startsWith('mtt-')||d.role==='technical'){
   if(text.length>90||!text.match(/^[\p{L}\p{N}][\p{L}\p{M}\p{N} .,'‘’ʻʼ-]*$/u))return invalid()
   d.school=text
  }else{const school=certSchool(text,schoolsCatalog[d.region!]?.[d.district!]??[]);if(!school)return invalid();d.school=school}
  d.step='detail'
 }else if(d.step==='detail'){
  if(d.role==='student'){
   const m=text.match(/^(1[01]|[1-9])(?:\s*[- ]?\s*([A-Za-z]))?(?:\s*-?sinf)?$/i);if(!m)return invalid();d.detail=m[1]+(m[2]?'-'+m[2].toUpperCase():'')+'-sinf'
  }else{if(!/^[\p{L}\p{N}][\p{L}\p{M}\p{N} .,'‘’ʻʼ-]{2,89}$/u.test(text))return invalid();d.detail=text}
  d.step='confirm'
 }else{
  if(certNorm(text)!=='tasdiqlayman')return invalid()
  const owner=await pisaOwner(id,env.TELEGRAM_BOT_TOKEN)
  if(d.existing){
   const m=await certMember(env,id)
   if(!m?.active||m.school!==d.school||m.region!==d.region||m.district!==d.district||m.role!==d.role){await env.DB.prepare('DELETE FROM special_certificate_drafts WHERE user_id=?').bind(id).run();await beginCertProfile(env,id);return true}
  }else{
   const joined=await schoolRankingApi(new Request('https://internal/school-ranking',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'join',consent:true,role:d.role,region:d.region,district:d.district,school:d.school})}),env.DB,owner,{catalog:schoolsCatalog,makePaper:()=>[]})
   if(!joined.ok){const error=await joined.json() as {error?:string};await sendMessage(env,message.chat.id,certEscape(error.error??'Profil saqlanmadi.')+' /cancel bilan qayta boshlang.');return true}
  }
  await env.DB.batch([
   env.DB.prepare("UPDATE special_certificates SET next_at=0 WHERE user_id=? AND state='profile_required'").bind(id),
   env.DB.prepare('INSERT INTO special_certificate_profiles(user_id,name,detail,registered_at) VALUES(?,?,?,?) ON CONFLICT(user_id) DO UPDATE SET name=excluded.name,detail=excluded.detail').bind(id,d.name!,d.detail!,Date.now()),
   env.DB.prepare('DELETE FROM special_certificate_drafts WHERE user_id=?').bind(id)
  ])
  try{await creditCertificateHistory(env,id)}catch(error){console.error('Certificate history activity failed',error)}
  await sendMessage(env,message.chat.id,'✅ Profil saqlandi. Muassasa reytingiga qo‘shildingiz. Sertifikat tayyorlanmoqda.')
  await claimSpecialCertificates(env,message.chat.id);return true
 }
 await showCertDraft(env,id,d);return true
}

/* BILIM AI: verified subject-test achievement certificates. */
type SpecialCertificate={id:string;source:string;user_id:string;name:string;subject:string;correct:number;total:number;issued_date:string;state:string;next_at:number}
function specialCertificatePdf(c:SpecialCertificate & CertificateMember):Uint8Array{
 return renderAwardPdf({kind:'achievement',subject:c.subject,name:c.name,school:c.school,region:c.region,district:c.district,detail:c.detail,role:c.role,correct:c.correct,total:c.total,id:c.id,date:c.issued_date,qr:specialAwardQr('https://t.me/topmenejerbot?start=verify_'+c.id)})
}

async function ensureSpecialCertificates(env:Env){
 await env.DB.prepare(`CREATE TABLE IF NOT EXISTS special_certificates(
 id TEXT PRIMARY KEY,source TEXT NOT NULL,user_id TEXT NOT NULL,name TEXT NOT NULL,subject TEXT NOT NULL,
 correct INTEGER NOT NULL,total INTEGER NOT NULL,issued_date TEXT NOT NULL,state TEXT NOT NULL DEFAULT 'pending',
 next_at INTEGER NOT NULL DEFAULT 0,UNIQUE(source,user_id,subject))`).run()
 await env.DB.prepare('CREATE INDEX IF NOT EXISTS special_certificates_delivery ON special_certificates(state,next_at)').run()
}
// App awards are based only on authenticated, server-graded ranked attempts.
const specialSourceValid=`((c.source LIKE 'timed:%' AND EXISTS(SELECT 1 FROM group_math_rounds r WHERE r.id=substr(c.source,7) AND r.status='closed')) OR
 (c.source LIKE 'short:%' AND EXISTS(SELECT 1 FROM group_quiz_rounds r WHERE r.id=substr(c.source,7) AND r.status='closed')) OR
 (c.source LIKE 'app:ranked:%' AND EXISTS(SELECT 1 FROM attempts a WHERE a.id=substr(c.source,5) AND a.telegram_id=c.user_id AND a.correct=c.correct AND a.total=c.total AND a.correct*100>a.total*70 AND ((a.category_id LIKE 'president:exam:%' AND a.total IN (30,40)) OR (a.category_id LIKE 'president:topic:%' AND a.total=10) OR (a.category_id NOT LIKE 'president:%' AND a.total IN (30,50))))))`
type AwardAttempt={id:string;category_id:string;topic_id:string|null;correct:number;total:number;created_at:number}
function appAwardLabel(a:AwardAttempt){
 if(a.category_id.startsWith('president:'))return presidentAwardLabel(a.category_id,a.total)
 const parts=a.category_id.split(':')
 if(parts[0]==='student'){
  const grade=Number(parts[1]),subjects=(parts[2]??'').split(',') as SchoolSubject[]
  if(!Number.isInteger(grade)||grade<1||grade>11||!subjects.length||!subjects.every(s=>schoolSubjects(grade).includes(s)))return null
  const title=subjects.length===1?SCHOOL_SUBJECTS[subjects[0]]:'Aralash fanlar ('+subjects.map(s=>SCHOOL_SUBJECTS[s]).join(', ')+')'
  const topic=a.topic_id&&subjects.length===1?getPracticeTopics(grade,subjects[0]).find(t=>t.id===a.topic_id)?.title:null
  return grade+'-sinf · '+title+(topic?' · '+topic:'')
 }
 if(parts[0]==='teacher'||parts[0]==='mtt-teacher'){const t=attestationTrack(parts[1]);if(t&&((parts[0]==='teacher'&&t.area==='school')||(parts[0]==='mtt-teacher'&&t.area==='preschool'))){const part=a.topic_id?.startsWith('attestation-part:')?a.topic_id.slice(17):null;return 'Attestatsiya · '+t.title+(isAttestationPart(part)?' · '+ATTESTATION_PART_LABELS[part]:'')}}
 return null
}
async function queueAppAward(env:Env,id:string,a:AwardAttempt){
 if(!a.id.startsWith('ranked:'+id+':')||(a.category_id.startsWith('president:')?!presidentAwardLabel(a.category_id,a.total):![30,50].includes(a.total))||a.correct*100<=a.total*70||a.correct>a.total)return false
 const label=appAwardLabel(a);if(!label)return false
 const result=await env.DB.prepare("INSERT OR IGNORE INTO special_certificates(id,source,user_id,name,subject,correct,total,issued_date) SELECT lower(hex(randomblob(16))),?,?,?,?,?,?,? WHERE NOT EXISTS(SELECT 1 FROM special_certificates WHERE source=? AND user_id=?)").bind('app:'+a.id,id,'Ishtirokchi',label,a.correct,a.total,rankingDay(a.created_at),'app:'+a.id,id).run()
 return !!result.meta.changes
}
async function backfillAppAwards(env:Env,id:string){
 const rows=(await env.DB.prepare(`SELECT a.id,a.category_id,a.topic_id,a.correct,a.total,a.created_at FROM attempts a
 WHERE a.telegram_id=? AND a.id LIKE 'ranked:%' AND ((a.category_id LIKE 'president:exam:%' AND a.total IN (30,40)) OR (a.category_id LIKE 'president:topic:%' AND a.total=10) OR (a.category_id NOT LIKE 'president:%' AND a.total IN (30,50))) AND a.correct*100>a.total*70 AND a.correct<=a.total
 AND NOT EXISTS(SELECT 1 FROM special_certificates c WHERE c.user_id=a.telegram_id AND c.source='app:'||a.id) ORDER BY a.created_at DESC LIMIT 10`).bind(id).all<AwardAttempt>()).results??[]
 for(const row of rows)await queueAppAward(env,id,row)
}
async function issuedIdentity(env:Env,row:SpecialCertificate,profile:CertificateMember){
 await env.DB.prepare('INSERT OR IGNORE INTO special_certificate_issued_details(id,name,detail,role,region,district,school) VALUES(?,?,?,?,?,?,?)').bind(row.id,profile.name,profile.detail,profile.role,profile.region,profile.district,profile.school).run()
 return await env.DB.prepare('SELECT name,detail,role,region,district,school FROM special_certificate_issued_details WHERE id=?').bind(row.id).first<CertificateMember>()
}
async function sendAwardFile(env:Env,row:SpecialCertificate,profile:CertificateMember){
 const bytes=specialCertificatePdf({...row,...profile}),data=new FormData()
 data.append('chat_id',row.user_id)
 data.append('document',new Blob([bytes.slice().buffer as ArrayBuffer],{type:'application/pdf'}),'Bilim-AI-sertifikat-'+row.id.slice(0,10)+'.pdf')
 data.append('caption','🎓 '+row.subject+' — '+row.correct+'/'+row.total+' ('+(Math.floor(row.correct/row.total*1000)/10).toFixed(1)+'%). Maxsus sertifikat. @topmenejerbot')
 const res=await fetch('https://api.telegram.org/bot'+env.TELEGRAM_BOT_TOKEN+'/sendDocument',{method:'POST',body:data,signal:AbortSignal.timeout(15000)})
 const result=await res.json() as {ok?:boolean;error_code?:number;parameters?:{retry_after?:number}}
 return {res,result}
}
async function verifySpecialCertificate(env:Env,chatId:number,code:string){
 await ensureGroupSettings(env);await ensureGroupMath(env);await ensureSpecialCertificates(env);await ensureCertificateProfiles(env)
 const row=await env.DB.prepare(`SELECT c.* FROM special_certificates c WHERE c.id=? AND EXISTS(SELECT 1 FROM special_certificate_personalized p WHERE p.id=c.id) AND ${specialSourceValid}`).bind(code).first<SpecialCertificate>()
 if(!row){await sendMessage(env,chatId,'Sertifikat topilmadi yoki hali berilmagan. Kodni tekshiring.');return}
 const owner=String(chatId)===row.user_id
 const info=owner?await env.DB.prepare('SELECT name,detail,role,region,district,school FROM special_certificate_issued_details WHERE id=?').bind(code).first<CertificateMember>():null
 await sendMessage(env,chatId,'✅ <b>Bilim AI sertifikati tasdiqlandi</b>\n'+certEscape(row.subject)+'\nNatija: '+row.correct+'/'+row.total+' · '+(Math.floor(row.correct/row.total*1000)/10).toFixed(1)+'%\nSana: '+row.issued_date+'\nKod: <code>'+row.id+'</code>'+(info?'\n'+certEscape(info.name)+' · '+certEscape(info.school):'\nShaxsiy ma’lumotlar faqat egasiga ko‘rsatiladi.')+'\nBu platformaning ichki rag‘batlantiruvchi sertifikati.')
}
async function personalCertificatesApi(request:Request,env:Env){
 const auth=await authenticateMiniAppUser(request,env)
 const headers={'Cache-Control':'private, no-store'}
 if(!auth?.access.phoneVerified)return Response.json({error:'Telegram orqali telefon raqamingizni tasdiqlang.'},{status:401,headers})
 const id=String(auth.user.id),url=new URL(request.url),page=Math.max(1,Math.min(100,Math.floor(Number(url.searchParams.get('page'))||1))),size=12
 const sort=url.searchParams.get('sort')==='best'?'best':'recent'
 if(url.searchParams.get('kind')==='olympiad')return Response.json(await listOlympiadAwards(env.DB,id,page,size,sort),{headers})
 const status=url.searchParams.get('status')??'all',query=(url.searchParams.get('q')??'').slice(0,80).toLocaleLowerCase('uz').replace(/[‘’ʻʼ'`´]/g,'').trim()
 const issuedSQL="EXISTS(SELECT 1 FROM special_certificate_personalized p WHERE p.id=c.id)"
 const normalized="replace(replace(replace(replace(lower(c.subject),char(39),''),'‘',''),'’',''),'ʻ','')"
 const order=sort==='best'?'c.correct*1.0/c.total DESC,c.issued_date DESC,c.id DESC':'c.issued_date DESC,c.id DESC'
 await ensureGroupSettings(env);await ensureGroupMath(env);await ensureSpecialCertificates(env);await ensureCertificateProfiles(env)
 await backfillAppAwards(env,id)
 const rows=(await env.DB.prepare(`SELECT c.id,c.subject,c.correct,c.total,c.issued_date,
  EXISTS(SELECT 1 FROM special_certificate_personalized p WHERE p.id=c.id) issued,
  d.name,d.school,d.region,d.district,d.detail,d.role,COUNT(*) OVER() matched_count
  FROM special_certificates c LEFT JOIN special_certificate_issued_details d ON d.id=c.id
  WHERE c.user_id=? AND ${specialSourceValid} AND (?='' OR instr(${normalized},?)>0) AND (?='all' OR (?='issued' AND ${issuedSQL}) OR (?='pending' AND NOT ${issuedSQL})) ORDER BY ${order} LIMIT ? OFFSET ?`).bind(id,query,query,status==='issued'||status==='pending'?status:'all',status,status,size+1,(page-1)*size).all<{id:string;subject:string;correct:number;total:number;issued_date:string;issued:number;name:string|null;school:string|null;region:string|null;district:string|null;detail:string|null;role:string|null;matched_count:number}>()).results??[]
 return Response.json({items:rows.slice(0,size).map(r=>({id:r.id,kind:'achievement',subject:r.subject,correct:r.correct,total:r.total,date:r.issued_date,issued:!!r.issued,preview:!!r.issued&&!!r.name,name:r.issued?r.name:null,school:r.issued?r.school:null,region:r.issued?r.region:null,district:r.issued?r.district:null,detail:r.issued?r.detail:null,role:r.issued?r.role:null})),total:rows[0]?.matched_count??0,hasNext:rows.length>size},{headers})
}
async function listSpecialCertificates(env:Env,chatId:number,page:number){
 await ensureGroupSettings(env);await ensureGroupMath(env);await ensureSpecialCertificates(env);await ensureCertificateProfiles(env)
 const id=String(chatId);await backfillAppAwards(env,id)
 const rows=(await env.DB.prepare(`SELECT c.*,EXISTS(SELECT 1 FROM special_certificate_personalized p WHERE p.id=c.id) issued FROM special_certificates c WHERE c.user_id=? AND ${specialSourceValid} ORDER BY c.issued_date DESC,c.id LIMIT 6 OFFSET ?`).bind(id,(page-1)*5).all<SpecialCertificate&{issued:number}>()).results??[]
 const items=rows.slice(0,5)
 const inline_keyboard=items.map((r,i)=>[{text:(r.issued?'📄 PDF ':'🎓 Olish ')+(i+1)+'. '+r.subject.slice(0,35),callback_data:'pm:award:'+r.id}])
 const navigation=[...(page>1?[{text:'⬅️ Oldingi',callback_data:'pm:certs:'+(page-1)}]:[]),...(rows.length>5&&page<100?[{text:'Keyingi ➡️',callback_data:'pm:certs:'+(page+1)}]:[])]
 if(navigation.length)inline_keyboard.push(navigation)
 inline_keyboard.push([{text:'🎓 Sertifikatlarni olish',callback_data:'pm:claim'}],[{text:'🏠 Asosiy menyu',callback_data:'pm:home'}])
 const lines=items.map((r,i)=>(i+1)+'. '+certEscape(r.subject.slice(0,180))+' — '+r.correct+'/'+r.total+' · '+r.issued_date+'\n'+(r.issued?'✅ Berilgan':'⏳ Olish mumkin'))
 await sendMessage(env,chatId,'🎓 <b>Mening sertifikatlarim</b> · '+page+'-sahifa\n\n'+(lines.length?lines.join('\n\n'):'Bu sahifada sertifikat yo‘q. Talabga mos sinovni yakunlang yoki sertifikatlarni olish tugmasini bosing.'),{inline_keyboard})
}
async function resendSpecialCertificate(env:Env,chatId:number,code:string){
 await ensureGroupSettings(env);await ensureGroupMath(env);await ensureSpecialCertificates(env);await ensureCertificateProfiles(env)
 const id=String(chatId)
 const row=await env.DB.prepare(`SELECT c.* FROM special_certificates c WHERE c.id=? AND c.user_id=? AND ${specialSourceValid}`).bind(code,id).first<SpecialCertificate>()
 if(!row){await sendMessage(env,chatId,'Sertifikat sizning hisobingizda topilmadi. /sertifikatlar');return}
 const issued=await env.DB.prepare('SELECT 1 AS ok FROM special_certificate_personalized WHERE id=?').bind(code).first()
 if(!issued){await claimSpecialCertificates(env,chatId,code);return}
 let profile=await env.DB.prepare('SELECT name,detail,role,region,district,school FROM special_certificate_issued_details WHERE id=?').bind(code).first<CertificateMember>()
 if(!profile){await sendMessage(env,chatId,'Bu eski sertifikat: asl berilgan ma’lumotlar nusxasi saqlanmagan. Uni o‘zgartirmasdan qayta yaratib bo‘lmaydi. Oldin yuborilgan PDFni Telegram tarixidan topishingiz mumkin.');return}
 const claim=await env.DB.prepare('INSERT INTO special_certificate_redelivery(id,last_at) VALUES(?,?) ON CONFLICT(id) DO UPDATE SET last_at=excluded.last_at WHERE special_certificate_redelivery.last_at<=?').bind(code,Date.now(),Date.now()-60000).run()
 if(!claim.meta.changes){await sendMessage(env,chatId,'Bir daqiqadan keyin qayta urinib ko‘ring.');return}
 try{const {result}=await sendAwardFile(env,row,profile);if(!result.ok)await sendMessage(env,chatId,'PDF yuborilmadi. Keyinroq urinib ko‘ring.')}catch{await sendMessage(env,chatId,'PDF yuborilmadi. Keyinroq urinib ko‘ring.')}
}
// Denominator includes every delivered question for the subject, not only votes.
// School mixes already prefix the question with the subject name, as written by selectSchoolQuestions.
async function queueGroupCertificates(env:Env,roundId:string,grade:number|null,date:string){
 await ensureSpecialCertificates(env)
 const timed=grade!==null, items=timed?'group_math_items':'group_quiz_questions', rounds=timed?'group_math_rounds':'group_quiz_rounds'
 const mixed=grade!==null&&grade>=31&&grade<=41
 const label=grade===null?'Texnikum rahbarlari · Menejerlik':timedGroupLabel(grade)
 const subject=mixed?"CASE WHEN instr(q.question,' · ')>0 THEN ? || substr(q.question,1,instr(q.question,' · ')-1) ELSE ? END":"?"
 const values=mixed?[(grade!-30)+'-sinf · ',label]:[label]
 await env.DB.prepare(`WITH questions AS (
  SELECT q.position,q.answer,${subject} AS subject FROM ${items} q JOIN ${rounds} r ON r.id=q.round_id
  WHERE q.round_id=? AND q.message_id IS NOT NULL AND r.status='closing'
 ), totals AS (SELECT subject,COUNT(*) AS total FROM questions GROUP BY subject),
 results AS (SELECT v.user_id,MAX(v.display_name) AS name,q.subject,SUM(CASE WHEN v.choice=q.answer THEN 1 ELSE 0 END) AS correct
 FROM group_quiz_votes v JOIN questions q ON q.position=v.position WHERE v.round_id=? GROUP BY v.user_id,q.subject)
 INSERT OR IGNORE INTO special_certificates(id,source,user_id,name,subject,correct,total,issued_date)
 SELECT lower(hex(randomblob(16))),?,r.user_id,r.name,r.subject,r.correct,t.total,? FROM results r JOIN totals t ON t.subject=r.subject
 WHERE r.correct*100>t.total*70 AND t.total>0`).bind(...values,roundId,roundId,(timed?'timed:':'short:')+roundId,date.slice(0,10)).run()
 // Each real participant credits their registered institution once per day, not per award.
 try{
  await ensureSchoolRanking(env.DB)
  const voters=(await env.DB.prepare('SELECT DISTINCT v.user_id FROM group_quiz_votes v JOIN '+items+' q ON q.round_id=v.round_id AND q.position=v.position WHERE v.round_id=? AND q.message_id IS NOT NULL').bind(roundId).all<{user_id:string}>()).results??[]
  const day=date.slice(0,10)
  for(let i=0;i<voters.length;i+=50){const owners=await Promise.all(voters.slice(i,i+50).map(v=>pisaOwner(String(v.user_id),env.TELEGRAM_BOT_TOKEN)));if(owners.length)await env.DB.batch(owners.map(owner=>env.DB.prepare('INSERT OR IGNORE INTO education_rank_days(owner,day,role,region,district,school) SELECT owner,?,role,region,district,school FROM education_rank_members WHERE owner=? AND active=1').bind(day,owner)))}
 }catch(error){console.error('Group education activity failed',error)}
}
async function runSpecialCertificates(env:Env,userId?:string,code?:string){
 await ensureGroupSettings(env);await ensureGroupMath(env);await ensureSpecialCertificates(env);await ensureCertificateProfiles(env)
 // A crashed/ambiguous delivery is never automatically repeated.
 const now=Date.now()
 await env.DB.prepare("UPDATE special_certificates SET state='unknown' WHERE state='sending' AND next_at<?").bind(now-120000).run()
 const rows=(await env.DB.prepare(`SELECT c.* FROM special_certificates c WHERE
 (c.state='pending' OR (c.state='profile_required' AND EXISTS(SELECT 1 FROM special_certificate_profiles p WHERE p.user_id=c.user_id)) OR (? IS NOT NULL AND (c.state IN ('blocked','unknown','profile_required') OR (c.state='sent' AND NOT EXISTS(SELECT 1 FROM special_certificate_personalized p WHERE p.id=c.id))))) AND c.next_at<=?
 AND (? IS NULL OR c.user_id=?) AND (? IS NULL OR c.id=?) AND ${specialSourceValid}
 ORDER BY c.issued_date DESC,c.id LIMIT 5`).bind(userId??null,now,userId??null,userId??null,code??null,code??null).all<SpecialCertificate>()).results??[]
 let delivered=0
 for(const row of rows){
  const profile=await certIdentity(env,row.user_id)
  if(!profile){
   if(!userId&&row.state==='pending'){
    const already=await env.DB.prepare("SELECT 1 AS ok FROM special_certificates WHERE user_id=? AND state='profile_required' LIMIT 1").bind(row.user_id).first()
    const marked=await env.DB.prepare("UPDATE special_certificates SET state='profile_required' WHERE user_id=? AND state='pending'").bind(row.user_id).run()
    if(marked.meta.changes&&!already)await sendMessage(env,row.user_id,'🎓 Sertifikatga erishdingiz! Ism, viloyat, tuman va muassasangizni yozish uchun /sertifikat buyrug‘ini bosing.')
   }else if(!userId&&row.state==='profile_required'){await env.DB.prepare("UPDATE special_certificates SET next_at=? WHERE id=? AND state='profile_required'").bind(Date.now()+86400000,row.id).run()}
   continue
  }
  const claim=await env.DB.prepare("UPDATE special_certificates SET state='sending',next_at=? WHERE id=? AND state=?").bind(Date.now(),row.id,row.state).run()
  if(!claim.meta.changes)continue
  let state='unknown',next=0
  try{
   const snapshot=await issuedIdentity(env,row,profile)
   if(!snapshot)throw Error('Certificate profile snapshot unavailable')
   const {res,result}=await sendAwardFile(env,row,snapshot)
   if(result.ok){state='sent';delivered++;await env.DB.prepare('INSERT OR IGNORE INTO special_certificate_personalized(id,issued_at) VALUES(?,?)').bind(row.id,Date.now()).run()}
   else if(result.error_code===429||res.status===429){state='pending';next=Date.now()+Math.max(60,result.parameters?.retry_after??60)*1000}
   else if(res.status>=500){state='unknown'}
   else{state='blocked'}
  }catch(error){console.error('Special certificate delivery failed',row.id,error)}
  await env.DB.prepare("UPDATE special_certificates SET state=?,next_at=? WHERE id=? AND state='sending'").bind(state,next,row.id).run()
 }
 return delivered
}
async function claimSpecialCertificates(env:Env,userId:number,code?:string){
 await ensureGroupSettings(env);await ensureGroupMath(env);await ensureSpecialCertificates(env);await ensureCertificateProfiles(env)
 const id=String(userId)
 await backfillAppAwards(env,id)
 const eligible=await env.DB.prepare(`SELECT 1 AS ok FROM special_certificates c WHERE c.user_id=? AND (? IS NULL OR c.id=?) AND (state IN ('pending','profile_required','blocked','unknown') OR (state='sent' AND NOT EXISTS(SELECT 1 FROM special_certificate_personalized p WHERE p.id=c.id))) AND ${specialSourceValid} LIMIT 1`).bind(id,code??null,code??null).first()
 if(eligible&&!await certIdentity(env,id)){await beginCertProfile(env,id);return}
 const count=await runSpecialCertificates(env,id,code)
 await sendMessage(env,userId,count?'✅ Sertifikatingiz yuborildi. Barcha sertifikatlar: /sertifikatlar':'Hozircha yuboriladigan yangi sertifikat yo‘q yoki yuborish navbatida. Barcha sertifikatlar: /sertifikatlar. Testda 70 foizdan yuqori natijaga erishing.')
}

async function finishMathRound(env:Env,round:GroupMathRound){
  const rows=(await env.DB.prepare(`SELECT v.user_id,MAX(v.display_name) AS display_name,COUNT(*) AS answered,
    SUM(CASE WHEN v.choice=q.answer THEN 1 ELSE 0 END) AS correct,
    SUM(CASE WHEN v.choice=q.answer THEN MAX(0,v.answered_at-(q.deadline-60000)) ELSE 0 END) AS response_time
    FROM group_quiz_votes v JOIN group_math_items q ON q.round_id=v.round_id AND q.position=v.position
    WHERE v.round_id=? AND q.message_id IS NOT NULL GROUP BY v.user_id
    ORDER BY correct DESC,answered DESC,response_time ASC,v.user_id ASC LIMIT 10`).bind(round.id).all<{display_name:string;answered:number;correct:number}>()).results??[]
  const count=await env.DB.prepare('SELECT COUNT(DISTINCT user_id) n FROM group_quiz_votes WHERE round_id=?').bind(round.id).first<{n:number}>()
  const questions=(await env.DB.prepare('SELECT position,answer FROM group_math_items WHERE round_id=? AND message_id IS NOT NULL ORDER BY position').bind(round.id).all<{position:number;answer:number}>()).results??[]
  const medals=['🥇','🥈','🥉'],lines=rows.map((r,i)=>(medals[i]??(i+1)+'.')+' '+r.display_name+' — '+r.correct+'/'+questions.length+' to‘g‘ri')
  const text=['🏆 '+timedGroupLabel(round.grade).toUpperCase()+' MUSOBAQASI YAKUNLANDI','👥 Ishtirokchilar: '+(count?.n??0),rows.length?'🎖 Faxriy o‘rinlar:\n'+lines.join('\n'):'Bu safar ishtirokchi bo‘lmadi.',rows.length?'Barakalla! Intilish va mehnat albatta natija beradi. Barcha qatnashchilarga rahmat!':'Keyingi musobaqada ishtirok eting!', '✅ Javoblar: '+questions.map(q=>q.position+'-'+String.fromCharCode(65+q.answer)).join(', '), 'Teng natijada ko‘proq savolga javob bergan, keyin to‘g‘ri javoblarni tezroq bergan ishtirokchi ustun.', '🎓 Sertifikat va umumiy reyting: @topmenejerbot'].join('\n\n')
  if(await groupRoundStatus(env,'timed',round.id,round.chat_id)!=='closing')return
  const sent=await telegramRequest(env,'sendMessage',{chat_id:round.chat_id,text,reply_markup:groupInviteKeyboard()})
  if(sent){
   await queueGroupCertificates(env,round.id,round.grade,round.quiz_date)
   await env.DB.prepare("UPDATE group_math_rounds SET status='closed',lease_at=0 WHERE id=? AND status='closing'").bind(round.id).run()
 }
}
// Native quiz polls: Telegram owns the visible countdown and the non-anonymous voter list.
const NATIVE_POLL_GRACE_MS=5000
type NativePollRow={poll_id:string;round_id:string;position:number;chat_id:string;message_id:number;opened_at:number;deadline:number;status:string;voter_count:number}
const codepoints=(value:string,max:number)=>Array.from(value).slice(0,max).join('')
async function ensureNativePollUpdates(env:Env){
  const check=async()=>{const info=await telegramRequest<{url?:string;allowed_updates?:string[]}>(env,'getWebhookInfo');return Boolean(info?.url===WEBHOOK_TARGET&&info.allowed_updates?.includes('poll')&&info.allowed_updates.includes('poll_answer'))}
  if(await check())return true
  await repairTelegramWebhook(env,true)
  return check()
}
async function recordNativePollState(env:Env,poll:TelegramPoll){
  if(!poll?.id||!Number.isInteger(poll.total_voter_count))return
  await env.DB.prepare("UPDATE group_native_polls SET voter_count=MAX(voter_count,?),status=CASE WHEN ?=1 AND status='open' THEN 'closed' ELSE status END WHERE poll_id=?").bind(poll.total_voter_count,poll.is_closed?1:0,poll.id).run()
}
async function recordNativePollAnswer(env:Env,answer:TelegramPollAnswer){
  if(!answer.user||answer.user.is_bot||answer.voter_chat||!answer.poll_id||answer.option_ids?.length!==1)return
  const choice=answer.option_ids[0];if(!Number.isInteger(choice)||choice<0||choice>4)return
  // Telegram can deliver a vote just before the sendPoll API response is persisted.
  let row:NativePollRow|null=null
  for(let attempt=0;attempt<4&&!row;attempt++){
    row=await env.DB.prepare('SELECT * FROM group_native_polls WHERE poll_id=?').bind(answer.poll_id).first<NativePollRow>()
    if(!row&&attempt<3)await new Promise<void>(resolve=>setTimeout(resolve,250))
  }
  if(!row)return
  const now=Date.now(),u=answer.user
  const name=[u.first_name,u.last_name].filter(Boolean).join(' ').replace(/[\r\n\t]+/g,' ').slice(0,80)||u.username||'Ishtirokchi'
  // Native polls reject late or changed votes. Keep one immutable answer per round/question/user.
  await env.DB.prepare(`INSERT OR IGNORE INTO group_quiz_votes(round_id,position,user_id,display_name,choice,answered_at)
    SELECT p.round_id,p.position,?,?,?,? FROM group_native_polls p JOIN group_math_rounds r ON r.id=p.round_id AND r.chat_id=p.chat_id
    JOIN group_math_items q ON q.round_id=p.round_id AND q.position=p.position AND q.message_id=p.message_id
    WHERE p.poll_id=? AND p.status IN ('open','closed') AND r.status IN ('open','closing','paused') AND p.deadline+?>=? AND ?<json_array_length(q.options)`)
    .bind(String(u.id),name,choice,Math.min(now,row.deadline),answer.poll_id,NATIVE_POLL_GRACE_MS,now,choice).run()
}
async function closeNativePollMessage(env:Env,chatId:string,messageId:number,status:'closed'|'cancelled'='closed'){
  const row=await env.DB.prepare('SELECT * FROM group_native_polls WHERE chat_id=? AND message_id=?').bind(chatId,messageId).first<NativePollRow>()
  if(!row)return false
  if(row.status==='open'&&Date.now()<row.deadline){
    const stopped=await telegramRequest<TelegramPoll>(env,'stopPoll',{chat_id:chatId,message_id:messageId,reply_markup:{inline_keyboard:[]}})
    if(stopped)await recordNativePollState(env,stopped)
  }
  await env.DB.prepare('UPDATE group_native_polls SET status=? WHERE poll_id=? AND status<>\'cancelled\'').bind(status,row.poll_id).run()
  return true
}
async function sendNativeQuizQuestion(env:Env,round:GroupMathRound,position:number,total:number,q:{question:string;options:string;answer:number;explanation:string}){
  const options=JSON.parse(q.options) as string[]
  const keep=Boolean(getEnglishLevel(round.grade))||preserveQuestion({question:q.question,options})
  const prefix=timedGroupLabel(round.grade)+' · '+position+'/'+total
  const stem=prefix+'\n'+q.question
  const needsContext=Array.from(stem).length>300||options.some(v=>Array.from(v).length>96)
  if(needsContext){
    const context=[prefix,q.question,options.map((v,j)=>String.fromCharCode(65+j)+') '+v).join('\n')].join('\n\n')
    const posted=await telegramRequest<{message_id:number}>(env,'sendMessage',{chat_id:round.chat_id,text:context,disable_notification:true},keep)
    if(!posted?.message_id)return null
  }
  const explanation=codepoints(q.explanation.replace(/\s+/g,' ').trim(),200)
  return telegramRequest<{message_id:number;date?:number;poll?:TelegramPoll}>(env,'sendPoll',{
    chat_id:round.chat_id,
    disable_notification:true,
    question:needsContext?prefix+' — yuqoridagi savolga javob bering':stem,
    options:options.map((v,j)=>({text:String.fromCharCode(65+j)+') '+(Array.from(v).length>96?codepoints(v,95)+'…':v)})),
    type:'quiz',is_anonymous:false,allows_multiple_answers:false,allows_revoting:false,
    correct_option_ids:[q.answer],open_period:60,...(explanation?{explanation}:{})
  },keep)
}
async function tickMathRounds(env:Env,onlyChatId?:string,ready=false){
  if(!ready){await ensureGroupSettings(env);await ensureGroupMath(env)}
  const now=Date.now()
  // Close native polls when a group is disabled, and never start overlapping rounds.
  const disabled=(await env.DB.prepare("SELECT r.id,r.chat_id,p.message_id FROM group_math_rounds r LEFT JOIN group_native_polls p ON p.round_id=r.id AND p.status='open' WHERE r.status IN ('open','paused') AND (? IS NULL OR r.chat_id=?) AND NOT EXISTS(SELECT 1 FROM group_test_settings g WHERE g.chat_id=r.chat_id AND g.enabled=1)").bind(onlyChatId??null,onlyChatId??null).all<{id:string;chat_id:string;message_id:number|null}>()).results??[]
  await env.DB.prepare("UPDATE group_math_rounds SET status='cancelled' WHERE status IN ('open','paused') AND (? IS NULL OR chat_id=?) AND NOT EXISTS(SELECT 1 FROM group_test_settings g WHERE g.chat_id=group_math_rounds.chat_id AND g.enabled=1)").bind(onlyChatId??null,onlyChatId??null).run()
  for(const row of disabled)if(row.message_id)await closeNativePollMessage(env,row.chat_id,row.message_id,'cancelled')
  const due=(await env.DB.prepare("SELECT * FROM group_math_rounds WHERE status IN ('open','closing') AND next_at<=? AND lease_at<? AND (? IS NULL OR chat_id=?) ORDER BY next_at LIMIT 6").bind(now,now-55000,onlyChatId??null,onlyChatId??null).all<GroupMathRound>()).results??[]
  for(const round of due){
    try{
      const lease=await env.DB.prepare("UPDATE group_math_rounds SET lease_at=? WHERE id=? AND status IN ('open','closing') AND next_pos=? AND next_at<=? AND lease_at<?").bind(now,round.id,round.next_pos,now,now-55000).run()
      if(!lease.meta.changes)continue
      const count=await env.DB.prepare('SELECT COUNT(*) AS n FROM group_math_items WHERE round_id=?').bind(round.id).first<{n:number}>()
      const total=count?.n??0
      if(!total){await env.DB.prepare("UPDATE group_math_rounds SET status='cancelled',lease_at=0 WHERE id=?").bind(round.id).run();continue}
      if(round.next_pos>1){
        const prev=await env.DB.prepare('SELECT message_id,deadline FROM group_math_items WHERE round_id=? AND position=?').bind(round.id,round.next_pos-1).first<{message_id:number|null;deadline:number|null}>()
        if(prev?.message_id){
          await closeNativePollMessage(env,round.chat_id,prev.message_id)
          await clearGroupQuestionButtons(env,round.chat_id,prev.message_id)
        }
        // Full 60 seconds, then pause BEFORE the next question only if nobody responded.
        // A recorded pause is acknowledged by the member's Resume action; never pause twice.
        if(round.status==='open'&&round.next_pos<=total&&prev?.deadline&&prev.deadline<=Date.now()){
          const paused=await env.DB.batch([
            env.DB.prepare(`UPDATE group_math_rounds SET status='paused',next_at=0,lease_at=0
              WHERE id=? AND status='open' AND next_pos=? 
              AND NOT EXISTS(SELECT 1 FROM group_quiz_votes WHERE round_id=? AND position=?)
              AND NOT EXISTS(SELECT 1 FROM group_quiz_pauses WHERE round_id=? AND position=?)
              AND NOT EXISTS(SELECT 1 FROM group_native_polls WHERE round_id=? AND position=? AND voter_count>0)`).bind(round.id,round.next_pos,round.id,round.next_pos-1,round.id,round.next_pos-1,round.id,round.next_pos-1),
            env.DB.prepare(`INSERT OR IGNORE INTO group_quiz_pauses(round_id,position) SELECT id,? FROM group_math_rounds WHERE id=? AND status='paused' AND next_pos=?`).bind(round.next_pos-1,round.id,round.next_pos)
          ])
          if(paused[0].meta.changes){
            await sendMessage(env,round.chat_id,'⏸ '+(round.next_pos-1)+'-savolga hech kim javob bermadi. '+round.next_pos+'-savol kutmoqda. Administrator «Davom ettirish» tugmasini bosishi mumkin.',{inline_keyboard:[[{text:'▶️ Davom ettirish',callback_data:'gresume:'+round.id}]]})
            continue
          }
        }
      }
      if(round.next_pos>total){
        const closing=await env.DB.prepare("UPDATE group_math_rounds SET status='closing' WHERE id=? AND status IN ('open','closing')").bind(round.id).run()
        if(closing.meta.changes)await finishMathRound(env,round)
        continue
      }
      const q=await env.DB.prepare('SELECT i.question,i.options,i.answer,m.explanation FROM group_math_items i LEFT JOIN group_native_poll_questions m ON m.round_id=i.round_id AND m.position=i.position WHERE i.round_id=? AND i.position=?').bind(round.id,round.next_pos).first<{question:string;options:string;answer:number;explanation:string|null}>()
      if(!q)throw new Error('Missing group quiz question')
      if(await groupRoundStatus(env,'timed',round.id,round.chat_id)!=='open')continue
      // Old already-running rounds keep their original inline format; all new rounds use native quiz polls.
      const native=q.explanation!==null
      let sent:{message_id:number;date?:number;poll?:TelegramPoll}|null
      if(native){
        sent=await sendNativeQuizQuestion(env,round,round.next_pos,total,{...q,explanation:q.explanation??''})
        if(!sent?.poll?.id)sent=null
      }else{
        const buttons=['A','B','C','D'].map((letter,j)=>({text:letter,callback_data:'mga:'+round.id+':'+round.next_pos+':'+j}))
        sent=await telegramRequest<{message_id:number}>(env,'sendMessage',{chat_id:round.chat_id,text:timedQuestionText(round.grade,round.next_pos,q.question,JSON.parse(q.options),60,total),reply_markup:{inline_keyboard:[buttons]}},Boolean(getEnglishLevel(round.grade))||preserveQuestion({question:q.question,options:JSON.parse(q.options)}))
      }
      if(!sent?.message_id){await env.DB.prepare("UPDATE group_math_rounds SET next_at=?,lease_at=0 WHERE id=? AND status='open'").bind(Date.now()+10000,round.id).run();continue}
      const opened=sent.date?sent.date*1000:Date.now()
      const deadline=sent.poll?.close_date?sent.poll.close_date*1000:opened+60000
      const stmts=[
        env.DB.prepare('UPDATE group_math_items SET message_id=?,deadline=? WHERE round_id=? AND position=?').bind(sent.message_id,deadline,round.id,round.next_pos),
        env.DB.prepare("UPDATE group_math_rounds SET next_pos=?,next_at=?,lease_at=0 WHERE id=? AND next_pos=? AND status='open'").bind(round.next_pos+1,deadline+(native?NATIVE_POLL_GRACE_MS:0),round.id,round.next_pos)
      ]
      if(native&&sent.poll)stmts.push(env.DB.prepare("INSERT OR IGNORE INTO group_native_polls(poll_id,round_id,position,chat_id,message_id,opened_at,deadline,status,voter_count) VALUES(?,?,?,?,?,?,?,'open',?)").bind(sent.poll.id,round.id,round.next_pos,round.chat_id,sent.message_id,opened,deadline,sent.poll.total_voter_count??0))
      const advanced=await env.DB.batch(stmts)
      if(!advanced[1].meta.changes||await groupRoundStatus(env,'timed',round.id,round.chat_id)!=='open'){
        if(native)await closeNativePollMessage(env,round.chat_id,sent.message_id,'cancelled')
        await clearGroupQuestionButtons(env,round.chat_id,sent.message_id)
      }
    }catch(error){console.error('Group contest alarm error',error)}
  }
}
function timedQuestionText(grade:number,position:number,question:string,options:string[],remaining:number,total=30){
  return [timedGroupLabel(grade)+' · '+position+'/'+total,question,options.map((v,j)=>String.fromCharCode(65+j)+') '+v).join('\n'),'⏳ Qolgan vaqt: '+remaining+' soniya. Javobingizni belgilang.'].join('\n\n')
}
type TimedQuestionState={message_id:number;deadline:number;question:string;options:string;native_poll_id:string|null}
async function pulseTimedGroupRounds(env:Env,onlyChatId?:string){
  const now=Date.now()
  const rows=(await env.DB.prepare(`SELECT r.*,q.message_id,q.deadline,q.question,q.options,p.poll_id AS native_poll_id
    FROM group_math_rounds r LEFT JOIN group_math_items q ON q.round_id=r.id AND q.position=r.next_pos-1
    LEFT JOIN group_native_polls p ON p.round_id=q.round_id AND p.position=q.position AND p.message_id=q.message_id
    WHERE r.status IN ('open','closing') AND (? IS NULL OR r.chat_id=?) ORDER BY r.next_at LIMIT 6`).bind(onlyChatId??null,onlyChatId??null).all<GroupMathRound&TimedQuestionState>()).results??[]
  let due=false
  for(const r of rows){
    if(r.next_at<=now){due=true;continue}
    if(r.status==='closing'||!r.message_id||r.deadline<=now||r.native_poll_id)continue
    // Only legacy inline messages need editing; native polls render the countdown themselves.
    const remaining=Math.max(0,Math.ceil((r.deadline-now)/1000)),position=r.next_pos-1
    const buttons=['A','B','C','D'].map((letter,j)=>({text:letter,callback_data:'mga:'+r.id+':'+position+':'+j}))
    if(await groupRoundStatus(env,'timed',r.id,r.chat_id)!=='open')continue
    await telegramRequest(env,'editMessageText',{chat_id:r.chat_id,message_id:r.message_id,text:timedQuestionText(r.grade,position,r.question,JSON.parse(r.options),remaining),reply_markup:{inline_keyboard:[buttons]}},Boolean(getEnglishLevel(r.grade))||preserveQuestion({question:r.question,options:JSON.parse(r.options)}))
    if(await groupRoundStatus(env,'timed',r.id,r.chat_id)==='cancelled')await clearGroupQuestionButtons(env,r.chat_id,r.message_id)
  }
  if(due)await tickMathRounds(env,onlyChatId,true)
}
async function runTimedGroupClock(env:Env){
  if(env.GROUP_QUIZ_CLOCK){
    await ensureGroupSettings(env);await ensureGroupMath(env)
    // Cron is a watchdog only. Durable Object alarms own the countdown and wake up on demand.
    // Rotate the watchdog across groups so a large group list cannot starve the end of the queue.
    await env.DB.prepare("CREATE TABLE IF NOT EXISTS group_clock_watchdog(id INTEGER PRIMARY KEY,cursor TEXT NOT NULL)").run()
    const checkpoint=await env.DB.prepare("SELECT cursor FROM group_clock_watchdog WHERE id=1").first<{cursor:string}>()
    const cursor=checkpoint?.cursor??''
    const active=(await env.DB.prepare(`WITH chats AS (
      SELECT chat_id FROM group_math_rounds WHERE status IN ('open','closing')
      UNION SELECT chat_id FROM group_quiz_rounds WHERE status IN ('open','closing','sending')
      UNION SELECT chat_id FROM group_test_settings WHERE enabled=1)
      SELECT chat_id FROM chats ORDER BY CASE WHEN chat_id>? THEN 0 ELSE 1 END,chat_id LIMIT 12`).bind(cursor).all<{chat_id:string}>()).results??[]
    for(const row of active){
      if(!await wakeGroupQuizClock(env,row.chat_id)){
        await pulseTimedGroupRounds(env,row.chat_id)
        await closeGroupQuizzes(env,true,row.chat_id)
      }
    }
    if(active.length)await env.DB.prepare("INSERT INTO group_clock_watchdog(id,cursor) VALUES(1,?) ON CONFLICT(id) DO UPDATE SET cursor=excluded.cursor").bind(active[active.length-1].chat_id).run()
    return
  }
  const end=Date.now()+55000
  await tickMathRounds(env)
  await closeGroupQuizzes(env,true)
  // Cron runs every minute, with ten-second pulses even when a manual start arrives mid-minute.
  while(Date.now()+10000<end){
    await new Promise<void>(resolve=>setTimeout(resolve,10000))
    await pulseTimedGroupRounds(env)
    await closeGroupQuizzes(env,true)
  }
}
// Internal per-chat Durable Object alarm. Its durable alarm survives request completion,
// Worker restarts, and delayed cron invocations. No new cron trigger is required.
async function wakeGroupQuizClock(env:Env,chatId:string){
  if(!env.GROUP_QUIZ_CLOCK)return false
  try{
    const stub=env.GROUP_QUIZ_CLOCK.get(env.GROUP_QUIZ_CLOCK.idFromName(chatId))
    const result=await stub.fetch('https://group-quiz-clock.internal/wake',{method:'POST',body:JSON.stringify({chatId})})
    return result.ok
  }catch(error){console.error('Group quiz clock wake failed',error);return false}
}
async function nextGroupAlarm(env:Env,chatId:string,now:number){
  const timed=(await env.DB.prepare(`SELECT r.status,r.next_at,r.lease_at,q.deadline,p.poll_id AS native_poll_id
    FROM group_math_rounds r LEFT JOIN group_math_items q ON q.round_id=r.id AND q.position=r.next_pos-1
    LEFT JOIN group_native_polls p ON p.round_id=q.round_id AND p.position=q.position AND p.message_id=q.message_id
    WHERE r.chat_id=? AND r.status IN ('open','closing')`).bind(chatId).all<{status:string;next_at:number;lease_at:number;deadline:number|null;native_poll_id:string|null}>()).results??[]
  const short=await env.DB.prepare(`SELECT MIN(CASE WHEN status='open' THEN ends_at ELSE MAX(ends_at,lease_at+?) END) AS next_at
    FROM group_quiz_rounds WHERE chat_id=? AND status IN ('open','closing','sending')`).bind(GROUP_QUIZ_LEASE_MS,chatId).first<{next_at:number|null}>()
  const times=timed.map(r=>{
    if(r.status==='open'&&r.deadline&&r.deadline>now){
      return r.native_poll_id?Math.max(r.next_at,r.lease_at+55000):Math.min(now+10000,r.deadline)
    }
    return Math.max(r.next_at,r.lease_at+55000)
  })
  if(short?.next_at!=null)times.push(short.next_at)
  return times.length?Math.max(now+1000,Math.min(...times)):null
}
function nextDailyGroupClock(now:number){
  // Tashkent is UTC+05:00. A newly enabled group within the daily 09:00–09:05 window is eligible.
  const local=new Date(now+5*3600000)
  const today=Date.UTC(local.getUTCFullYear(),local.getUTCMonth(),local.getUTCDate(),4,0,0)
  return now<=today+5*60000?today:today+86400000
}
export class GroupQuizClock extends DurableObject<Env> {
  constructor(state:DurableObjectState,env:Env){super(state,env)}
  async fetch(request:Request){
    if(request.method==='GET'&&new URL(request.url).pathname==='/health')return new Response('OK')
    if(request.method!=='POST'||new URL(request.url).pathname!=='/wake')return new Response('Not found',{status:404})
    const {chatId}=await request.json() as {chatId?:string}
    if(!chatId||!/^-[0-9]+$/.test(chatId))return new Response('Invalid group',{status:400})
    await this.ctx.storage.put('chatId',chatId)
    const running=await this.ctx.storage.getAlarm()
    // Don't push a countdown backwards, but wake earlier if a manual game starts while a daily alarm is pending.
    const now=Date.now()
    if(running===null){
      await ensureGroupSettings(this.env);await ensureGroupMath(this.env)
      await this.ctx.storage.setAlarm(now+2000)
    }else if(running>now+2000){
      const pending=await nextGroupAlarm(this.env,chatId,now)
      if(pending!==null||await groupDailyEnabled(this.env,chatId))await this.ctx.storage.setAlarm(now+2000)
    }
    return new Response('OK')
  }
  async alarm(){
    const chatId=await this.ctx.storage.get<string>('chatId')
    if(!chatId)return
    if(!await this.ctx.storage.get('nativeQuizSchemaV1')){await ensureGroupSettings(this.env);await ensureGroupMath(this.env);await this.ctx.storage.put('nativeQuizSchemaV1',true)}
    // Each group owns its daily alarm as well as the active countdown.
    await ensureGroupQuietPolicy(this.env)
    const settings=await this.env.DB.prepare("SELECT g.direction,g.enabled,COALESCE(p.daily_quiz,0) AS daily_quiz FROM group_test_settings g LEFT JOIN group_quiet_policy p ON p.chat_id=g.chat_id WHERE g.chat_id=?").bind(chatId).first<{direction:string;enabled:number;daily_quiz:number}>()
    let daily=await this.ctx.storage.get<number>('dailyAt')
    const now=Date.now()
    if(settings?.enabled&&settings.daily_quiz===1){
      if(daily===undefined){daily=nextDailyGroupClock(now);await this.ctx.storage.put('dailyAt',daily)}
      if(daily<=now){
        // Do not start a test from an overdue day. Queue at most once per group/date.
        if(now-daily<6*60*1000){
          const bot=await telegramRequest<{id:number}>(this.env,'getMe')
          if(bot&&await groupAdmin(this.env,Number(chatId),bot.id)){
            // Inside this object no self-RPC wake is needed.
            await sendGroupBatch({...this.env,GROUP_QUIZ_CLOCK:undefined},chatId,settings.direction,getTashkentParts().date,false)
          }
        }
        daily=nextDailyGroupClock(now+6*60*1000)
        await this.ctx.storage.put('dailyAt',daily)
      }
    }else{
      if(daily!==undefined)await this.ctx.storage.delete('dailyAt')
      daily=undefined
      if(!settings?.enabled)await tickMathRounds(this.env,chatId,true)
    }
    // Each pulse is a separate invocation; no long-running setTimeout loop or HTTP waitUntil.
    await pulseTimedGroupRounds(this.env,chatId)
    await closeGroupQuizzes(this.env,true,chatId)
    const next=await nextGroupAlarm(this.env,chatId,Date.now())
    const upcoming=[next,daily??null].filter((t):t is number=>t!==null)
    if(upcoming.length)await this.ctx.storage.setAlarm(Math.max(Date.now()+1000,Math.min(...upcoming)))
  }
}
async function startSavedGroupQuiz(env:Env,chatId:number,menuMessageId?:number){
  await ensureGroupSettings(env)
  const row=await env.DB.prepare('SELECT direction FROM group_test_settings WHERE chat_id=? AND enabled=1').bind(String(chatId)).first<{direction:string}>()
  if(!row)return 'Avval /guruh_test orqali yo‘nalishlarni tanlab saqlang.'
  await ensureGroupMath(env)
  const existing=await activeGroupContest(env,String(chatId))
  if(existing){
    await wakeGroupQuizClock(env,String(chatId))
    if(existing.status==='paused'){
      const text='⏸ Yakunlanmagan test bor. Administrator davom ettirishi yoki /stop orqali to‘xtatishi mumkin.'
      const reply_markup={inline_keyboard:[[{text:'▶️ Davom ettirish',callback_data:'gresume:'+existing.id}]]}
      if(menuMessageId)await telegramRequest(env,'editMessageText',{chat_id:chatId,message_id:menuMessageId,text,reply_markup})
      else await telegramRequest(env,'sendMessage',{chat_id:chatId,text,reply_markup,disable_notification:true})
      return '✅ Mavjud pauzadagi test.'
    }
    return '⚠️ Yakunlanmagan test bor. Oldin joriy testni yakunlang yoki /stop orqali to‘xtating, keyin yangi test boshlang.'
  }
  const student=readSchoolSelection(row.direction),att=readAttestationSelection(row.direction),challenge=readChallenge(row.direction)
  if(challenge&&selectChallenge(challenge).length!==30)return 'Tanlangan daraja uchun 30 ta yaroqli savol topilmadi.'
  if(att&&createAttestationQuestions(att.id,30).length!==30)return 'Attestatsiya savollari yetarli emas.'
  if(student&&(!student.subjects.length||selectSchoolQuestions(student).length!==30))return 'Sinf va kamida bitta fanni tanlang: /start.'
  if(!challenge&&!att&&!student&&groupContestFamilies(parseGroupDirections(row.direction)).length!==1)return 'Bir vaqtning o‘zida bitta test turini tanlang: /start.'
  if(parseGroupDirections(row.direction).includes('matematika')&&!parseGroupGrade(row.direction))return 'Matematika uchun avval sinfni tanlang.'
  const grade=parseGroupGrade(row.direction),selected=parseGroupDirections(row.direction),key=String(chatId)
  if(selected.includes('english')&&(!grade||(GROUP_ENGLISH_BANK[grade]?.length??0)<30))return 'English Academy uchun to‘liq 30 ta savolli darajani tanlang.'
  if(selected.includes('matematika')&&grade&&(GROUP_MATH_BANK[grade]?.length??0)<30)return 'Bu sinf uchun to‘liq 30 ta savol topilmadi.'
  if(selected.includes('preschool')&&takePreschoolQuestions(30).length!==30)return 'MTT direktorlar uchun 30 ta yaroqli savol topilmadi.'
  if(directorDirections(row.direction).length&&selectGroupQuestions(directorDirections(row.direction),getTashkentParts().date,30).length!==30)return 'Direktorlar uchun to‘liq 30 ta yaroqli savol topilmadi.'
  if(selected.includes('teacher-math')&&selectGroupQuestions(['teacher-math'],getTashkentParts().date,30).length!==30)return 'O‘qituvchilar uchun 30 ta yaroqli savol topilmadi.'
  const sent=await sendGroupBatch(env,key,row.direction,getTashkentParts().date,true)
  if(sent)return '✅ Musobaqa boshlandi!'
  if(challenge||att||student||selected.includes('teacher-math')||selected.includes('matematika')||selected.includes('english')||selected.includes('preschool')||directorDirections(row.direction).length){
    await ensureGroupMath(env)
    const active=(await env.DB.prepare("SELECT * FROM group_math_rounds WHERE chat_id=? AND status IN ('open','closing','paused') ORDER BY next_at").bind(key).all<GroupMathRound>()).results??[]
    if(active.length){
      await wakeGroupQuizClock(env,key)
      await tickMathRounds(env,key)
      return active.map(r=>timedGroupLabel(r.grade)+': '+(r.status==='closing'?'natijalar hisoblanmoqda':r.status==='paused'?'pauzada; shu yo‘nalishni tanlab /guruh_sinov bosing':'musobaqa davom etmoqda ('+Math.min(30,Math.max(1,r.next_pos-1))+'/30)')).join('\n')+'. Yakunlangach yangi test boshlang.'
    }
  }
  return 'Test boshlanmadi: faol musobaqa yoki sozlama o‘zgargan bo‘lishi mumkin. /start orqali qayta tekshiring.'
}
const GROUP_RATING_PERIODS=['day','week','month','year','all'] as const
type GroupRatingPeriod=typeof GROUP_RATING_PERIODS[number]
const groupRatingPeriods:Record<GroupRatingPeriod,string>={day:'Bugun',week:'Shu hafta',month:'Shu oy',year:'Shu yil',all:'Barcha vaqt'}
function groupRatingSince(period:GroupRatingPeriod,now=Date.now()){
 if(period==='all')return '0000-01-01'
 const d=new Date(now+5*3600000);d.setUTCHours(0,0,0,0)
 if(period==='week')d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7)
 else if(period==='month')d.setUTCDate(1)
 else if(period==='year')d.setUTCMonth(0,1)
 return d.toISOString().slice(0,10)
}
function groupRatingView(screen='root'){
  const b=(text:string,id:string)=>({text,callback_data:'grating:'+id})
  const make=(text:string,rows:{text:string;callback_data:string}[][])=>({text,keyboard:{inline_keyboard:rows}})
  if(screen==='school-menu')return make('🏫 <b>Maktab reytingi</b>\nYo‘nalishni tanlang.',[[b('🎒 O‘quvchilar','grades')],[b('👩‍🏫 O‘qituvchilar','teacher-tracks')],[b('🎓 Direktorlar','directors')],[b('🇬🇧 English Academy','levels')],[b('🧠 Maxsus testlar','challenges')],[b('⬅️ Orqaga','root')]])
  if(screen==='challenges')return make('🏆 <b>Maxsus testlar reytingi</b>\nMusobaqa turini tanlang.',[...challengeKinds.map(k=>[b(CHALLENGE_TYPES[k],'challenge-'+k)]),[b('⬅️ Orqaga','school-menu')]])
  if(screen==='mtt-menu')return make('🧸 <b>MTT reytingi</b>\nYo‘nalishni tanlang.',[[b('🎓 Direktorlar','preschool')],[b('👩‍🏫 Pedagoglar','mtt-tracks')],[b('⬅️ Orqaga','root')]])
  if(screen==='teacher-tracks'||screen==='mtt-tracks'){const area=screen==='teacher-tracks'?'school':'preschool',tracks=ATTESTATION_TRACKS.filter(t=>t.area===area);return make('🏆 <b>Attestatsiya reytingi</b>\nYo‘nalishni tanlang.',[...Array.from({length:Math.ceil(tracks.length/2)},(_,i)=>tracks.slice(i*2,i*2+2).map(t=>b(t.title,'att-'+t.code))),[b('Umumiy reyting',area==='school'?'teachers':'mtt-pedagogues')],[b('⬅️ Orqaga',area==='school'?'school-menu':'mtt-menu')]])}
  if(screen==='levels')return make('🏆 <b>English Academy reytingi</b>\nDarajani tanlang.',[...Array.from({length:4},(_,i)=>ENGLISH_LEVELS.slice(i*2,i*2+2).map(l=>b(l.title,'level-'+l.code))),[b('Umumiy English Academy','english')],[b('⬅️ Orqaga','school-menu')]])
  if(screen==='grades')return make('🏆 <b>O‘quvchilar reytingi</b>\nSinfni tanlang.',[...Array.from({length:4},(_,row)=>Array.from({length:Math.min(3,11-row*3)},(_,i)=>{const n=row*3+i+1;return b(n+'-sinf','grade-'+n)})),[b('Barcha sinflar','students')],[b('⬅️ Orqaga','school-menu')]])
  return make('🏆 <b>Guruh reytingi</b>\nFaqat shu guruhda yakunlangan musobaqalar.',[[b('🏫 Maktab','school-menu')],[b('🧸 Maktabgacha ta’lim','mtt-menu')],[b('🏛 Texnikum','technical')]])
}
function groupRatingResultKeyboard(id:string,period:GroupRatingPeriod,page:number,pages:number){
 const b=(p:GroupRatingPeriod)=>({text:(p===period?'✅ ':'')+groupRatingPeriods[p],callback_data:'grating:'+id+':'+p})
 const back=id.startsWith('challenge-')?'challenges':id==='technical'?'root':id==='preschool'?'mtt-menu':id==='mtt-pedagogues'||(/^att-7[1-5]$/.test(id))?'mtt-tracks':id==='teachers'||id.startsWith('att-')?'teacher-tracks':id.startsWith('grade-')||id==='students'?'grades':id.startsWith('level-')||id==='english'?'levels':'school-menu'
 const nav=[...(page>1?[{text:'◀️ Oldingi',callback_data:'grating:'+id+':'+period+':'+(page-1)}]:[]),...(page<pages?[{text:'Keyingi ▶️',callback_data:'grating:'+id+':'+period+':'+(page+1)}]:[])]
 return {inline_keyboard:[[b('day'),b('week')],[b('month'),b('year')],[b('all')],...(nav.length?[nav]:[]),[{text:'⬅️ Orqaga',callback_data:'grating:'+back}]]}
}
function groupRatingCategory(id:string):{title:string;grades:number[]}|null{
  const kind=challengeKinds.find(k=>id==='challenge-'+k);if(kind)return {title:CHALLENGE_TYPES[kind],grades:challengeLevels.map(level=>challengeCode({kind,level}))}
  const attMatch=id.match(/^att-(\d+)$/);if(attMatch){const t=attestationTrack(Number(attMatch[1]));return t?{title:t.title+' · Attestatsiya',grades:[t.code]}:null}
  const level=id.match(/^level-(1[2-9])$/)
  if(level)return {title:'English Academy · '+getEnglishLevel(Number(level[1]))!.title,grades:[Number(level[1])]}
  const n=id.match(/^grade-([1-9]|10|11)$/)
  if(n)return {title:n[1]+'-sinf o‘quvchilari',grades:[Number(n[1]),30+Number(n[1])]}
  return ({students:{title:'Barcha sinf o‘quvchilari',grades:Array.from({length:11},(_,i)=>i+1).concat(Array.from({length:11},(_,i)=>i+31))},directors:{title:'Maktab direktorlari',grades:[0]},teachers:{title:'O‘qituvchilar',grades:ATTESTATION_TRACKS.filter(t=>t.area==='school').map(t=>t.code)},'mtt-pedagogues':{title:'MTT pedagoglari',grades:ATTESTATION_TRACKS.filter(t=>t.area==='preschool').map(t=>t.code)},preschool:{title:'MTT direktorlari',grades:[20]},technical:{title:'Texnikum rahbarlari',grades:[21]},english:{title:'English Academy',grades:[12,13,14,15,16,17,18,19]}} as Record<string,{title:string;grades:number[]}>)[id]??null
}
async function groupRating(env:Env,chatId:number,id:string,period:GroupRatingPeriod='all',page=1){
  const category=groupRatingCategory(id)
  if(!category)return null
  await ensureGroupSettings(env);await ensureGroupMath(env)
  const result=await readGroupRatingPage(env.DB,String(chatId),category.grades,groupRatingSince(period),page)
  const medals=['🥇','🥈','🥉']
  const lines=result.rows.map(r=>(medals[r.rank-1]??r.rank+'.')+' '+String(r.display_name??'Ishtirokchi').replace(/[\r\n\t]+/g,' ').slice(0,80)+' — '+r.correct+'/'+r.total+' · '+Math.round(r.correct*100/r.total)+'% · '+r.rounds+' test')
  return {page:result.page,pages:result.pages,text:'🏆 '+category.title+' — guruh reytingi\n'+groupRatingPeriods[period]+' · '+result.population+' ishtirokchi\nSahifa '+result.page+'/'+result.pages+'\n\n'+(lines.length?lines.join('\n'):'Hozircha yakunlangan test natijasi yo‘q.')+'\n\nHar bir to‘g‘ri javob — 1 ball. Javob berilmagan savollar ham umumiy savollar soniga kiradi. Faqat yakunlangan musobaqalar.'}
}

async function groupUpdate(env:Env,update:TelegramUpdate):Promise<boolean>{
  const change=update.my_chat_member
  if(change&&isGroup(change.chat)){
    await ensureGroupSettings(env)
    const newStatus=change.new_chat_member.status
    try{await observeGroupAudience(env,change.chat.id,newStatus!=='left'&&newStatus!=='kicked'&&(newStatus!=='restricted'||change.new_chat_member.is_member===true))}catch(error){console.error('Group audience membership update failed',error)}
    if(!isAdmin(newStatus)){await ensureAnnouncements(env);await env.DB.prepare('UPDATE bot_announcement_subscriptions SET enabled=0 WHERE chat_id=?').bind(String(change.chat.id)).run();}
    if(!isAdmin(newStatus))await env.DB.batch([
      env.DB.prepare('UPDATE group_test_settings SET enabled=0 WHERE chat_id=?').bind(String(change.chat.id)),
      env.DB.prepare('DELETE FROM group_test_drafts WHERE chat_id=?').bind(String(change.chat.id)),
      env.DB.prepare('UPDATE group_quiet_policy SET daily_quiz=0,announcements=0,menu_id=NULL WHERE chat_id=?').bind(String(change.chat.id))
    ])
    return true
  }
  if(update.poll_answer){await recordNativePollAnswer(env,update.poll_answer);return true}
  if(update.poll){await recordNativePollState(env,update.poll);return true}
  const cb=update.callback_query
  if(cb?.data?.startsWith('grating:')&&cb.message&&isGroup(cb.message.chat)){
    const [id,periodRaw='all',pageRaw='1']=cb.data.slice(8).split(':'),chatId=cb.message.chat.id
    const period=GROUP_RATING_PERIODS.includes(periodRaw as GroupRatingPeriod)?periodRaw as GroupRatingPeriod:'all'
    if(cb.from.is_bot||!await groupAdmin(env,chatId,cb.from.id)){await answerCallback(env,cb.id);return true}
    if(['root','school-menu','mtt-menu','grades','levels','teacher-tracks','mtt-tracks','challenges'].includes(id)){
      const view=groupRatingView(id)
      await answerCallback(env,cb.id,'Reyting')
      await telegramRequest(env,'editMessageText',{chat_id:chatId,message_id:cb.message.message_id,text:view.text,parse_mode:'HTML',reply_markup:view.keyboard})
    }else{
      const result=await groupRating(env,chatId,id,period,Number(pageRaw))
      await answerCallback(env,cb.id,result?'Reyting':'Noto‘g‘ri yo‘nalish')
      if(result)await telegramRequest(env,'editMessageText',{chat_id:chatId,message_id:cb.message.message_id,text:result.text,reply_markup:groupRatingResultKeyboard(id,period,result.page,result.pages)})
    }
    return true
  }
  if(cb?.data?.startsWith('gstop:')&&cb.message&&isGroup(cb.message.chat)){
    // Legacy buttons no longer have permission to stop any contest.
    await answerCallback(env,cb.id,'Bu tugma eskirgan. Faqat guruh administratori /stop buyrug‘i bilan testni to‘xtata oladi.')
    return true
  }
  if(cb?.data?.startsWith('gresume:')&&cb.message&&isGroup(cb.message.chat)){
    const chatId=cb.message.chat.id,key=String(chatId),id=cb.data.slice(8)
    if(!/^[a-f0-9]{20}$/.test(id)){await answerCallback(env,cb.id,'Tugma yaroqsiz.');return true}
    if(cb.from.is_bot||!await groupAdmin(env,chatId,cb.from.id)){await answerCallback(env,cb.id);return true}
    const bot=await telegramRequest<{id:number}>(env,'getMe')
    if(!bot||!await groupAdmin(env,chatId,bot.id)){await answerCallback(env,cb.id,'Bot guruh administratori bo‘lishi kerak.');return true}
    await ensureGroupSettings(env);await ensureGroupMath(env)
    const resumed=await env.DB.prepare(`UPDATE group_math_rounds SET status='open',next_at=?,lease_at=0 WHERE id=? AND chat_id=? AND status='paused'
      AND EXISTS(SELECT 1 FROM group_test_settings g WHERE g.chat_id=? AND g.enabled=1)`).bind(Date.now(),id,key,key).run()
    if(!resumed.meta.changes){await answerCallback(env,cb.id,'Test faol yoki eski pauza.');return true}
    await answerCallback(env,cb.id,'Davom ettirilmoqda.')
    await wakeGroupQuizClock(env,key)
    await tickMathRounds(env,key)
    return true
  }
  if((cb?.data==='gstart'||cb?.data==='gmenu')&&cb.message&&isGroup(cb.message.chat)){
    const chatId=cb.message.chat.id
    if(cb.from.is_bot||!await groupAdmin(env,chatId,cb.from.id)){await answerCallback(env,cb.id);return true}
    const bot=await telegramRequest<{id:number}>(env,'getMe')
    if(!bot||!await groupAdmin(env,chatId,bot.id)){await answerCallback(env,cb.id,'Avval botni guruh administratori qiling.');return true}
    if(cb.data==='gmenu'){
      await answerCallback(env,cb.id,'Fanlarni tanlang.')
      await groupMenu(env,chatId)
      return true
    }
    await answerCallback(env,cb.id,'Musobaqa tekshirilmoqda...')
    const result=await startSavedGroupQuiz(env,chatId,cb.message.message_id)
    if(result==='✅ Musobaqa boshlandi!')await telegramRequest(env,'editMessageText',{chat_id:chatId,message_id:cb.message.message_id,text:result,reply_markup:{inline_keyboard:[]}})
    else if(!result.startsWith('✅'))await telegramRequest(env,'editMessageText',{chat_id:chatId,message_id:cb.message.message_id,text:result,reply_markup:savedGroupStartKeyboard()})
    return true
  }
  if(cb?.data?.startsWith('mga:')){await groupMathAnswer(env,cb);return true}
  if(cb?.data?.startsWith('gans:')){await groupAnswer(env,cb);return true}
  if(cb?.data?.startsWith('gtest:')&&cb.message&&isGroup(cb.message.chat)){
    const chatId=cb.message.chat.id,key=String(chatId)
    if(cb.from.is_bot||!await groupAdmin(env,chatId,cb.from.id)){await answerCallback(env,cb.id);return true}
    const bot=await telegramRequest<{id:number}>(env,'getMe')
    if(!bot||!await groupAdmin(env,chatId,bot.id)){
      await telegramRequest(env,'answerCallbackQuery',{callback_query_id:cb.id,text:'Faqat guruh administratori sozlay oladi; bot ham admin bo‘lishi kerak.',show_alert:true});return true
    }
    await ensureGroupSettings(env)
    const [,token,selection]=cb.data.split(':')
    const draft=await env.DB.prepare('SELECT token,directions FROM group_test_drafts WHERE chat_id=?').bind(key).first<{token:string;directions:string}>()
    if(!draft||!selection||draft.token!==token){
      await answerCallback(env,cb.id,'Bu menyu eskirgan. /guruh_test orqali yangi menyu oching.');return true
    }
    const selected=parseGroupDirections(draft.directions),grade=parseGroupGrade(draft.directions),student=readSchoolSelection(draft.directions),att=readAttestationSelection(draft.directions),challenge=readChallenge(draft.directions)
    if(selection==='saved'){
      await answerCallback(env,cb.id,'Test tekshirilmoqda...')
      const result=await startSavedGroupQuiz(env,chatId,cb.message.message_id)
      if(result==='✅ Musobaqa boshlandi!')await telegramRequest(env,'editMessageText',{chat_id:chatId,message_id:cb.message.message_id,text:result,reply_markup:{inline_keyboard:[]}})
      else if(!result.startsWith('✅')){const saved=await env.DB.prepare('SELECT direction FROM group_test_settings WHERE chat_id=? AND enabled=1').bind(key).first<{direction:string}>();const view=groupMenuView(token,draft.directions,'root',true,saved?.direction??null);await telegramRequest(env,'editMessageText',{chat_id:chatId,message_id:cb.message.message_id,text:certEscape(result)+'\n\n'+view.text,parse_mode:'HTML',reply_markup:view.keyboard})}
      return true
    }
    if(selection==='save'||selection==='save-start'){
      const error=challenge?(selectChallenge(challenge).length!==30?'30 ta yaroqli savol topilmadi.':null):att?(createAttestationQuestions(att.id,30).length!==30?'Attestatsiya savollari yetarli emas.':null):student?(!student.subjects.length?'Kamida bitta fanni tanlang.':selectSchoolQuestions(student).length!==30?'30 ta yaroqli savol topilmadi.':null):
        !selected.length?'Yo‘nalishni tanlang.':groupContestFamilies(selected).length!==1?'Bitta yo‘nalishni tanlang.':
        selected.includes('english')&&(!grade||(GROUP_ENGLISH_BANK[grade]?.length??0)<30)?'English Academy darajasini tanlang.':
        selected.includes('matematika')&&(!grade||(GROUP_MATH_BANK[grade]?.length??0)<30)?'Sinfni tanlang.':
        selected.includes('teacher-math')&&selectGroupQuestions(['teacher-math'],getTashkentParts().date,30).length!==30?'Attestatsiya savollari yetarli emas.':
        selected.some(id=>!validGroupPool(id).length)?'Tanlangan yo‘nalish savollari mavjud emas.':null
      if(error){await telegramRequest(env,'answerCallbackQuery',{callback_query_id:cb.id,text:error,show_alert:true});return true}
      // Do not replace saved choices if an immediate start would overlap an existing contest.
      if(selection==='save-start'){
        await ensureGroupMath(env)
        if(await activeGroupContest(env,key)){await telegramRequest(env,'answerCallbackQuery',{callback_query_id:cb.id,text:'Yakunlanmagan test bor. Avval uni yakunlang yoki /stop orqali to‘xtating.',show_alert:true});return true}
      }
      // The draft must still be the same one that was validated. Save atomically.
      const saved=await env.DB.batch([
        env.DB.prepare(`INSERT INTO group_test_settings(chat_id,direction,enabled,updated_at)
          SELECT chat_id,directions,1,? FROM group_test_drafts WHERE chat_id=? AND token=? AND directions=?
          ON CONFLICT(chat_id) DO UPDATE SET direction=excluded.direction,enabled=1,updated_at=excluded.updated_at`).bind(Date.now(),key,token,draft.directions),
        env.DB.prepare('DELETE FROM group_test_drafts WHERE chat_id=? AND token=? AND directions=?').bind(key,token,draft.directions)
      ])
      if(!saved[0].meta.changes){await answerCallback(env,cb.id,'Tanlov o‘zgardi, yana saqlang.');return true}
      await wakeGroupQuizClock(env,key)
      await answerCallback(env,cb.id,'Bepul testlar yoqildi!')
      await telegramRequest(env,'editMessageText',{chat_id:chatId,message_id:cb.message.message_id,text:'✅ <b>Test saqlandi</b>\n\n'+(challenge?'• '+challengeLabel(challenge):att?'• Attestatsiya · '+att.title:student?'• '+schoolSelectionLabel(student):selected.map(id=>'• '+groupDirectionLabel(id,grade)).join('\n'))+'\n\nAdministrator «Hozir boshlash» tugmasini bosishi mumkin. Avtomatik 09:00 test uchun /avto_yoq.\nSozlamalar: /guruh_test',parse_mode:'HTML',reply_markup:savedGroupStartKeyboard()})
      if(selection==='save-start'){
        const result=await startSavedGroupQuiz(env,chatId,cb.message.message_id)
        if(result==='✅ Musobaqa boshlandi!')await telegramRequest(env,'editMessageText',{chat_id:chatId,message_id:cb.message.message_id,text:result,reply_markup:{inline_keyboard:[]}})
        else if(!result.startsWith('✅'))await telegramRequest(env,'editMessageText',{chat_id:chatId,message_id:cb.message.message_id,text:'✅ Test saqlandi.\n\n'+result,reply_markup:savedGroupStartKeyboard()})
      }
    }else if(selection==='stop'){
      // Disabling future daily tests must never cancel a running or paused contest.
      await ensureGroupMath(env)
      const changed=await env.DB.prepare(`UPDATE group_test_settings SET enabled=0 WHERE chat_id=? AND EXISTS (SELECT 1 FROM group_test_drafts WHERE chat_id=? AND token=?)
        AND NOT EXISTS (SELECT 1 FROM group_math_rounds WHERE chat_id=? AND status IN ('open','closing','paused'))
        AND NOT EXISTS (SELECT 1 FROM group_quiz_rounds WHERE chat_id=? AND status IN ('sending','open','closing'))`).bind(key,key,token,key,key).run()
      if(!changed.meta.changes){await answerCallback(env,cb.id,'Faol test bo‘lsa avval /stop yozing, keyin avtomatik testlarni o‘chiring.');return true}
      await env.DB.prepare('DELETE FROM group_test_drafts WHERE chat_id=? AND token=?').bind(key,token).run()
      await wakeGroupQuizClock(env,key)
      await answerCallback(env,cb.id,'To‘xtatildi')
      await telegramRequest(env,'editMessageText',{chat_id:chatId,message_id:cb.message.message_id,text:'⏸ Saqlangan test o‘chirildi. /guruh_test orqali qayta tanlang.',reply_markup:{inline_keyboard:[]}})
    }else{
      const next=nextGroupMenu(draft.directions,selection)
      if(!next){await answerCallback(env,cb.id,'Menyu eskirgan. /start orqali yangisini oching.');return true}
      const changed=await env.DB.prepare('UPDATE group_test_drafts SET directions=?,updated_at=? WHERE chat_id=? AND token=? AND directions=?').bind(next.raw,Date.now(),key,token,draft.directions).run()
      if(!changed.meta.changes){await answerCallback(env,cb.id,'Tanlov o‘zgardi. Qayta bosing.');return true}
      const saved=next.screen==='root'?await env.DB.prepare('SELECT direction FROM group_test_settings WHERE chat_id=? AND enabled=1').bind(key).first<{direction:string}>():null
      const view=groupMenuView(token,next.raw,next.screen,false,saved?.direction??null)
      await answerCallback(env,cb.id,'Tanlov yangilandi')
      await telegramRequest(env,'editMessageText',{chat_id:chatId,message_id:cb.message.message_id,text:view.text,parse_mode:'HTML',reply_markup:view.keyboard})
    }
    return true
  }
  // Never route unknown group callbacks into private-bot handlers.
  if(cb?.message&&isGroup(cb.message.chat)){await answerCallback(env,cb.id);return true}
  const msg=update.message
  if(msg&&isGroup(msg.chat)){
    const command=msg.text?.trim().match(/^\/(start|guruh_test|guruh_sinov|stop|guruh_yordam|reyting|stats|statistika|elon|elon_yoq|elon_ochir|avto_yoq|avto_ochir|jim)(?:@(\w+))?(?:\s|$)/i)
    if(!command)return true
    if(command[2]&&command[2].toLowerCase()!==BOT_USERNAME.toLowerCase())return true
    // Telegram marks anonymous group administrators by sender_chat equal to the group itself.
    // Other channels and bots must not gain administrator privileges.
    const anonymousAdmin=msg.sender_chat?.id===msg.chat.id
    if(!anonymousAdmin&&(!msg.from||msg.from.is_bot||msg.sender_chat))return true
    // Non-admin commands are silently ignored, including /start and /reyting.
    if(!anonymousAdmin&&(!msg.from||!await groupAdmin(env,msg.chat.id,msg.from.id)))return true
    try{await observeGroupAudience(env,msg.chat.id,true)}catch{}
    if(['stats','statistika'].includes(command[1].toLowerCase())){await sendAudienceStats(env,msg.chat.id);return true}
    if(command[1].toLowerCase()==='reyting'){const view=groupRatingView();await showGroupAdminPanel(env,msg.chat.id,view);return true}
    if(command[1].toLowerCase()==='guruh_yordam'){
      await sendMessage(env,msg.chat.id,'📚 <b>Guruh testlari</b>\n/start — yo‘nalish, sinf va fanlar (admin)\n/reyting — guruh reytinglari (admin)\n/stop — joriy testni to‘xtatish (admin)\n/guruh_test — test sozlamalari (admin)\n/guruh_sinov — saqlangan testni boshlash (admin)\n/elon_yoq — kunlik e’lonlarni yoqish (admin)\n/elon_ochir — e’lonlarni o‘chirish (admin)\n/avto_yoq — 09:00 dagi avtomatik testni yoqish\n/avto_ochir — avtomatik testni o‘chirish\n/jim — barcha avtomatik guruh xabarlarini o‘chirish\n\n30 savol, har biriga 60 soniya. Hech kim javob bermasa test pauza bo‘ladi.',groupStartKeyboard())
      return true
    }
    const bot=await telegramRequest<{id:number}>(env,'getMe')
    if(!bot||!await groupAdmin(env,msg.chat.id,bot.id)){
      await sendMessage(env,msg.chat.id,'Testlarni boshlash uchun botni guruh administratori qiling.',welcomeGroupKeyboard())
      return true
    }
    const action=command[1].toLowerCase();
    await ensureGroupSettings(env);
    if(action==='jim'||action==='avto_yoq'||action==='avto_ochir'){
      const enabled=action==='avto_yoq';
      if(enabled&&!await env.DB.prepare('SELECT 1 AS ok FROM group_test_settings WHERE chat_id=? AND enabled=1').bind(String(msg.chat.id)).first()){
        await sendMessage(env,msg.chat.id,'Avval /start orqali testni tanlab saqlang.');return true
      }
      await setGroupQuietOption(env,msg.chat.id,'daily_quiz',enabled)
      if(action==='jim')await setAnnouncementSubscription(env,msg.chat.id,'group',false)
      await wakeGroupQuizClock(env,String(msg.chat.id))
      await sendMessage(env,msg.chat.id,action==='jim'?'🔕 Jim rejim: avtomatik test va e’lonlar o‘chdi. Joriy test va saqlangan sozlamalar saqlanadi.':enabled?'✅ Kunlik test 09:00 ga yoqildi. /avto_ochir — to‘xtatish.':'🔕 Kunlik avtomatik test o‘chdi. /guruh_sinov orqali qo‘lda boshlang.',removeKeyboard())
      return true
    }
    if(action==='elon'){await showAnnouncementSettings(env,msg.chat.id,'group');return true;}
    if(action==='elon_yoq'||action==='elon_ochir'){
      const enabled=action==='elon_yoq';await setAnnouncementSubscription(env,msg.chat.id,'group',enabled);
      await sendMessage(env,msg.chat.id,enabled?'✅ Kunlik musobaqa e’lonlari yoqildi. Har kuni bitta e’lon, soat 10:00 dan boshlab. O‘chirish: /elon_ochir.':'🔕 Kunlik e’lonlar o‘chirildi.');
      return true;
    }
    if(command[1].toLowerCase()==='stop'){
      if(!await cancelActiveGroupContest(env,msg.chat.id))await sendMessage(env,msg.chat.id,'Faol yoki pauzadagi test yo‘q. Yangi test uchun /start bosing.',welcomeGroupKeyboard())
    }else if(command[1].toLowerCase()==='guruh_sinov'){
      const result=await startSavedGroupQuiz(env,msg.chat.id)
      if(!result.startsWith('✅'))await sendMessage(env,msg.chat.id,result)
    }else{
      if(command[1].toLowerCase()==='start')await clearOldGroupKeyboard(env,msg.chat.id)
      await groupMenu(env,msg.chat.id,command[1].toLowerCase()==='guruh_test')
    }
    return true
  }
  return false
}
async function scheduledGroups(env:Env,date:string){
  // Daily alarms are owned by each enabled group's Durable Object. Legacy cron remains a fallback.
  if(env.GROUP_QUIZ_CLOCK)return
  await ensureGroupSettings(env)
  const rows=await env.DB.prepare('SELECT g.chat_id,g.direction FROM group_test_settings g JOIN group_quiet_policy p ON p.chat_id=g.chat_id WHERE g.enabled=1 AND p.daily_quiz=1').all<{chat_id:string;direction:string}>()
  const bot=await telegramRequest<{id:number}>(env,'getMe')
  if(!bot)return
  for(const row of rows.results??[]){
    try{
      if(!await groupAdmin(env,Number(row.chat_id),bot.id))continue
      await sendGroupBatch(env,row.chat_id,row.direction,date)
    }catch(error){console.error('Group quiz failed',error)}
  }
}


async function rankedPracticeApi(request:Request,env:Env){
 const auth=await authenticateMiniAppUser(request,env)
 if(!auth?.access.phoneVerified)return Response.json({success:false,error:'Telegram telefon tasdiqlanishi kerak'},{status:401})
 let body:{attemptId?:string;kind?:string;grade?:number;subjects?:SchoolSubject[];topicId?:string|null;track?:string;part?:unknown;paper?:unknown;version?:unknown;answers?:{id:string;option:string|null}[];durationSec?:number}
 try{body=await request.json()}catch{return Response.json({success:false},{status:400})}
 if(!body||typeof body.attemptId!=='string'||!/^[-a-f0-9]{36}$/.test(body.attemptId)||!Array.isArray(body.answers)||![10,30,40,50].includes(body.answers.length)||!body.answers.every(a=>a&&typeof a.id==='string'&&(a.option===null||typeof a.option==='string'))||new Set(body.answers.map(a=>a.id)).size!==body.answers.length)return Response.json({success:false},{status:400})
 let bank:{id:string;options:string[];answer:number}[]=[],category='',topic:string|null=null
 if(body.kind==='student'){
  const grade=Number(body.grade),subjects=body.subjects
  if(body.answers.length!==30||!Array.isArray(subjects)||!subjects.length||new Set(subjects).size!==subjects.length||!subjects.every(s=>schoolSubjects(grade).includes(s)))return Response.json({success:false},{status:400})
  if(body.topicId){if(subjects.length!==1)return Response.json({success:false},{status:400});const selected=getPracticeTopics(grade,subjects[0]).find(t=>t.id===body.topicId);if(!selected)return Response.json({success:false},{status:400});bank=selected.questions;topic=selected.id}
  else bank=subjects.flatMap(s=>schoolSubjectPool(s,grade))
  category='student:'+grade+':'+subjects.join(',')
 }else if(body.kind==='president-exam'||body.kind==='president-topic'){
  const submission=presidentSubmission({...body,kind:body.kind,answers:body.answers})
  if(!submission)return Response.json({success:false,error:'Prezident maktabi sinovi noto‘g‘ri.'},{status:400})
  bank=submission.bank;category=submission.category
 }else if(body.kind==='attestation'){
  if(![30,50].includes(body.answers.length))return Response.json({success:false},{status:400})
  const track=typeof body.track==='string'?attestationTrack(body.track):undefined
  if(!track)return Response.json({success:false},{status:400})
  const trackBank=attestationBank(track.id),requested=body.part
  if(requested!==undefined&&requested!==null){if(!isAttestationPart(requested)||body.answers.length!==30)return Response.json({success:false,error:'Bo‘lim sinovi noto‘g‘ri.'},{status:400});bank=trackBank.filter(q=>q.part===requested);topic='attestation-part:'+requested}
  else{bank=trackBank;const ids=new Set(body.answers.map(a=>a.id)),expected=body.answers.length===50?[35,5,10]:[21,3,6];if(['specialty','standard','skill'].some((p,i)=>trackBank.filter(q=>q.part===p&&ids.has(q.id)).length!==expected[i]))return Response.json({success:false,error:'Aralash sinov bo‘limlari noto‘g‘ri.'},{status:400})}
  category=(track.area==='school'?'teacher:':'mtt-teacher:')+track.id
 }else return Response.json({success:false},{status:400})
 const map=new Map(bank.map(q=>[q.id,q]))
 if(body.answers.some(a=>!map.has(a.id)||a.option!==null&&!map.get(a.id)!.options.includes(a.option)))return Response.json({success:false,error:'Savol yoki javob bankda topilmadi.'},{status:400})
 const correct=body.answers.filter(a=>a.option===map.get(a.id)!.options[map.get(a.id)!.answer]).length,total=body.answers.length,score=Math.round(correct*100/total)
 const user=auth.user,id=String(user.id),now=Date.now(),attempt='ranked:'+id+':'+body.attemptId,duration=Math.max(0,Math.min(86400,Math.round(Number(body.durationSec)||0)))
 // One idempotent attempt per user and client round. Aggregate from recorded attempts, never from a claimed client score.
 const result=await env.DB.batch([
  env.DB.prepare('INSERT OR IGNORE INTO users(telegram_id,first_name,last_name,username,xp,level,tests_count,total_correct,total_questions,best_score,created_at,updated_at) VALUES(?,?,?,?,0,1,0,0,0,0,?,?)').bind(id,user.first_name??null,user.last_name??null,user.username??null,now,now),
  env.DB.prepare('INSERT OR IGNORE INTO attempts(id,telegram_id,category_id,topic_id,level,correct,total,score,duration_sec,created_at) VALUES(?,?,?,?,?,?,?,?,?,?)').bind(attempt,id,category,topic,'mixed',correct,total,score,duration,now),
  env.DB.prepare(`UPDATE users SET first_name=?,last_name=?,username=?,updated_at=?,tests_count=(SELECT COUNT(*) FROM attempts WHERE telegram_id=?),total_correct=(SELECT COALESCE(SUM(correct),0) FROM attempts WHERE telegram_id=?),total_questions=(SELECT COALESCE(SUM(total),0) FROM attempts WHERE telegram_id=?),best_score=(SELECT COALESCE(MAX(score),0) FROM attempts WHERE telegram_id=?),xp=(SELECT COALESCE(SUM(CASE WHEN score>=90 THEN 100 WHEN score>=80 THEN 80 WHEN score>=70 THEN 60 WHEN score>=60 THEN 40 WHEN score>=50 THEN 25 ELSE 10 END),0) FROM attempts WHERE telegram_id=?) WHERE telegram_id=?`).bind(user.first_name??null,user.last_name??null,user.username??null,now,id,id,id,id,id,id),
  env.DB.prepare('UPDATE users SET level=CASE WHEN xp>=5000 THEN 6 WHEN xp>=3000 THEN 5 WHEN xp>=1800 THEN 4 WHEN xp>=1000 THEN 3 WHEN xp>=500 THEN 2 ELSE 1 END WHERE telegram_id=?').bind(id)
 ])
 const saved=await env.DB.prepare('SELECT id,category_id,topic_id,correct,total,score,created_at FROM attempts WHERE id=? AND telegram_id=?').bind(attempt,id).first<AwardAttempt&{score:number}>()
 if(!saved)return Response.json({success:false,error:'Natija topilmadi.'},{status:503})
 if(saved.category_id!==category||saved.total!==total)return Response.json({success:false,error:'Sinov identifikatori band.'},{status:409})
 if(result[1].meta.changes&&body.answers.filter(a=>a.option!==null).length>=10){try{await recordEducationActivity(env.DB,await pisaOwner(id,env.TELEGRAM_BOT_TOKEN),now,{role:(category.startsWith('student:')||category.startsWith('president:'))?'student':category.startsWith('mtt-teacher:')?'mtt-teacher':'teacher'})}catch(error){console.error('Education activity recording failed',error)}}
 if(saved.correct*100>saved.total*70){try{
  await ensureSpecialCertificates(env);await queueAppAward(env,id,saved)
  if(category.startsWith('president:')&&!await env.DB.prepare('SELECT 1 FROM special_certificates WHERE source=? AND user_id=?').bind('app:'+saved.id,id).first())return Response.json({success:false,error:'Sertifikat navbatini qayta tekshiring.'},{status:503})
 }catch(error){console.error('App certificate queue failed',error);if(category.startsWith('president:'))return Response.json({success:false},{status:503})}}
 return Response.json({success:true,correct:saved.correct,total:saved.total,score:saved.score})
}

async function practiceResultApi(request:Request,env:Env){
  const auth=await authenticateMiniAppUser(request,env)
  if(!auth?.access.phoneVerified)return Response.json({success:false,error:'Telegram telefon tasdiqlanishi kerak'},{status:401})
  let body:{categoryId:GroupDirection;answers:{id:string;option:string|null}[];durationSec:number}
  try{body=await request.json()}catch{return Response.json({success:false},{status:400})}
  if(!body||!isGroupDirection(body.categoryId)||!Array.isArray(body.answers)||body.answers.length<1||body.answers.length>100||!body.answers.every(a=>a&&typeof a.id==='string'&&(a.option===null||typeof a.option==='string'))||new Set(body.answers.map(a=>a.id)).size!==body.answers.length)return Response.json({success:false},{status:400})
  if(body.categoryId==='director-exam'&&body.answers.length!==30)return Response.json({success:false},{status:400})
  const pool=directionPool(body.categoryId)
  const map=new Map(pool.map(q=>[q.id,q]))
  if(body.answers.some(a=>!map.has(a.id)||a.option!==null&&!map.get(a.id)!.options.includes(a.option)))return Response.json({success:false,error:'Savol topilmadi'},{status:400})
  const correct=body.answers.filter(a=>{const q=map.get(a.id)!;return a.option===q.options[q.answer]}).length,total=body.answers.length,score=Math.round(correct/total*100)
  const xp=score>=90?100:score>=80?80:score>=70?60:score>=60?40:score>=50?25:10
  const now=Date.now(),id=String(auth.user.id),u=auth.user,attempt=crypto.randomUUID()
  const duration=Math.max(0,Math.min(86400,Math.round(Number(body.durationSec)||0)))
  await env.DB.batch([
    env.DB.prepare(`INSERT INTO users(telegram_id,first_name,last_name,username,xp,level,tests_count,total_correct,total_questions,best_score,created_at,updated_at) VALUES(?,?,?,?,?,1,1,?,?,?,?,?)
     ON CONFLICT(telegram_id) DO UPDATE SET first_name=excluded.first_name,last_name=excluded.last_name,username=excluded.username,xp=users.xp+excluded.xp,tests_count=users.tests_count+1,total_correct=users.total_correct+excluded.total_correct,total_questions=users.total_questions+excluded.total_questions,best_score=MAX(users.best_score,excluded.best_score),updated_at=excluded.updated_at`).bind(id,u.first_name??null,u.last_name??null,u.username??null,xp,correct,total,score,now,now),
    env.DB.prepare('UPDATE users SET level=CASE WHEN xp>=5000 THEN 6 WHEN xp>=3000 THEN 5 WHEN xp>=1800 THEN 4 WHEN xp>=1000 THEN 3 WHEN xp>=500 THEN 2 ELSE 1 END WHERE telegram_id=?').bind(id),
    env.DB.prepare('INSERT INTO attempts(id,telegram_id,category_id,topic_id,level,correct,total,score,duration_sec,created_at) VALUES(?,?,?,?,?,?,?,?,?,?)').bind(attempt,id,body.categoryId,null,'mixed',correct,total,score,duration,now)
  ])
  if(body.answers.filter(a=>a.option!==null).length>=10){
    const roles:Record<GroupDirection,RankRole>={'director-exam':'director',school:'director',preschool:'mtt-director',technical:'technical',matematika:'student',english:'student','teacher-math':'teacher'}
    try{await recordEducationActivity(env.DB,await pisaOwner(id,env.TELEGRAM_BOT_TOKEN),now,{role:roles[body.categoryId]})}catch(error){console.error('Education activity recording failed',error)}
  }
  return Response.json({success:true,correct,total,score})
}


/* Hourly Bilim AI channel promotions: explicit channel-admin opt-in only.
 * One fixed destination, no forwarding to subscribers or other chats. */
const BILIM_HOURLY_CHANNEL = '@domlajon1';
async function ensureBilimHourlyChannel(env:Env) {
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS bilim_hourly_channel (
    id INTEGER PRIMARY KEY CHECK(id=1), chat_id TEXT NOT NULL, enabled INTEGER NOT NULL DEFAULT 0,
    last_command_id INTEGER NOT NULL DEFAULT 0, last_hour INTEGER NOT NULL DEFAULT -1,
    last_sent_hour INTEGER NOT NULL DEFAULT -1
  )`).run();
}
async function canPostBilimHourly(env:Env,chatId:number) {
  const chat = await telegramRequest<TelegramChat>(env,'getChat',{chat_id:BILIM_HOURLY_CHANNEL});
  if(!chat || chat.type!=='channel' || chat.id!==chatId || chat.username?.toLowerCase()!==BILIM_HOURLY_CHANNEL.slice(1))return false;
  const bot=await telegramRequest<{id:number}>(env,'getMe');
  if(!bot)return false;
  const member=await telegramRequest<{status:string;can_post_messages?:boolean}>(env,'getChatMember',{chat_id:chatId,user_id:bot.id});
  return member?.status==='administrator' && member.can_post_messages===true;
}
async function bilimChannelUpdate(env:Env,update:TelegramUpdate):Promise<boolean> {
  const post=update.channel_post;
  if(!post || post.chat.type!=='channel')return false;
  // Only real channel posts from this authenticated webhook can opt in.
  if(post.chat.username?.toLowerCase()!==BILIM_HOURLY_CHANNEL.slice(1))return true;
  const command=post.text?.trim().match(/^\/bilim_reklama_(yoq|ochir)(?:@topmenejerbot)?$/i);
  if(!command || !Number.isSafeInteger(post.message_id))return true;
  const enabled=command[1].toLowerCase()==='yoq';
  if(enabled && !await canPostBilimHourly(env,post.chat.id))return true;
  await ensureBilimHourlyChannel(env);
  const changed=await env.DB.prepare(`INSERT INTO bilim_hourly_channel(id,chat_id,enabled,last_command_id)
    VALUES(1,?,?,?) ON CONFLICT(id) DO UPDATE SET
    chat_id=excluded.chat_id,enabled=excluded.enabled,last_command_id=excluded.last_command_id
    WHERE bilim_hourly_channel.chat_id=excluded.chat_id AND excluded.last_command_id>bilim_hourly_channel.last_command_id`)
    .bind(String(post.chat.id),enabled?1:0,post.message_id).run();
  if(changed.meta.changes)await sendMessage(env,post.chat.id,enabled
    ?'✅ Bilim AI soatlik e’lonlari yoqildi. Har soat boshida bitta e’lon. O‘chirish: /bilim_reklama_ochir.'
    :'🔕 Bilim AI soatlik e’lonlari o‘chirildi.');
  return true;
}
async function runBilimHourlyChannel(env:Env,scheduledTime:number) {
  if(!env.TELEGRAM_BOT_TOKEN)return;
  const date=new Date(scheduledTime);
  if(date.getUTCMinutes()!==0)return;
  await ensureBilimHourlyChannel(env);
  const slot=Math.floor(scheduledTime/3600000);
  const row=await env.DB.prepare('SELECT chat_id, enabled, last_hour FROM bilim_hourly_channel WHERE id=1').first<{chat_id:string;enabled:number;last_hour:number}>();
  if(!row?.enabled || row.last_hour>=slot)return;
  const chatId=Number(row.chat_id);
  if(!Number.isSafeInteger(chatId)||!await canPostBilimHourly(env,chatId))return;
  // Atomically claim before sending: uncertain network results are never retried.
  const claim=await env.DB.prepare('UPDATE bilim_hourly_channel SET last_hour=? WHERE id=1 AND chat_id=? AND enabled=1 AND last_hour<?')
    .bind(slot,row.chat_id,slot).run();
  if(!claim.meta.changes)return;
  const [title,body]=DAILY_ANNOUNCEMENTS[((slot%DAILY_ANNOUNCEMENTS.length)+DAILY_ANNOUNCEMENTS.length)%DAILY_ANNOUNCEMENTS.length];
  const text='<b>📚 BILIM AI | '+title+'</b>\n\n'+body+'\n\n✅ Bepul mashqlar va guruh musobaqalari.\n🤖 @topmenejerbot';
  const sent=await sendMessage(env,chatId,text,{inline_keyboard:[
    [{text:'🚀 Botni ochish',url:'https://t.me/topmenejerbot?start=domlajon1'}],
    [{text:'📚 Bilim AI guruhiga qo‘shilish',url:GROUP_URL}],
    [{text:'➕ Botni guruhga qo‘shish',url:GROWTH_GROUP_URL}]
  ]});
  if(sent!==null)await env.DB.prepare('UPDATE bilim_hourly_channel SET last_sent_hour=? WHERE id=1 AND chat_id=? AND last_hour=?').bind(slot,row.chat_id,slot).run();
}

async function processTelegramUpdate(
  env: Env,
  update: TelegramUpdate
) {
  try {
    if(await bilimChannelUpdate(env,update))return;
    if(await groupUpdate(env,update)){
      if(update.poll_answer?.option_ids?.length)await trackBotActivity(env,update.poll_answer.user);
      else if(update.callback_query)await trackBotActivity(env,update.callback_query.from);
      else if(update.message?.text&&!update.message.sender_chat){const command=update.message.text.trim().match(/^\/(start|guruh_test|guruh_sinov|stop|guruh_yordam|reyting|stats|statistika)(?:@(\w+))?(?:\s|$)/i);if(command&&(!command[2]||command[2].toLowerCase()===BOT_USERNAME.toLowerCase()))await trackBotActivity(env,update.message.from);}
      return;
    }
    if(update.message?.chat.type==='private')await trackBotActivity(env,update.message.from);
    else if(update.callback_query?.message?.chat.type==='private')await trackBotActivity(env,update.callback_query.from);
    if (
      update.callback_query
    ) {
      await handleCallback(
        env,
        update.callback_query
      );

      return;
    }

    const message =
      update.message;

    if (!message) {
      return;
    }

    if (
      message.contact
    ) {
      await handleContact(
        env,
        message
      );

      return;
    }

    if (
      message.text
    ) {
      await handleText(
        env,
        message
      );
    }
  } catch (error) {
    console.error(
      "Telegram update error:",
      error
    );
    throw error;
  }
}


/* =========================================================
   CURRICULUM
========================================================= */

function getCurriculumModules(
  date: string
): string[] {
  const start =
    new Date(
      `${CURRICULUM_START_DATE}T00:00:00Z`
    );

  const current =
    new Date(
      `${date}T00:00:00Z`
    );

  const diff =
    Math.floor(
      (
        current.getTime() -
        start.getTime()
      ) /
      (
        24 *
        60 *
        60 *
        1000
      )
    );

  const day =
    diff + 1;

  if (
    day >= 1 &&
    day <= 10
  ) {
    return [
      `m${day}`,
    ];
  }

  if (
    day === 11
  ) {
    return [
      "m1",
      "m2",
      "m3",
    ];
  }

  if (
    day === 12
  ) {
    return [
      "m4",
      "m5",
      "m6",
    ];
  }

  if (
    day === 13
  ) {
    return [
      "m7",
      "m8",
      "m9",
      "m10",
    ];
  }

  if (
    day === 14
  ) {
    return [
      "m1",
      "m2",
      "m3",
      "m4",
      "m5",
    ];
  }

  if (
    day === 15
  ) {
    return [
      "m6",
      "m7",
      "m8",
      "m9",
      "m10",
    ];
  }

  return [
    "m1",
    "m2",
    "m3",
    "m4",
    "m5",
    "m6",
    "m7",
    "m8",
    "m9",
    "m10",
  ];
}


/* =========================================================
   QUESTION HELPERS
========================================================= */

function uniqueQuestions(
  questions: Question[]
): Question[] {
  const map =
    new Map<
      string,
      Question
    >();

  for (
    const question of
    questions
  ) {
    if (
      question?.id &&
      !map.has(
        question.id
      )
    ) {
      map.set(
        question.id,
        question
      );
    }
  }

  return Array.from(
    map.values()
  );
}


function collectQuestions(
  moduleIds: string[]
): Question[] {
  const result:
    Question[] = [];

  for (
    const moduleId of
    moduleIds
  ) {
    const module =
      getModuleById(
        moduleId
      );

    if (!module) {
      continue;
    }

    for (
      const level of
      LEVELS
    ) {
      const questions =
        getTopicQuestions(
          moduleId,
          level
        ) as Question[];

      if (
        Array.isArray(
          questions
        )
      ) {
        result.push(
          ...questions
        );
      }
    }
  }

  return uniqueQuestions(
    result
  );
}


function collectAllAvailableQuestions(): Question[] {
  return collectQuestions([
    ...ALLOWED_MODULES,
  ]);
}


/* =========================================================
   SHUFFLE
========================================================= */

function shuffle<T>(
  array: T[]
): T[] {
  const result =
    [...array];

  for (
    let i =
      result.length - 1;
    i > 0;
    i--
  ) {
    const j =
      Math.floor(
        Math.random() *
        (i + 1)
      );

    [
      result[i],
      result[j],
    ] = [
      result[j],
      result[i],
    ];
  }

  return result;
}


/* =========================================================
   LEVEL FILTER
========================================================= */

function getQuestionsByLevel(
  questions: Question[],
  level: string
): Question[] {
  return questions.filter(
    (question) =>
      String(
        question.level ??
        question.difficulty ??
        question.type ??
        ""
      )
        .toLowerCase() ===
      level.toLowerCase()
  );
}


/* =========================================================
   TODAY'S USED QUESTIONS
========================================================= */

async function getTodayUsedQuestionIds(
  env: Env,
  date: string
): Promise<Set<string>> {
  const rows =
    await env.DB
      .prepare(`
        SELECT cq.question_id
        FROM challenge_questions cq
        INNER JOIN daily_challenges dc
          ON dc.id = cq.challenge_id
        WHERE dc.challenge_date = ?
      `)
      .bind(
        date
      )
      .all<{
        question_id:
          string;
      }>();

  return new Set(
    (rows.results ?? [])
      .map(
        (row) =>
          row.question_id
      )
  );
}


/* =========================================================
   SMART SELECTION
========================================================= */

function takeUnique(
  target: Question[],
  source: Question[],
  count: number
) {
  const used =
    new Set(
      target.map(
        (q) => q.id
      )
    );

  for (
    const question of
    shuffle(source)
  ) {
    if (
      target.length >=
      count
    ) {
      break;
    }

    if (
      !used.has(
        question.id
      )
    ) {
      target.push(
        question
      );

      used.add(
        question.id
      );
    }
  }
}


function selectChallengeQuestions(
  primaryPool: Question[],
  fallbackPool: Question[],
  usedToday: Set<string>
): Question[] {
  /*
   * Avval bugun ishlatilmagan savollar.
   */
  const freshPrimary =
    primaryPool.filter(
      (question) =>
        !usedToday.has(
          question.id
        )
    );

  const freshFallback =
    fallbackPool.filter(
      (question) =>
        !usedToday.has(
          question.id
        )
    );

  /*
   * LEVEL BALANCE
   *
   * 5 easy
   * 10 medium
   * 7 hard
   * 3 case
   */

  const selected:
    Question[] = [];

  const easy =
    getQuestionsByLevel(
      freshPrimary,
      "easy"
    );

  const medium =
    getQuestionsByLevel(
      freshPrimary,
      "medium"
    );

  const hard =
    getQuestionsByLevel(
      freshPrimary,
      "hard"
    );

  const cases =
    getQuestionsByLevel(
      freshPrimary,
      "case"
    );

  takeUnique(
    selected,
    easy,
    5
  );

  takeUnique(
    selected,
    medium,
    15
  );

  takeUnique(
    selected,
    hard,
    22
  );

  takeUnique(
    selected,
    cases,
    25
  );

  /*
   * Agar primary curriculum ichida
   * kerakli level yetishmasa,
   * barcha mavjud savollardan to‘ldiramiz.
   */
  if (
    selected.length <
    QUESTIONS_PER_CHALLENGE
  ) {
    const remainingFresh =
      freshFallback.filter(
        (question) =>
          !selected.some(
            (selectedQuestion) =>
              selectedQuestion.id ===
              question.id
          )
      );

    takeUnique(
      selected,
      remainingFresh,
      QUESTIONS_PER_CHALLENGE
    );
  }

  /*
   * Agar bugungi yangi savollar tugasa,
   * mavjud barcha savollardan takrorlashga
   * ruxsat beramiz.
   */
  if (
    selected.length <
    QUESTIONS_PER_CHALLENGE
  ) {
    const allRemaining =
      fallbackPool.filter(
        (question) =>
          !selected.some(
            (selectedQuestion) =>
              selectedQuestion.id ===
              question.id
          )
      );

    takeUnique(
      selected,
      allRemaining,
      QUESTIONS_PER_CHALLENGE
    );
  }

  return shuffle(
    selected.slice(
      0,
      QUESTIONS_PER_CHALLENGE
    )
  );
}


/* =========================================================
   CHALLENGE ID
========================================================= */

function challengeId(
  date: string,
  hour: number
) {
  return (
    `daily-${date}-${String(
      hour
    ).padStart(2, "0")}`
  );
}


/* =========================================================
   CREATE HOURLY CHALLENGE
========================================================= */

async function createHourlyChallenge(
  env: Env,
  date: string,
  hour: number
) {
  await ensureChallengeTables(
    env
  );

  const id =
    challengeId(
      date,
      hour
    );

  /*
   * ID orqali duplicate challenge
   * yaratishning oldini olamiz.
   */
  const existing =
    await env.DB
      .prepare(`
        SELECT *
        FROM daily_challenges
        WHERE id = ?
        LIMIT 1
      `)
      .bind(
        id
      )
      .first<ChallengeRow>();

  if (existing) {
    return {
      created:
        false,

      id:
        existing.id,

      date:
        existing.challenge_date,

      hour:
        existing.hour,

      startAt:
        existing.start_at,

      endAt:
        existing.end_at,

      modules:
        getCurriculumModules(
          date
        ),

      questionCount:
        await getChallengeQuestionCount(
          env,
          id
        ),
    };
  }

  const modules =
    getCurriculumModules(
      date
    );

  let primaryPool =
    collectQuestions(
      modules
    );

  const fallbackPool =
    collectAllAvailableQuestions();

  /*
   * Agar kunning curriculum modullarida
   * savollar kam bo‘lsa, barcha mavjud
   * real savollardan foydalanamiz.
   */
  if (
    primaryPool.length <
    QUESTIONS_PER_CHALLENGE
  ) {
    primaryPool =
      uniqueQuestions([
        ...primaryPool,
        ...fallbackPool,
      ]);
  }

  const usedToday =
    await getTodayUsedQuestionIds(
      env,
      date
    );

  const selected =
    selectChallengeQuestions(
      primaryPool,
      fallbackPool,
      usedToday
    );

  if (
    selected.length <
    QUESTIONS_PER_CHALLENGE
  ) {
    console.error(
      "Savollar yetarli emas:",
      {
        date,
        hour,
        selected:
          selected.length,
        available:
          fallbackPool.length,
      }
    );

    return null;
  }

  const now =
    Date.now();

  const endAt =
    now +
    CHALLENGE_DURATION_SEC *
      1000;

  await env.DB
    .prepare(`
      INSERT INTO daily_challenges
      (
        id,
        challenge_date,
        hour,
        start_at,
        end_at,
        status
      )
      VALUES (?, ?, ?, ?, ?, ?)
    `)
    .bind(
      id,
      date,
      hour,
      now,
      endAt,
      "active"
    )
    .run();

  for (
    let index = 0;
    index <
      selected.length;
    index++
  ) {
    await env.DB
      .prepare(`
        INSERT INTO challenge_questions
        (
          challenge_id,
          question_index,
          question_id
        )
        VALUES (?, ?, ?)
      `)
      .bind(
        id,
        index,
        selected[index].id
      )
      .run();
  }

  return {
    created:
      true,

    id,

    date,

    hour,

    startAt:
      now,

    endAt,

    modules,

    questionCount:
      selected.length,
  };
}


/* =========================================================
   CHALLENGE QUESTION COUNT
========================================================= */

async function getChallengeQuestionCount(
  env: Env,
  challengeIdValue: string
): Promise<number> {
  const row =
    await env.DB
      .prepare(`
        SELECT COUNT(*) AS count
        FROM challenge_questions
        WHERE challenge_id = ?
      `)
      .bind(
        challengeIdValue
      )
      .first<{
        count: number;
      }>();

  return Number(
    row?.count ?? 0
  );
}


/* =========================================================
   FIND QUESTION
========================================================= */

function findQuestionById(
  questionId: string
): Question | null {
  for (
    const moduleId of
    ALLOWED_MODULES
  ) {
    for (
      const level of
      LEVELS
    ) {
      const questions =
        getTopicQuestions(
          moduleId,
          level
        ) as Question[];

      if (
        !Array.isArray(
          questions
        )
      ) {
        continue;
      }

      const found =
        questions.find(
          (question) =>
            question.id ===
            questionId
        );

      if (found) {
        return found;
      }
    }
  }

  return null;
}


/* =========================================================
   SAFE QUESTION
========================================================= */

/*
 * MUHIM:
 *
 * Correct answer Mini App'ga yuborilmaydi.
 *
 * Aks holda foydalanuvchi browser devtools
 * orqali javoblarni ko‘rishi mumkin.
 */
function sanitizeQuestion(
  question: Question
) {
  const {
    answer,
    correctAnswer,
    explanation,
    ...safe
  } = question;

  return safe;
}


/* =========================================================
   SEND HOURLY CHALLENGE
========================================================= */

async function sendHourlyChallenge(
  env: Env,
  challenge: {
    id: string;
    date: string;
    hour: number;
    startAt: number;
    endAt: number;
    modules: string[];
    questionCount: number;
  }
) {
  const startAppLink =
    getMiniAppStartLink(
      `challenge=${challenge.id}`
    );

  const text =
`
<b>🔥 MENEJERLIK DAILY CHALLENGE</b>

📅 Sana: <b>${challenge.date}</b>
⏰ Challenge: <b>${String(challenge.hour).padStart(2, "0")}:00</b>

━━━━━━━━━━━━━━━━━━

📝 Savollar: <b>${challenge.questionCount} ta</b>
⏱ Vaqt: <b>50 daqiqa</b>
⭐ Har to‘g‘ri javob: <b>2 ball</b>
🏆 Maksimal natija: <b>50 ball</b>

📚 Yo‘nalish:
<b>${challenge.modules.join(" • ")}</b>

━━━━━━━━━━━━━━━━━━

🚀 <b>Bilimingizni sinab ko‘ring!</b>

Testni boshlash uchun tugmani bosing.
`.trim();

  await sendMessage(
    env,
    getGroupChatId(env),
    text,
    {
      inline_keyboard: [
        [
          {
            text:
              "🚀 TESTNI BOSHLASH",

            /*
             * MUHIM:
             * web_app EMAS.
             * Main Mini App startapp.
             */
            url:
              startAppLink,
          },
        ],
      ],
    }
  );
}


/* =========================================================
   TELEGRAM INIT DATA — HMAC
========================================================= */

function bytesToHex(
  bytes: Uint8Array
): string {
  return Array.from(
    bytes
  )
    .map(
      (byte) =>
        byte
          .toString(16)
          .padStart(2, "0")
    )
    .join("");
}


function hexToBytes(
  hex: string
): Uint8Array {
  const bytes =
    new Uint8Array(
      hex.length / 2
    );

  for (
    let i = 0;
    i < bytes.length;
    i++
  ) {
    bytes[i] =
      parseInt(
        hex.slice(
          i * 2,
          i * 2 + 2
        ),
        16
      );
  }

  return bytes;
}


async function hmacSha256(
  key: Uint8Array,
  data: string
): Promise<Uint8Array> {
  const cryptoKey =
    await crypto.subtle.importKey(
      "raw",
      key,
      {
        name:
          "HMAC",

        hash:
          "SHA-256",
      },
      false,
      ["sign"]
    );

  const signature =
    await crypto.subtle.sign(
      "HMAC",
      cryptoKey,
      new TextEncoder().encode(
        data
      )
    );

  return new Uint8Array(
    signature
  );
}


async function validateTelegramInitData(
  initData: string,
  botToken: string
): Promise<TelegramUser | null> {
  if (
    !initData ||
    !botToken
  ) {
    return null;
  }

  try {
    const params =
      new URLSearchParams(
        initData
      );

    const receivedHash =
      params.get(
        "hash"
      );

    if (
      !receivedHash
    ) {
      return null;
    }

    params.delete(
      "hash"
    );

    const authDate =
      Number(
        params.get(
          "auth_date"
        ) ?? 0
      );

    if (
      !authDate
    ) {
      return null;
    }

    const now =
      Math.floor(
        Date.now() /
        1000
      );

    /*
     * 24 soatlik initData.
     */
    if (
      Math.abs(
        now - authDate
      ) >
      TELEGRAM_INIT_DATA_MAX_AGE
    ) {
      return null;
    }

    const dataCheckString =
      Array.from(
        params.entries()
      )
        .sort(
          ([a], [b]) =>
            a.localeCompare(b)
        )
        .map(
          ([key, value]) =>
            `${key}=${value}`
        )
        .join("\n");

    /*
     * Telegram WebApp verification:
     *
     * secret_key =
     * HMAC_SHA256(
     *   "WebAppData",
     *   bot_token
     * )
     *
     * hash =
     * HMAC_SHA256(
     *   secret_key,
     *   data_check_string
     * )
     */

    const secretKey =
      await hmacSha256(
        new TextEncoder().encode(
          "WebAppData"
        ),
        botToken
      );

    const calculated =
      await hmacSha256(
        secretKey,
        dataCheckString
      );

    const calculatedHex =
      bytesToHex(
        calculated
      );

    if (
      calculatedHex
        .toLowerCase() !==
      receivedHash
        .toLowerCase()
    ) {
      return null;
    }

    const userRaw =
      params.get(
        "user"
      );

    if (
      !userRaw
    ) {
      return null;
    }

    const user =
      JSON.parse(
        userRaw
      ) as TelegramUser;

    if (
      !user?.id
    ) {
      return null;
    }

    return user;
  } catch (error) {
    console.error(
      "Telegram initData validation error:",
      error
    );

    return null;
  }
}


/* =========================================================
   GET INIT DATA FROM REQUEST
========================================================= */

function getInitData(
  request: Request
): string | null {
  return (
    request.headers.get(
      "X-Telegram-Init-Data"
    ) ||
    request.headers.get(
      "X-Telegram-WebApp-Data"
    ) ||
    null
  );
}


/* =========================================================
   AUTHENTICATE MINI APP USER
========================================================= */

async function authenticateMiniAppUser(
  request: Request,
  env: Env
): Promise<{
  user: TelegramUser;
  access: Awaited<
    ReturnType<
      typeof getAccessStatus
    >
  >;
} | null> {
  const initData =
    getInitData(
      request
    );

  if (
    !initData
  ) {
    return null;
  }

  const user =
    await validateTelegramInitData(
      initData,
      env.TELEGRAM_BOT_TOKEN
    );

  if (
    !user
  ) {
    return null;
  }

  await ensureAccessTables(
    env
  );

  const access =
    await getAccessStatus(
      env,
      user.id
    );

  await trackBotActivity(env,user);
  return {
    user,
    access,
  };
}


/* =========================================================
   ACCESS API
========================================================= */

async function accessApi(
  request: Request,
  env: Env
) {
  const authenticated =
    await authenticateMiniAppUser(
      request,
      env
    );

  if (
    !authenticated
  ) {
    return corsJson(
      request,
      {
        ok:
          false,

        error:
          "Telegram initData noto‘g‘ri yoki eskirgan.",
      },
      401
    );
  }

  return corsJson(
    request,
    {
      ok:
        true,

      user:
        authenticated.user,

      access:
        authenticated.access,
    }
  );
}


/* =========================================================
   CHALLENGE API
========================================================= */

async function challengeApi(
  request: Request,
  env: Env,
  url: URL
) {
  const authenticated =
    await authenticateMiniAppUser(
      request,
      env
    );

  if (
    !authenticated
  ) {
    return corsJson(
      request,
      {
        ok:
          false,

        error:
          "Telegram foydalanuvchisi tasdiqlanmadi.",
      },
      401
    );
  }

  if (
    !authenticated.access.access
  ) {
    return corsJson(
      request,
      {
        ok:
          false,

        error:
          "Sizda testlarga kirish huquqi mavjud emas.",
      },
      403
    );
  }

  const id =
    url.searchParams.get(
      "id"
    );

  if (
    !id
  ) {
    return corsJson(
      request,
      {
        ok:
          false,

        error:
          "challenge id required",
      },
      400
    );
  }

  await ensureChallengeTables(
    env
  );

  const challenge =
    await env.DB
      .prepare(`
        SELECT *
        FROM daily_challenges
        WHERE id = ?
        LIMIT 1
      `)
      .bind(
        id
      )
      .first<ChallengeRow>();

  if (
    !challenge
  ) {
    return corsJson(
      request,
      {
        ok:
          false,

        error:
          "Challenge topilmadi",
      },
      404
    );
  }

  const now =
    Date.now();

  /*
   * Challenge vaqti tugagan bo‘lsa
   * yangi test boshlanmaydi.
   */
  if (
    now >
    challenge.end_at
  ) {
    return corsJson(
      request,
      {
        ok:
          false,

        error:
          "Bu challenge vaqti tugagan.",
      },
      410
    );
  }

  const rows =
    await env.DB
      .prepare(`
        SELECT
          challenge_id,
          question_index,
          question_id
        FROM challenge_questions
        WHERE challenge_id = ?
        ORDER BY question_index ASC
      `)
      .bind(
        id
      )
      .all<ChallengeQuestionRow>();

  const questions =
    (rows.results ?? [])
      .map(
        (row) =>
          findQuestionById(
            row.question_id
          )
      )
      .filter(
        (
          question
        ): question is Question =>
          Boolean(
            question
          )
      )
      .map(
        sanitizeQuestion
      );

  return corsJson(
    request,
    {
      ok:
        true,

      user:
        {
          id:
            authenticated.user.id,

          first_name:
            authenticated.user.first_name,

          last_name:
            authenticated.user.last_name,

          username:
            authenticated.user.username,
        },

      challenge: {
        id:
          challenge.id,

        date:
          challenge.challenge_date,

        hour:
          challenge.hour,

        startAt:
          challenge.start_at,

        endAt:
          challenge.end_at,

        durationSeconds:
          CHALLENGE_DURATION_SEC,

        questionCount:
          questions.length,

        pointsPerCorrect:
          POINTS_PER_CORRECT,

        maxScore:
          MAX_CHALLENGE_SCORE,
      },

      questions,
    }
  );
}


/* =========================================================
   ANSWER INDEX
========================================================= */

function getCorrectAnswerIndex(
  question: Question
): number | null {
  const candidate =
    question.correctAnswer ??
    question.answer;

  if (
    typeof candidate ===
    "number"
  ) {
    return candidate;
  }

  if (
    typeof candidate ===
    "string"
  ) {
    const value =
      Number(
        candidate
      );

    if (
      Number.isInteger(
        value
      )
    ) {
      return value;
    }
  }

  return null;
}


/* =========================================================
   RESULT REQUEST TYPE
========================================================= */

interface ChallengeResultBody {
  challengeId: string;

  answers:
    Record<
      string,
      unknown
    >;

  durationSeconds?:
    number;
}


/* =========================================================
   CHALLENGE RESULT API
========================================================= */

async function challengeResultApi(
  request: Request,
  env: Env
) {
  const authenticated =
    await authenticateMiniAppUser(
      request,
      env
    );

  if (
    !authenticated
  ) {
    return corsJson(
      request,
      {
        ok:
          false,

        error:
          "Telegram initData noto‘g‘ri yoki eskirgan.",
      },
      401
    );
  }

  if (
    !authenticated.access.access
  ) {
    return corsJson(
      request,
      {
        ok:
          false,

        error:
          "Sizda testlarga kirish huquqi mavjud emas.",
      },
      403
    );
  }

  let body:
    ChallengeResultBody;

  try {
    body =
      await request.json() as
        ChallengeResultBody;
  } catch {
    return corsJson(
      request,
      {
        ok:
          false,

        error:
          "JSON noto‘g‘ri.",
      },
      400
    );
  }

  const challengeIdValue =
    String(
      body.challengeId ??
      ""
    );

  if (
    !challengeIdValue
  ) {
    return corsJson(
      request,
      {
        ok:
          false,

        error:
          "challengeId required",
      },
      400
    );
  }

  if (
    !body.answers ||
    typeof body.answers !==
      "object"
  ) {
    return corsJson(
      request,
      {
        ok:
          false,

        error:
          "answers required",
      },
      400
    );
  }

  await ensureChallengeTables(
    env
  );

  const challenge =
    await env.DB
      .prepare(`
        SELECT *
        FROM daily_challenges
        WHERE id = ?
        LIMIT 1
      `)
      .bind(
        challengeIdValue
      )
      .first<ChallengeRow>();

  if (
    !challenge
  ) {
    return corsJson(
      request,
      {
        ok:
          false,

        error:
          "Challenge topilmadi.",
      },
      404
    );
  }

  const now =
    Date.now();

  if (
    now >
    challenge.end_at
  ) {
    return corsJson(
      request,
      {
        ok:
          false,

        error:
          "Challenge vaqti tugagan.",
      },
      410
    );
  }

  /*
   * Bir foydalanuvchi bir challenge'ni
   * faqat bir marta topshiradi.
   */
  const existing =
    await env.DB
      .prepare(`
        SELECT *
        FROM challenge_participants
        WHERE challenge_id = ?
          AND telegram_id = ?
        LIMIT 1
      `)
      .bind(
        challengeIdValue,
        authenticated.user.id
      )
      .first<ChallengeParticipantRow>();

  if (
    existing
  ) {
    return corsJson(
      request,
      {
        ok:
          true,

        alreadySubmitted:
          true,

        result:
          {
            score:
              existing.score,

            correctAnswers:
              existing.correct_answers,

            totalQuestions:
              existing.total_questions,

            durationSeconds:
              existing.duration_seconds,

            submittedAt:
              existing.submitted_at,
          },
      }
    );
  }

  const questionRows =
    await env.DB
      .prepare(`
        SELECT
          question_index,
          question_id
        FROM challenge_questions
        WHERE challenge_id = ?
        ORDER BY question_index ASC
      `)
      .bind(
        challengeIdValue
      )
      .all<{
        question_index:
          number;

        question_id:
          string;
      }>();

  const challengeQuestions =
    (questionRows.results ?? [])
      .map(
        (row) => {
          const question =
            findQuestionById(
              row.question_id
            );

          return {
            row,
            question,
          };
        }
      )
      .filter(
        (
          item
        ): item is {
          row: {
            question_index:
              number;

            question_id:
              string;
          };

          question:
            Question;
        } =>
          Boolean(
            item.question
          )
      );

  let correctAnswers =
    0;

  for (
    const item of
    challengeQuestions
  ) {
    const submitted =
      body.answers[
        item.row.question_id
      ];

    const submittedIndex =
      typeof submitted ===
      "number"
        ? submitted
        : Number(
            submitted
          );

    const correctIndex =
      getCorrectAnswerIndex(
        item.question
      );

    if (
      Number.isInteger(
        submittedIndex
      ) &&
      correctIndex !==
        null &&
      submittedIndex ===
        correctIndex
    ) {
      correctAnswers++;
    }
  }

  const totalQuestions =
    challengeQuestions.length;

  const score =
    correctAnswers *
    POINTS_PER_CORRECT;

  let durationSeconds =
    Number(
      body.durationSeconds ??
      0
    );

  if (
    !Number.isFinite(
      durationSeconds
    ) ||
    durationSeconds < 0
  ) {
    durationSeconds =
      0;
  }

  durationSeconds =
    Math.min(
      Math.floor(
        durationSeconds
      ),
      CHALLENGE_DURATION_SEC
    );

  const submittedAt =
    Date.now();

  await env.DB
    .prepare(`
      INSERT INTO challenge_participants
      (
        challenge_id,
        challenge_date,
        telegram_id,
        score,
        correct_answers,
        total_questions,
        duration_seconds,
        submitted_at
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `)
    .bind(
      challengeIdValue,

      challenge.challenge_date,

      authenticated.user.id,

      score,

      correctAnswers,

      totalQuestions,

      durationSeconds,

      submittedAt
    )
    .run();

  return corsJson(
    request,
    {
      ok:
        true,

      alreadySubmitted:
        false,

      result:
        {
          challengeId:
            challengeIdValue,

          score,

          correctAnswers,

          totalQuestions,

          percentage:
            totalQuestions > 0
              ? Math.round(
                  (
                    correctAnswers /
                    totalQuestions
                  ) *
                  100
                )
              : 0,

          durationSeconds,

          maxScore:
            MAX_CHALLENGE_SCORE,

          submittedAt,
        },
    }
  );
}


/* =========================================================
   DAILY RESULTS
========================================================= */

async function sendDailyResults(
  env: Env,
  date: string
) {
  await ensureChallengeTables(
    env
  );

  const rows =
    await env.DB
      .prepare(`
        SELECT
          cp.telegram_id,
          cp.score,
          cp.correct_answers,
          cp.total_questions,
          bu.first_name,
          bu.last_name,
          bu.username
        FROM challenge_participants cp
        LEFT JOIN bot_users bu
          ON bu.telegram_id =
             cp.telegram_id
        WHERE cp.challenge_date = ?
        ORDER BY
          cp.score DESC,
          cp.correct_answers DESC,
          cp.duration_seconds ASC
        LIMIT 10
      `)
      .bind(
        date
      )
      .all<{
        telegram_id:
          number;

        score:
          number;

        correct_answers:
          number;

        total_questions:
          number;

        first_name:
          string | null;

        last_name:
          string | null;

        username:
          string | null;
      }>();

  const results =
    rows.results ?? [];

  let text =
`
<b>🏆 MENEJERLIK DAILY — KUNLIK REYTING</b>

📅 ${date}

━━━━━━━━━━━━━━━━━━
`;

  if (
    !results.length
  ) {
    text +=
      "\nBugun hali natijalar mavjud emas.";
  } else {
    results.forEach(
      (
        row,
        index
      ) => {
        const name =
          row.first_name ??
          row.username ??
          `User ${row.telegram_id}`;

        const medal =
          index === 0
            ? "🥇"
            : index === 1
            ? "🥈"
            : index === 2
            ? "🥉"
            : `${index + 1}.`;

        text +=
          `\n${medal} <b>${name}</b> — ${row.score} ball (${row.correct_answers}/${row.total_questions})`;
      }
    );
  }

  text +=
`
━━━━━━━━━━━━━━━━━━

📊 Bugungi challenge natijalari.

🎯 Ertangi challenge'da yana ko‘rishamiz!
`;

  await sendMessage(
    env,
    getGroupChatId(env),
    text.trim()
  );
}


/* =========================================================
   CLOSE OLD CHALLENGES
========================================================= */

async function closeExpiredChallenges(
  env: Env
) {
  await env.DB
    .prepare(`
      UPDATE daily_challenges
      SET status = 'closed'
      WHERE status = 'active'
        AND end_at < ?
    `)
    .bind(
      Date.now()
    )
    .run();
}


/* =========================================================
   HEALTH
========================================================= */

/* Telegram webhook self-repair: only from scheduled events, no public setup endpoint. */
const WEBHOOK_REPAIR_CRON = "*/2 * * * *";
const WEBHOOK_TARGET = WORKER_URL + WEBHOOK_PATH;

async function webhookDigest(value: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, "0")).join("");
}

async function expectedWebhookSecret(env: Env): Promise<string | null> {
  if (!env.TELEGRAM_BOT_TOKEN) return null;
  const configured = env.TELEGRAM_WEBHOOK_SECRET;
  if (configured) return /^[A-Za-z0-9_-]{1,256}$/.test(configured) ? configured : null;
  return webhookDigest("menejerlik-webhook-v1:" + env.TELEGRAM_BOT_TOKEN);
}

type WebhookState = { status: string; fingerprint: string | null; checked_at: number; pending_updates: number };
async function ensureWebhookState(env: Env) {
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS telegram_webhook_state (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    status TEXT NOT NULL,
    fingerprint TEXT,
    checked_at INTEGER NOT NULL,
    pending_updates INTEGER NOT NULL DEFAULT 0
  )`).run();
}
async function saveWebhookState(env: Env, status: string, fingerprint: string | null, pending = 0) {
  await env.DB.prepare(`INSERT INTO telegram_webhook_state (id,status,fingerprint,checked_at,pending_updates)
    VALUES (1,?,?,?,?) ON CONFLICT(id) DO UPDATE SET status=excluded.status,
      fingerprint=excluded.fingerprint, checked_at=excluded.checked_at, pending_updates=excluded.pending_updates`)
    .bind(status, fingerprint, Date.now(), pending).run();
}
async function readWebhookHealth(env: Env) {
  try {
    const state = await env.DB.prepare("SELECT status,checked_at,pending_updates FROM telegram_webhook_state WHERE id=1").first<Omit<WebhookState,"fingerprint">>();
    return state ? {status:state.status,checkedAt:new Date(state.checked_at).toISOString(),pendingUpdates:state.pending_updates} : {status:"waiting_for_schedule"};
  } catch { return {status:"waiting_for_schedule"}; }
}

// Register group-scoped commands without changing private-chat commands.
async function ensureGroupBotCommands(env:Env){
  const memberCommands=[{command:'guruh_yordam',description:'Test qoidalari (administrator orqali)'}]
  const adminCommands=[
    {command:'start',description:'Test yo‘nalishi, sinf va fanlarni tanlash'},
    {command:'guruh_sinov',description:'Saqlangan testni boshlash'},
    {command:'reyting',description:'Yo‘nalishlar bo‘yicha guruh reytingi'},
    {command:'stop',description:'Joriy testni to‘xtatish'},
    {command:'guruh_test',description:'Test sozlamalari'},
    {command:'elon_yoq',description:'Kunlik e’lonlarni yoqish'},
    {command:'elon_ochir',description:'Kunlik e’lonlarni o‘chirish'},
    {command:'avto_yoq',description:'Avtomatik testni yoqish'},
    {command:'avto_ochir',description:'Avtomatik testni o‘chirish'},
    {command:'jim',description:'Jim rejim'}
  ]
  for(const type of ['all_group_chats','all_chat_administrators']){
    const scope={type}
    const commands=type==='all_chat_administrators'?[...adminCommands,...memberCommands]:memberCommands
    if(await telegramRequest<boolean>(env,'setMyCommands',{scope,commands})!==true)return false
  }
  const scope={type:'all_private_chats'}
  const privateCommands=[{command:'start',description:'Botni ochish'},{command:'imkoniyatlar',description:'Bilim AI xizmatlari'},{command:'reja',description:'Shaxsiy tayyorgarlik rejasi'},{command:'natijalar',description:'Shaxsiy test natijalari'},{command:'sertifikatlar',description:'Sertifikatlarim va PDF'},{command:'menu',description:'Asosiy menyu'},{command:'cancel',description:'Sertifikat anketasini bekor qilish'},{command:'guruh',description:'Guruhga qo‘shish va bepul test musobaqasi'},{command:'ref',description:'Botni do‘stlarga ulashish'},{command:'stats',description:'Faol foydalanuvchilar statistikasi'},{command:'elon',description:'Kunlik musobaqa e’lonlari obunasi'},{command:'olimpiada',description:'Haftalik onlayn olimpiada'},{command:'sertifikat',description:'Sertifikatni olish va profilni to‘ldirish'},{command:'help',description:'Yordam'},{command:'taqdimot',description:'Taqdimot studiyasi'},{command:'testlar',description:'Test yo‘nalishlarini tanlash'},{command:'test',description:'Dasturga kirish'},{command:'status',description:'Kirish holati'}]
  const existing=await telegramRequest<{command:string;description:string}[]>(env,'getMyCommands',{scope})
  if(!existing)return false
  const names=new Set(privateCommands.map(c=>c.command))
  return await telegramRequest<boolean>(env,'setMyCommands',{scope,commands:[...privateCommands,...existing.filter(c=>!names.has(c.command))]})===true
}
async function repairTelegramWebhook(env: Env, _onDemand = false) {
  await ensureWebhookState(env);
  // One shared D1 lease across cron and startup requests; never accept a caller-supplied URL or secret.
  // The configuration may have changed after deployment; verify through the shared lease.
  const now = Date.now();
  const lease = await env.DB.prepare(`INSERT INTO telegram_webhook_state (id,status,fingerprint,checked_at,pending_updates)
    VALUES (1,'checking',NULL,?,0)
    ON CONFLICT(id) DO UPDATE SET checked_at=excluded.checked_at
    WHERE telegram_webhook_state.checked_at < ?`).bind(now,now-90000).run();
  if (lease.meta.changes !== 1) return;
  if (!env.TELEGRAM_BOT_TOKEN) { await saveWebhookState(env,"token_missing",null); return; }
  const secret = await expectedWebhookSecret(env);
  if (!secret) { await saveWebhookState(env,"invalid_webhook_secret",null); return; }
  const bot = await telegramRequest<{username?:string}>(env,"getMe");
  if (!bot) { await saveWebhookState(env,"token_or_telegram_api_error",null); return; }
  if (bot.username?.toLowerCase() !== BOT_USERNAME.toLowerCase()) {
    await saveWebhookState(env,"wrong_bot_token",null); return;
  }
  const fingerprint = await webhookDigest("menejerlik-webhook-config-v16-presentation-studio:" + secret + ":" + WEBHOOK_TARGET + ":" + env.TELEGRAM_BOT_TOKEN);
  const previous = await env.DB.prepare("SELECT * FROM telegram_webhook_state WHERE id=1").first<WebhookState>();
  const info = await telegramRequest<{url:string;pending_update_count:number;last_error_date?:number;last_error_message?:string;allowed_updates?:string[]}>(env,"getWebhookInfo");
  if (!info) { await saveWebhookState(env,"webhook_info_error",null); return; }
  const needsUpdates = !info.allowed_updates?.includes("channel_post") || !info.allowed_updates?.includes("message") || !info.allowed_updates?.includes("callback_query") || !info.allowed_updates?.includes("my_chat_member") || !info.allowed_updates?.includes("poll") || !info.allowed_updates?.includes("poll_answer");
  const recentUnauthorized = Boolean(info.last_error_date && info.last_error_date * 1000 > Date.now()-600000 && /401|403|unauthorized|forbidden/i.test(info.last_error_message??""));
  if (info.url !== WEBHOOK_TARGET || previous?.fingerprint !== fingerprint || needsUpdates || recentUnauthorized) {
    const installed = await telegramRequest<boolean>(env,"setWebhook",{
      url:WEBHOOK_TARGET,
      secret_token:secret,
      allowed_updates:["message","callback_query","my_chat_member","poll","poll_answer","channel_post"],
      drop_pending_updates:false
    });
    if (installed !== true) { await saveWebhookState(env,"webhook_setup_error",null,info.pending_update_count); return; }
  }
  const verified = await telegramRequest<{url:string;pending_update_count:number}>(env,"getWebhookInfo");
  if(verified?.url===WEBHOOK_TARGET&&previous?.fingerprint!==fingerprint&&!await ensureGroupBotCommands(env)){
    await saveWebhookState(env,"group_commands_setup_error",null,verified.pending_update_count);return;
  }
  await saveWebhookState(env,verified?.url===WEBHOOK_TARGET?"ready":"webhook_verification_error",verified?.url===WEBHOOK_TARGET?fingerprint:null,verified?.pending_update_count??0);
}

async function groupClockHealth(env:Env){
  const binding=env.GROUP_QUIZ_CLOCK
  let reachable=false
  if(binding){
    try{
      const probe=binding.get(binding.idFromName('health-probe'))
      reachable=(await probe.fetch('https://group-quiz-clock.internal/health')).ok
    }catch(error){console.error('Group quiz clock health check failed',error)}
  }
  return {configured:Boolean(binding),reachable,countdownSeconds:1,questionSeconds:60,idlePauseSeconds:60,nativeQuiz:true}
}
async function healthResponse(
  env: Env
) {
  const tashkent =
    getTashkentParts();

  // Self-heal before reporting health, even while the new cron trigger propagates.
  let repairFailed = false;
  try { await repairTelegramWebhook(env, true); } catch { repairFailed = true; }

  // Public aggregates only: the same counts already available in the bot's /stats command.
  // Do not expose user identifiers, provider URLs, keys, or database errors.
  let growth: Awaited<ReturnType<typeof botStatistics>> | null = null;
  let databaseReachable = false;
  try { await env.DB.prepare('SELECT 1 AS ok').first(); databaseReachable = true; } catch {}
  if(databaseReachable){
    try { await ensureAccessTables(env); growth = await botStatistics(env); } catch {}
  }

  return json({
    ok:
      databaseReachable,

    growth: growth === null ? null : {...growth,weeklyGoal:GROWTH_GOAL},
    announcements: await announcementHealth(env),
    databaseReachable,
    ai: {providerConfigured:aiConfigured(env),sharedRouteConfigured:aiSharedReady(env),dailyGenerationConfigured:aiDailyConfigured(env),workersBindingAvailable:typeof env.AI?.run==='function',workersFreeConfirmed:env.AI_WORKERS_FREE_CONFIRMED==='true'},

    service:
      "menejerlik-worker",

    bot:
      BOT_NAME,

    botUsername:
      `@${BOT_USERNAME}`,

    worker:
      WORKER_URL,

    miniApp:
      MINI_APP_URL,

    webhookPaths: [
      "/",
      WEBHOOK_PATH,
    ],

    telegramConfigured:
      Boolean(
        env.TELEGRAM_BOT_TOKEN
      ),

    databaseConfigured:
      Boolean(
        env.DB
      ),
    telegramWebhook: repairFailed ? {status:"repair_internal_error"} : await readWebhookHealth(env),

    group:
      GROUP_USERNAME,

    groupUrl:
      GROUP_URL,

    access: {
      requiredReferrals: 0,
      phoneRequired: true,
      groupRequired: false,
      free: true,
    },

    cron:
      "* * * * *",
    groupQuizClock: await groupClockHealth(env),

    challenge: {
      startHour:
        DAILY_START_HOUR,

      endHour:
        DAILY_END_HOUR,

      resultsHour:
        DAILY_RESULTS_HOUR,

      questions:
        QUESTIONS_PER_CHALLENGE,

      durationMinutes:
        CHALLENGE_DURATION_SEC /
        60,

      pointsPerCorrect:
        POINTS_PER_CORRECT,

      maxScore:
        MAX_CHALLENGE_SCORE,
    },

    curriculum:
      getCurriculumModules(
        tashkent.date
      ),

    tashkentTime:
      tashkent,
  });
}


/* =========================================================
   TELEGRAM WEBHOOK
========================================================= */

async function telegramWebhook(
  request: Request,
  env: Env
): Promise<Response> {
  const secret = await expectedWebhookSecret(env);
  if (!secret || request.headers.get("x-telegram-bot-api-secret-token") !== secret) {
    return json({ ok: false }, 401);
  }
  try {
    const update = await request.json().catch(()=>null) as TelegramUpdate | null;
    if(!update || typeof update !== 'object')return json({ok:false},400);
    const delivery = await processDelivery(env.DB, update.update_id, ()=>processTelegramUpdate(env,update));
    if(delivery==='invalid')return json({ok:false},400);
    if(delivery==='busy')return json({ok:false},503);
    return json({ok:true});
  } catch (error) {
    console.error(
      "Webhook error:",
      error
    );

    return json({ ok: false }, 500);
  }
}


/* =========================================================
   SCHEDULED
========================================================= */

async function scheduledHandler(
  env: Env
) {
  const time =
    getTashkentParts();

  const {
    date,
    hour,
    minute,
  } = time;

  await ensureAccessTables(
    env
  );

  await ensureChallengeTables(
    env
  );

  await closeExpiredChallenges(
    env
  );
  if(hour===9&&minute<=5)await scheduledGroups(env,date);
  if(hour===3&&minute===0){try{await purgeCommunityChat(env.DB)}catch(error){console.error('Chat cleanup failed',error)}}

  /*
   * -------------------------------------------------------
   * HOURLY CHALLENGE
   *
   * 05:00
   * 06:00
   * ...
   * 22:00
   *
   * 23:00 challenge emas,
   * kunlik reyting.
   * -------------------------------------------------------
   */

  if (
    hour >=
      DAILY_START_HOUR &&
    hour <=
      DAILY_END_HOUR &&
    minute <= 5
  ) {
    await createHourlyChallenge(
        env,
        date,
        hour
      );

    /*
     * MUHIM:
     *
     * Agar cron bir necha marta ishlasa,
     * existing challenge yana Telegram
     * guruhiga yuborilmaydi.
     */
    // Challenges remain available in the app; never broadcast hourly to a group.
  }

  /*
   * -------------------------------------------------------
   * DAILY RESULTS
   *
   * 23:00
   * -------------------------------------------------------
   */

  // The daily ranking is available in the app; no unsolicited 23:00 group post.
}


/* =========================================================
   OPTIONS
========================================================= */

function optionsResponse(
  request: Request
): Response {
  return new Response(
    null,
    {
      status:
        204,

      headers:
        corsHeaders(
          request.headers.get(
            "origin"
          )
        ),
    }
  );
}


/* =========================================================
   MAIN FETCH
========================================================= */

export default {
  async fetch(
    request: Request,
    env: Env,
    ctx: ExecutionContext
  ): Promise<Response> {
    const url =
      new URL(
        request.url
      );

    /*
     * -----------------------------------------------------
     * CORS PREFLIGHT
     * -----------------------------------------------------
     */

    if (
      request.method ===
      "OPTIONS"
    ) {
      return optionsResponse(
        request
      );
    }

    /*
     * -----------------------------------------------------
     * HEALTH
     * -----------------------------------------------------
     */

    if (
      request.method ===
        "GET" &&
      url.pathname ===
        "/health"
    ) {
      return healthResponse(
        env
      );
    }

    /*
     * -----------------------------------------------------
     * TELEGRAM WEBHOOK
     * -----------------------------------------------------
     */

    if (
      request.method ===
        "POST" &&
      [WEBHOOK_PATH, "/api/telegram/webhook"].includes(url.pathname)
    ) {
      return telegramWebhook(
        request,
        env
      );
    }

    /*
     * -----------------------------------------------------
     * ROOT POST
     *
     * Telegram webhook fallback.
     * -----------------------------------------------------
     */

    if (
      request.method ===
        "POST" &&
      url.pathname ===
        "/"
    ) {
      const contentType =
        request.headers.get(
          "content-type"
        ) ?? "";

      if (
        contentType.includes(
          "application/json"
        )
      ) {
        return telegramWebhook(
          request,
          env
        );
      }
    }

    /*
     * -----------------------------------------------------
     * ACCESS API
     * -----------------------------------------------------
     */

    if (
      request.method ===
        "GET" &&
      url.pathname ===
        "/api/access"
    ) {
      return accessApi(
        request,
        env
      );
    }

    /*
     * -----------------------------------------------------
     * CHALLENGE API
     * -----------------------------------------------------
     */

    if (
      request.method ===
        "GET" &&
      url.pathname ===
        "/api/challenge"
    ) {
      return challengeApi(
        request,
        env,
        url
      );
    }

    /*
     * -----------------------------------------------------
     * CHALLENGE RESULT API
     * -----------------------------------------------------
     */

    if (
      request.method ===
        "POST" &&
      url.pathname ===
        "/api/challenge/result"
    ) {
      return challengeResultApi(
        request,
        env
      );
    }

    /*
     * -----------------------------------------------------
     * NEXT / OPENNEXT
     * -----------------------------------------------------
     */

    if(url.pathname==="/api/olympiad/verify"&&request.method==="GET"){
      try{return await olympiadVerify(request,env.DB)}catch{return json({error:"Tekshiruv vaqtincha mavjud emas"},503)}
    }
    if(url.pathname==="/api/my-history"&&request.method==="GET"){
      try{
        const auth=await authenticateMiniAppUser(request,env)
        if(!auth?.access.phoneVerified)return Response.json({error:'Telegram orqali telefon raqamingizni tasdiqlang.'},{status:401,headers:{'Cache-Control':'private, no-store'}})
        await ensureGroupSettings(env);await ensureGroupMath(env)
        return await personalHistory(request,env.DB,String(auth.user.id),appAwardLabel,timedGroupLabel)
      }catch(error){console.error('Personal history request failed',error);return Response.json({error:'Shaxsiy natijalarni yuklab bo‘lmadi.'},{status:503,headers:{'Cache-Control':'private, no-store'}})}
    }
    if(url.pathname==="/api/ranking"&&request.method==="GET"){
      try{
        await ensureGroupSettings(env);await ensureGroupMath(env);
        const auth=getInitData(request)?await authenticateMiniAppUser(request,env):null;
        if(getInitData(request)&&!auth)return json({success:false,error:"Telegram seansi eskirgan. Botni qayta oching."},401);
        return await combinedRanking(request,env.DB,auth?String(auth.user.id):null,auth?.access.phoneVerified?async(ids)=>{
          if(!ids.length)return {};
          const owners=await Promise.all(ids.map(id=>pisaOwner('community:'+id,env.TELEGRAM_BOT_TOKEN)));
          const rows=(await env.DB.prepare('SELECT owner,token FROM community_discovery WHERE enabled=1 AND owner IN ('+owners.map(()=>'?').join(',')+')').bind(...owners).all<{owner:string;token:string}>()).results??[];
          const tokens=new Map(rows.map(row=>[row.owner,row.token]));
          return Object.fromEntries(ids.flatMap((id,i)=>tokens.has(owners[i])?[[id,tokens.get(owners[i])!]]:[]));
        }:undefined);
      }catch(error){console.error("Combined ranking request failed",error);return json({success:false,error:"Reyting vaqtincha mavjud emas."},503)}
    }
    if(url.pathname==="/api/community-chat"){
      try{
        const init=getInitData(request),user=init?await validateTelegramInitData(init,env.TELEGRAM_BOT_TOKEN):null;
        if(!user||user.is_bot||!(await getAccessStatus(env,user.id)).phoneVerified)return json({error:'Chat uchun @topmenejerbot orqali telefon raqamingizni tasdiqlang.'},401)
        const owner=await pisaOwner('community:'+String(user.id),env.TELEGRAM_BOT_TOKEN)
        const adminId=env.MARKET_ADMIN_TELEGRAM_ID||env.AI_ADMIN_TELEGRAM_ID;
        const admin=String(user.id)===adminId
        return await communityChatApi(request,env.DB,{owner,admin,notificationId:String(user.id)},()=>{
          if(!adminId||!/^\d+$/.test(adminId))return
          ctx.waitUntil(sendMessage(env,adminId,'🛡 <b>Bilim Chat: yangi shikoyat</b>\n\nXabar avtomatik bloklanmadi. Shikoyatni ko‘rib chiqib, qaror qabul qiling.',{inline_keyboard:[[{text:'Shikoyatni ko‘rish',web_app:{url:MINI_APP_URL+'?section=chat&moderation=1'}}]]}).catch(()=>console.error('Chat report notification failed')))
        },(recipient,kind,room)=>{
          const text=kind==='message'?'💬 Bilim Chat: yangi shaxsiy xabar bor.':kind==='invite'?'👋 Bilim Chat: sizga suhbat taklifi kelgan.':kind==='meeting'?'📹 Bilim Chat: video uchrashuv taklifi bor.':'✅ Bilim Chat: suhbat taklifingiz qabul qilindi.';
          const url=MINI_APP_URL+'?section=chat'+(room?'&room='+encodeURIComponent(room):'&requests=1');
          ctx.waitUntil(sendMessage(env,recipient,text,{inline_keyboard:[[{text:'Bilim Chatni ochish',web_app:{url}}]]}).catch(()=>console.error('Chat notification failed')))
        })
      }catch(error){console.error('Community chat failed',error);return json({error:'Chat vaqtincha mavjud emas.'},503)}
    }
    if(url.pathname==="/api/market"){
      try {
        const auth=await authenticateMiniAppUser(request,env);
        if(!auth?.access.phoneVerified)return json({error:"Auksion uchun botda telefon raqamingizni tasdiqlang."},401);
        const owner=await pisaOwner(String(auth.user.id),env.TELEGRAM_BOT_TOKEN);
        await ensureSchoolRanking(env.DB);
        const member=await getEducationMember(env.DB,owner);
        const admin=String(auth.user.id)===(env.MARKET_ADMIN_TELEGRAM_ID||env.AI_ADMIN_TELEGRAM_ID);
        return await marketApi(request,env.DB,{owner,admin,member});
      } catch(error){console.error("Market error",error);return json({error:"Bilim Market vaqtincha mavjud emas."},503)}
    }
    if(url.pathname==="/api/school-ranking"){
      try{
        const auth=getInitData(request)?await authenticateMiniAppUser(request,env):null;
        if(getInitData(request)&&!auth)return json({error:"Telegram seansi eskirgan. Botni yopib, qayta oching."},401);
        if(auth&&!auth.access.phoneVerified)return json({error:"Avval botda telefon raqamingizni tasdiqlang."},401);
        const owner=auth?.access.phoneVerified?await pisaOwner(String(auth.user.id),env.TELEGRAM_BOT_TOKEN):null;
        return await schoolRankingApi(request,env.DB,owner,{catalog:schoolsCatalog,makePaper:(role,grade,subject)=>{
          if(role==='student')return schoolSubjects(grade).includes(subject as SchoolSubject)?selectSchoolQuestions({grade,subjects:[subject as SchoolSubject]}):[];
          if(role==='teacher'||role==='mtt-teacher')return ATTESTATION_TRACKS.some(t=>t.id===subject&&t.area===(role==='teacher'?'school':'preschool'))?createAttestationQuestions(subject,30):[];
          return randomSample(validGroupPool(role==='director'?'director-exam':role==='technical'?'technical':'preschool'),60);
        }});
      }catch(error){console.error("Education ranking request failed",error);return json({error:"Ta’lim reytingi vaqtincha mavjud emas."},503)}
    }
    if(url.pathname==="/api/olympiad"){
      try{
        const auth=await authenticateMiniAppUser(request,env);
        if(!auth?.access.phoneVerified)return json({error:"Avval botda telefon raqamingizni tasdiqlang."},401);
        const info=request.method==='POST'?await request.clone().json().catch(()=>null) as {action?:string;answers?:number[]}|null:null;
        const result=await olympiadApi(request,env.DB,String(auth.user.id),()=>directionPool('director-exam'),env.TELEGRAM_BOT_TOKEN);
        if(result.ok&&info?.action==='submit'&&Array.isArray(info.answers)&&info.answers.filter(a=>a>=0).length>=10){
          try {
            const entry=await env.DB.prepare('SELECT track,region,district,school FROM olympiad_entries WHERE user_id=? AND week=?').bind(String(auth.user.id),weekInfo().week).first<{track:string;region:string;district:string;school:string}>();
            const role=entry?.track.split(':')[0];
            if(entry&&(role==='student'||role==='teacher'||role==='director'))await recordEducationActivity(env.DB,await pisaOwner(String(auth.user.id),env.TELEGRAM_BOT_TOKEN),Date.now(),{role,region:entry.region,district:entry.district,school:entry.school});
          }catch(error){console.error('Education activity recording failed',error)}
        }
        return result;
      }catch(error){console.error("Olympiad request failed",error);return json({error:"Olimpiada vaqtincha mavjud emas"},503)}
    }
    if(url.pathname==="/api/pisa/leaderboard"){
      try {
        const auth=getInitData(request)?await authenticateMiniAppUser(request,env):null;
        const owner=auth?.access.phoneVerified?await pisaOwner(String(auth.user.id),env.TELEGRAM_BOT_TOKEN):null;
        const info=owner&&request.method==='POST'?await request.clone().json().catch(()=>null) as {action?:string}|null:null;
        const result=await pisaRankedApi(request,env.DB,owner);
        if(owner&&result.ok&&info?.action==='finish'){
          try{const score=await result.clone().json() as {total?:number;answered?:number};if((score.total??0)>0&&score.answered===score.total)await recordEducationActivity(env.DB,owner,Date.now(),{role:'student'});}catch(error){console.error('Education activity recording failed',error)}
        }
        return result;
      }catch(error){console.error("PISA ranking request failed",error);return json({error:"PISA reytingi vaqtincha mavjud emas."},503)}
    }
    if(url.pathname==="/api/presentation-drafts"){
      try{
        const authenticated=await authenticateMiniAppUser(request,env)
        if(!authenticated?.access.phoneVerified)return json({error:"Taqdimotlarni bulutda saqlash uchun telefon raqamingizni tasdiqlang."},401)
        const owner=await pisaOwner('presentation:'+String(authenticated.user.id),env.TELEGRAM_BOT_TOKEN)
        return await presentationDraftsApi(request,env.DB,owner)
      }catch{return json({error:"Saqlangan taqdimotlar vaqtincha mavjud emas."},503)}
    }
    if(url.pathname==="/api/generate-slides"&&request.method==="POST"){
      try{
        const authenticated=await authenticateMiniAppUser(request,env)
        if(!authenticated?.access.phoneVerified)return json({error:"AI taqdimot uchun Telegram botida telefon raqamingizni tasdiqlang."},401)
        return await presentationApi(request,env,String(authenticated.user.id))
      }catch{return json({error:"Taqdimot xizmati vaqtincha mavjud emas."},503)}
    }
    if(url.pathname==="/api/ai"){
      try {
        const authenticated=await authenticateMiniAppUser(request,env)
        if(!authenticated?.access.phoneVerified)return json({error:"AI uchun Telegram orqali telefon raqamingizni tasdiqlang."},401)
        return await aiApi(request,env,String(authenticated.user.id),bankPractice)
      } catch { return json({error:"AI xizmati vaqtincha mavjud emas."},503) }
    }
    if(request.method==="GET" && url.pathname==="/api/my-certificates"){
      try{return await personalCertificatesApi(request,env)}catch(error){console.error('Personal certificates request failed',error);return Response.json({error:'Sertifikatlarni yuklab bo‘lmadi.'},{status:503,headers:{'Cache-Control':'private, no-store'}})}
    }
    if(request.method==="POST" && url.pathname==="/api/ranked-practice"){
      try{return await rankedPracticeApi(request,env)}catch(error){console.error('Ranked practice error',error);return Response.json({success:false,error:'Natijani saqlab bo‘lmadi'},{status:503})}
    }
    if(request.method==="POST" && url.pathname==="/api/practice-result") {
      try{return await practiceResultApi(request,env)}catch(error){console.error("Practice result error",error);return Response.json({success:false},{status:500})}
    }
    return nextWorker.fetch(
      request,
      env,
      ctx
    );
  },


  /* =======================================================
     CRON
  ======================================================= */

  async scheduled(
    _controller:
      ScheduledController,

    env:
      Env,

    ctx:
      ExecutionContext
  ) {
    // One account-level cron trigger serves all three schedules on Workers Free.
    // Keep legacy trigger dispatch during Cloudflare's propagation window.
    if (_controller.cron === "* * * * *") {
      const minute = new Date(_controller.scheduledTime).getUTCMinutes();
      if(minute%5===0)ctx.waitUntil(refreshGroupAudience(env).catch(error=>console.error('Group audience refresh failed',error)));
      ctx.waitUntil(runTimedGroupClock(env));
      ctx.waitUntil(runSpecialCertificates(env).catch(error=>console.error('Special certificate dispatch failed',error)));
      ctx.waitUntil(runOlympiadAwards(env.DB,env.TELEGRAM_BOT_TOKEN).catch(error=>console.error('Olympiad award dispatch failed',error)));
      if(minute!==0)ctx.waitUntil((async()=>{try{await runFeatureAnnouncements(env)}catch(error){console.error('Feature announcement failed',error)}await runDailyAnnouncements(env)})().catch(error=>console.error('Announcement dispatch failed',error)));
      if (minute % 2 === 0) ctx.waitUntil(repairTelegramWebhook(env));
      if (minute === 0) {
        ctx.waitUntil(purgeDeliveries(env.DB).catch(()=>console.error('Telegram delivery cleanup failed')));
        ctx.waitUntil(runBilimHourlyChannel(env,_controller.scheduledTime).catch(error=>console.error('Bilim hourly channel dispatch failed',error)));
        ctx.waitUntil(scheduledHandler(env));
        ctx.waitUntil(generateDailyPractice(env,new Date(_controller.scheduledTime)).catch(()=>{}));
      }
      return;
    }
    if (_controller.cron === WEBHOOK_REPAIR_CRON) {
      ctx.waitUntil(repairTelegramWebhook(env));
      return;
    }
    ctx.waitUntil(scheduledHandler(env));
  },
};
