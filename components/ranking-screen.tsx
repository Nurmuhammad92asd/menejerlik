'use client'

import {
  useCallback,
  useEffect,
  useState,
  useRef,
} from 'react'
import dynamic from 'next/dynamic'
const CommunityChat=dynamic(()=>import('@/components/community-chat'),{loading:()=> <div className="platform-card p-4" role="status">Chat yuklanmoqda…</div>})

import {
  ArrowLeft,
  MessageCircle,
  Crown,
  Medal,
  RefreshCw,
  Trophy,
  UserRound,
  Zap,
} from 'lucide-react'

import {RankBadge,MetricTile,metricVisuals} from '@/components/achievement-ui'
import {IconBadge} from '@/components/learning-icons'
import { getInitData } from '@/lib/telegram'

type RankingUser = {
  rank: number
  chatTarget?:string|null
  id: string
  name: string
  username?: string | null
  xp: number
  level: number
  tests: number
  groupTests?: number
  appTests?: number
  bestScore: number
  totalCorrect: number
  totalQuestions: number
  average: number
}

type MyRanking = {
  rank: number | null
  totalUsers: number
  id: string
  name: string
  username?: string | null
  xp: number
  level: number
  tests: number
  groupTests?: number
  appTests?: number
  bestScore: number
  totalCorrect: number
  totalQuestions: number
  average: number
}

type RankingResponse = {
  success: boolean
  ranking: RankingUser[]
  totalUsers: number
  groupUsers: number
  appUsers: number
  page: number
  pageSize: number
  totalPages: number
  me: MyRanking | null
  xpToNextRank: number
  updatedAt: number
  error?: string
}

type Props = {
  onBack: () => void
  onSchoolRanking?: () => void
  sector?: 'school'|'preschool'|'technical'|null
}

const LEVEL_NAMES: Record<number, string> = {
  1: 'Boshlovchi',
  2: 'O‘rganuvchi',
  3: 'Amaliyotchi',
  4: 'Menejer',
  5: 'Yetuk menejer',
  6: 'Strateg',
}

export function RankingScreen({
  onBack,
  onSchoolRanking,
  sector,
}: Props) {
  const [chatContact,setChatContact]=useState<{token:string;alias:string}|null>(null)
  const [data, setData] =
    useState<RankingResponse | null>(null)

  const [loading, setLoading] =
    useState(true)

  const [refreshing, setRefreshing] =
    useState(false)

  const [error, setError] =
    useState<string | null>(null)

  const [period,setPeriod]=useState('all')
  const [direction,setDirection]=useState(sector==='school'?'student':sector==='preschool'?'mtt-teacher':sector==='technical'?'technical':'all')
  const directionOptions=[['all','Barcha yo‘nalishlar'],['student','O‘quvchilar'],['teacher','O‘qituvchilar'],['mtt-teacher','MTT pedagoglari'],['english','English Academy'],['school','Maktab boshqaruvi'],['director-exam','Direktor imtihoni'],['preschool','MTT boshqaruvi'],['technical','Texnikum'],['matematika','Matematika'],['president','Prezident maktabi'],['logic','Mantiq va IQ'],['olympiad','Olimpiada mashqlari']].filter(([id])=>!sector||(sector==='school'?['student','teacher','english','school','director-exam','matematika','president','logic','olympiad'].includes(id):sector==='preschool'?['mtt-teacher','preschool'].includes(id):id==='technical'))
  const [page,setPage]=useState(1)
  const requestSeq=useRef(0)
  const loadRanking = useCallback(
    async (silent = false) => {
      const seq=++requestSeq.current
      try {
        if (silent) {
          setRefreshing(true)
        } else {
          setLoading(true)
        }

        setError(null)

        const params=new URLSearchParams({period,direction,page:String(page)})
        const url='/api/ranking?'+params.toString()

        const response =
          await fetch(url, {
            method: 'GET',
            cache: 'no-store',
            headers: {'X-Telegram-Init-Data':getInitData()},
          })

        const result =
          (await response.json()) as RankingResponse

        if (
          !response.ok ||
          !result.success
        ) {
          throw new Error(
            result.error ??
              'Reytingni yuklab bo‘lmadi',
          )
        }

        if(seq===requestSeq.current)setData(result)
      } catch (err) {
        console.error(
          'Ranking load error:',
          err,
        )

        if(seq===requestSeq.current)setError(
          err instanceof Error
            ? err.message
            : 'Reytingni yuklashda xatolik yuz berdi',
        )
      } finally {
        if(seq===requestSeq.current){setLoading(false);setRefreshing(false)}
      }
    },
    [period,direction,page],
  )

  useEffect(() => {
    loadRanking()
  }, [loadRanking])

  const ranking =
    data?.ranking ?? []

  const topThree =
    page===1?ranking.slice(0, 3):[]

  if(chatContact)return <CommunityChat onBack={()=>setChatContact(null)} initialContact={chatContact}/>
  return (
    <div className="flex flex-col gap-5 pb-6">

      {/* =====================================================
          HEADER
      ====================================================== */}

      <header className="flex items-center justify-between gap-3 pt-2">

        <div className="flex items-center gap-3">

          <button
            type="button"
            onClick={onBack}
            className="flex size-10 shrink-0 items-center justify-center rounded-xl border bg-card transition-colors hover:bg-muted"
            aria-label="Orqaga"
          >
            <ArrowLeft className="size-5" />
          </button>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">
              Reyting
            </p>

            <h1 className="text-xl font-bold tracking-tight">
              {sector==='school'?'Maktab reytingi':sector==='preschool'?'MTT reytingi':sector==='technical'?'Texnikum reytingi':'BILIM AI umumiy reytingi'}
            </h1>
          </div>

        </div>

        <button
          type="button"
          onClick={() =>
            loadRanking(true)
          }
          disabled={refreshing}
          className="flex size-10 items-center justify-center rounded-xl border bg-card transition hover:bg-muted disabled:opacity-50"
          aria-label="Yangilash"
        >
          <RefreshCw
            className={[
              'size-4',
              refreshing
                ? 'animate-spin'
                : '',
            ].join(' ')}
          />
        </button>

      </header>

      {/* =====================================================
          ERROR
      ====================================================== */}

      {onSchoolRanking&&<button type="button" className="platform-card platform-card-button flex w-full items-center gap-3 p-4 text-left" onClick={onSchoolRanking}><IconBadge visual={metricVisuals.location}/><span className="min-w-0 flex-1"><b className="block">Hudud va muassasalar reytingi</b><span className="text-sm text-muted-foreground">Viloyatlar, tumanlar va ta’lim muassasalari</span></span><span aria-hidden="true">→</span></button>}
      <div className="space-y-3 rounded-2xl border bg-card p-3">
        <label className="block text-sm font-semibold">Yo‘nalish
          <select className="mt-1 block w-full rounded-xl border bg-background p-2.5" value={direction} onChange={e=>{setData(null);setPage(1);setDirection(e.target.value)}}>
            {directionOptions.map(([id,label])=><option value={id} key={id}>{label}</option>)}
          </select>
        </label>
        <div className="grid grid-cols-4 gap-1" aria-label="Reyting davri">
          {([['day','Kunlik'],['week','Haftalik'],['month','Oylik'],['year','Yillik']] as const).map(([id,label])=><button key={id} aria-pressed={period===id} onClick={()=>{if(id!==period){setData(null);setPage(1);setPeriod(id)}}} className={'rounded-lg py-2 text-xs font-semibold '+(period===id?'bg-emerald-700 text-white':'bg-muted text-muted-foreground')}>{label}</button>)}
        </div>
        <button aria-pressed={period==='all'} onClick={()=>{if(period!=='all'){setData(null);setPage(1);setPeriod('all')}}} className={'w-full rounded-lg py-1.5 text-xs '+(period==='all'?'bg-emerald-700 text-white':'text-muted-foreground')}>Barcha vaqt</button>
      </div>

      {error && (
        <section className="achievement-error platform-card p-5" role="alert" data-tone="rose">

          <div className="flex items-start gap-3">

            <IconBadge visual={metricVisuals.error}/>

            <div className="min-w-0 flex-1">

              <h2 className="font-bold achievement-error-text">
                Reytingni yuklab bo‘lmadi
              </h2>

              <p className="mt-1 text-sm leading-5 achievement-error-text">
                {error}
              </p>

              <button
                type="button"
                onClick={() =>
                  loadRanking()
                }
                className="mt-3 platform-secondary text-xs"
              >
                Qayta urinish
              </button>

            </div>

          </div>

        </section>
      )}

      {/* =====================================================
          LOADING
      ====================================================== */}

      {loading && (
        <RankingSkeleton />
      )}

      {/* =====================================================
          CONTENT
      ====================================================== */}

      {!loading &&
        !error && (
          <>

            {/* =================================================
                HERO
            ================================================= */}

            <section className="brand-hero p-6">

              <div className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full bg-white/10" />

              <div className="pointer-events-none absolute -bottom-12 -left-8 size-32 rounded-full bg-white/5" />

              <div className="relative text-center">

                <div className="mx-auto flex size-20 items-center justify-center rounded-3xl bg-white/10 backdrop-blur-sm">

                  <Trophy
                    className="size-10"
                    strokeWidth={1.8}
                  />

                </div>

                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-100">
                  MENEJERLIK
                </p>

                <h2 className="mt-1 text-2xl font-bold">
                  Barcha ishtirokchilar
                </h2>

                <p className="mx-auto mt-2 max-w-[300px] text-sm leading-5 text-emerald-100">
                  Ilovadagi va Telegram guruhlaridagi yakunlangan testlar bo‘yicha umumiy reyting.
                </p>

                <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold backdrop-blur-sm">

                  <UserRound className="size-4" />

                  {data?.totalUsers ?? 0}{' '}
                  ta ishtirokchi

                </div>

                <div className="mt-4 grid grid-cols-2 gap-2 text-sm"><div className="rounded-xl bg-white/10 p-3"><b>{data?.groupUsers??0}</b><p>Guruh testlarida</p></div><div className="rounded-xl bg-white/10 p-3"><b>{data?.appUsers??0}</b><p>Ilova testlarida</p></div></div><p className="mt-2 text-xs opacity-80">Bir ishtirokchi ikkala manbada bo‘lsa ham jami reytingda bir marta sanaladi.</p>
              </div>

            </section>

            {/* =================================================
                MY POSITION
            ================================================= */}

            {data?.me && (
              <MyPosition
                me={data.me}
                xpToNextRank={
                  data.xpToNextRank
                }
              />
            )}

            {/* =================================================
                TOP 3
            ================================================= */}

            {topThree.length > 0 && (
              <section>

                <div className="mb-3 px-1">

                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                    Kuchli uchlik
                  </p>

                  <h2 className="mt-1 text-lg font-bold">
                    Eng ko‘p XP to‘plaganlar
                  </h2>

                </div>

                <div className="achievement-podium">

                  {topThree[1] && (
                    <TopCard
                      user={topThree[1]}
                      place={2}
                    />
                  )}

                  {topThree[0] && (
                    <TopCard
                      user={topThree[0]}
                      place={1}
                    />
                  )}

                  {topThree[2] && (
                    <TopCard
                      user={topThree[2]}
                      place={3}
                    />
                  )}

                </div>

              </section>
            )}

            {/* =================================================
                FULL RANKING
            ================================================= */}

            <section>

              <div className="mb-3 flex items-end justify-between px-1">

                <div>

                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                    Reyting jadvali
                  </p>

                  <h2 className="mt-1 text-lg font-bold">
                    Ishtirokchilar
                  </h2>

                </div>

                <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold">
                  {ranking.length?((page-1)*30+1)+'–'+((page-1)*30+ranking.length):'0'} / {data?.totalUsers??0}
                </span>

              </div>

              {ranking.length === 0 ? (
                <EmptyRanking />
              ) : (
                <div className="overflow-hidden rounded-3xl border bg-card shadow-sm">

                  {ranking.map(
                    (user) => (
                      <RankingRow
                        key={user.id}
                        user={user}
                        onChat={()=>{if(user.chatTarget)setChatContact({token:user.chatTarget,alias:user.name})}}
                        currentUserId={
                          data?.me?.id
                        }
                      />
                    ),
                  )}

                </div>
              )}
              {(data?.totalPages??1)>1&&<div className="mt-3 flex items-center justify-between gap-2"><button className="rounded-xl border px-3 py-2 text-sm disabled:opacity-40" disabled={page===1||loading} onClick={()=>{setData(null);setPage(p=>p-1)}}>← Oldingi</button><span className="text-sm">{page} / {data?.totalPages}</span><button className="rounded-xl border px-3 py-2 text-sm disabled:opacity-40" disabled={page>=(data?.totalPages??1)||loading} onClick={()=>{setData(null);setPage(p=>p+1)}}>Keyingi →</button></div>}
            </section>

            {/* =================================================
                MY STATISTICS
            ================================================= */}

            {data?.me && (
              <section className="grid grid-cols-2 gap-3">

                <MetricTile
                  kind="xp"
                  label="XP"
                  value={data.me.xp}
                />

                <MetricTile
                  kind="tests"
                  label="Testlar"
                  value={data.me.tests}
                />

                <MetricTile
                  kind="best"
                  label="Eng yaxshi"
                  value={`${data.me.bestScore}%`}
                />

                <MetricTile
                  kind="analytics"
                  label="O‘rtacha"
                  value={`${data.me.average}%`}
                />

              </section>
            )}

            {/* =================================================
                INFO
            ================================================= */}

            <section className="rounded-3xl border bg-muted/40 p-5">

              <div className="flex gap-3">

                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-card">

                  <Zap className="size-5 text-primary" />

                </div>

                <div>

                  <h3 className="text-sm font-bold">
                    Reyting qanday ishlaydi?
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-muted-foreground">
                    Har bir yakunlangan test uchun
                    natijaga qarab XP beriladi.
                    XP ko‘paygani sari foydalanuvchi
                    reytingda yuqorilaydi.
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">

                    <LevelBadge level={1} />
                    <LevelBadge level={2} />
                    <LevelBadge level={3} />
                    <LevelBadge level={4} />
                    <LevelBadge level={5} />
                    <LevelBadge level={6} />

                  </div>

                </div>

              </div>

            </section>

          </>
        )}

    </div>
  )
}

/* =========================================================
   MY POSITION
========================================================= */

function MyPosition({
  me,
  xpToNextRank,
}: {
  me: MyRanking
  xpToNextRank: number
}) {
  const rank =
    me.rank ?? 0

  const total =
    me.totalUsers ?? 0

  return (
    <section className="overflow-hidden rounded-3xl border bg-card shadow-sm">

      <div className="border-b bg-muted/30 px-5 py-4">

        <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">
          Sizning o‘rningiz
        </p>

      </div>

      <div className="p-5">

        <div className="flex items-center gap-4">

          <RankBadge rank={rank} large/>

          <div className="min-w-0 flex-1">

            <p className="truncate text-base font-bold">
              {me.name}
            </p>

            <p className="mt-1 text-xs text-muted-foreground">

              {rank > 0
                ? `#${rank} / ${total}`
                : 'Reytingga hali kiritilmagan'}

            </p>

          </div>

          <div className="text-right">

            <p className="text-lg font-bold">
              {me.xp}
            </p>

            <p className="text-xs font-semibold uppercase text-muted-foreground">
              XP
            </p>

          </div>

        </div>

        <div className="mt-5 grid grid-cols-3 gap-2">

          <MiniStat
            label="Test"
            value={me.tests}
          />

          <MiniStat
            label="Eng yaxshi"
            value={`${me.bestScore}%`}
          />

          <MiniStat
            label="Daraja"
            value={
              LEVEL_NAMES[me.level] ??
              `Level ${me.level}`
            }
          />

        </div>

        {rank > 1 &&
          xpToNextRank > 0 && (
            <div className="mt-4 rounded-2xl bg-primary/5 p-4">

              <div className="flex items-center justify-between gap-3">

                <div>

                  <p className="text-xs font-semibold text-muted-foreground">
                    Keyingi o‘rin
                  </p>

                  <p className="mt-1 text-sm font-bold">
                    Yana {xpToNextRank} XP kerak
                  </p>

                </div>

                <Zap className="size-5 text-primary" />

              </div>

            </div>
          )}

      </div>

    </section>
  )
}

/* =========================================================
   RANKING ROW
========================================================= */

function RankingRow({
  user,
  currentUserId,
  onChat,
}: {
  user: RankingUser
  onChat:()=>void
  currentUserId?: string
}) {
  const isMe =
    Boolean(
      currentUserId &&
        user.id ===
          currentUserId,
    )

  return (
    <div
      className={[
        'achievement-ranking-row flex items-center gap-3 border-b p-4 last:border-b-0',
        isMe
          ? 'bg-primary/5'
          : '',
      ].join(' ')}
    >

      {/* RANK */}

      <RankBadge rank={user.rank}/>

      {/* AVATAR */}

      <div
        className={[
          'achievement-person-avatar flex size-10 shrink-0 items-center justify-center rounded-xl',
          isMe
            ? 'bg-primary text-primary-foreground'
            : 'bg-secondary',
        ].join(' ')}
      >

        {user.rank === 1 ? (
          <Crown className="size-5" />
        ) : (
          <UserRound className="size-5" />
        )}

      </div>

      {/* USER */}

      <div className="min-w-0 flex-1">

        <div className="flex min-w-0 items-center gap-2">

          <p className="truncate text-sm font-semibold">
            {user.name}
          </p>

          {isMe && (
            <span className="shrink-0 rounded-full bg-primary px-2 py-0.5 text-[11px] font-bold text-primary-foreground">
              SIZ
            </span>
          )}

        </div>

        <p className="mt-0.5 truncate text-xs text-muted-foreground">

          {LEVEL_NAMES[user.level] ??
            `Level ${user.level}`}

          {' · '}

          {user.tests} ta test · {user.totalCorrect}/{user.totalQuestions} to‘g‘ri
        </p>{!isMe&&user.chatTarget&&<button type="button" className="mt-1 inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-xs font-semibold text-primary" onClick={onChat}><MessageCircle className="size-3.5"/> Xabar yozish</button>}<p className="text-xs text-muted-foreground">Guruh: {user.groupTests??0} · Ilova: {user.appTests??0} · {user.average}%</p>

      </div>

      {/* XP */}

      <div className="text-right">

        <p className="text-base font-bold tabular-nums">
          {user.xp}
        </p>

        <p className="text-xs font-semibold text-muted-foreground">
          XP
        </p>

      </div>

    </div>
  )
}

/* =========================================================
   TOP CARD
========================================================= */

function TopCard({user,place}:{user:RankingUser;place:number}){
 return <div className="achievement-podium-card" data-metal={place===1?'gold':place===2?'silver':'bronze'}>
  <RankBadge rank={place} large/>
  <p className="achievement-podium-name">{user.name}</p>
  <p className="achievement-podium-xp">{user.xp.toLocaleString('uz-UZ')} <span>XP</span></p>
 </div>
}

/* =========================================================
   STAT CARD
========================================================= */

/* =========================================================
   MINI STAT
========================================================= */

function MiniStat({
  label,
  value,
}: {
  label: string
  value: string | number
}) {
  return (
    <div className="rounded-2xl bg-muted/50 p-3">

      <p className="truncate text-xs font-semibold uppercase text-muted-foreground">
        {label}
      </p>

      <p className="mt-1 truncate text-sm font-bold">
        {value}
      </p>

    </div>
  )
}

/* =========================================================
   LEVEL BADGE
========================================================= */

function LevelBadge({
  level,
}: {
  level: number
}) {
  return (
    <span className="rounded-full bg-card px-3 py-1 text-xs font-semibold shadow-sm">
      {level}. {LEVEL_NAMES[level] ?? `Level ${level}`}
    </span>
  )
}

/* =========================================================
   EMPTY
========================================================= */

function EmptyRanking() {
  return (
    <div className="rounded-3xl border bg-card px-6 py-12 text-center">

      <div className="flex justify-center"><IconBadge visual={metricVisuals.rank} large/></div>

      <h3 className="mt-4 font-bold">
        Reyting hali bo‘sh
      </h3>

      <p className="mt-2 text-sm leading-5 text-muted-foreground">
        Birinchi test natijalari
        yuborilgach, ishtirokchilar shu yerda
        ko‘rinadi.
      </p>

    </div>
  )
}

/* =========================================================
   SKELETON
========================================================= */

function RankingSkeleton() {
  return (
    <div className="flex flex-col gap-5 animate-pulse">

      <div className="h-56 rounded-[2rem] bg-muted" />

      <div className="h-40 rounded-3xl bg-muted" />

      <div className="h-32 rounded-3xl bg-muted" />

      <div className="overflow-hidden rounded-3xl border bg-card">

        {Array.from({
          length: 7,
        }).map(
          (_, index) => (
            <div
              key={index}
              className="flex items-center gap-3 border-b p-4 last:border-b-0"
            >

              <div className="size-8 rounded-xl bg-muted" />

              <div className="size-10 rounded-xl bg-muted" />

              <div className="flex-1">

                <div className="h-3 w-28 rounded bg-muted" />

                <div className="mt-2 h-2 w-20 rounded bg-muted" />

              </div>

              <div className="h-5 w-12 rounded bg-muted" />

            </div>
          ),
        )}

      </div>

    </div>
  )
}
