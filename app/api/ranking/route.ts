
import { getCloudflareContext } from '@opennextjs/cloudflare'

type RankingUser = {
  telegram_id: string
  first_name: string | null
  last_name: string | null
  username: string | null
  xp: number | null
  level: number | null
  tests_count: number | null
  total_correct: number | null
  total_questions: number | null
  best_score: number | null
  updated_at?: string | null
}

function getDisplayName(user: RankingUser) {
  const fullName = [
    user.first_name,
    user.last_name,
  ]
    .filter(Boolean)
    .join(' ')
    .trim()

  if (fullName) return fullName
  if (user.username) return `@${user.username}`

  return 'Noma’lum foydalanuvchi'
}

function formatUser(user: RankingUser, rank?: number) {
  const totalCorrect = Number(user.total_correct ?? 0)
  const totalQuestions = Number(user.total_questions ?? 0)

  return {
    ...(rank !== undefined ? { rank } : {}),
    id: user.telegram_id,
    name: getDisplayName(user),
    username: user.username,
    xp: Number(user.xp ?? 0),
    level: Number(user.level ?? 1),
    tests: Number(user.tests_count ?? 0),
    bestScore: Number(user.best_score ?? 0),
    totalCorrect,
    totalQuestions,
    average:
      totalQuestions > 0
        ? Math.round((totalCorrect / totalQuestions) * 100)
        : 0,
  }
}

export async function GET(request: Request) {
  try {
    const url = new URL(request.url)
    const telegramId = url.searchParams.get('telegramId')

    const { env } = await getCloudflareContext({ async: true })
    const db = env.DB

    if (!db) {
      return Response.json(
        {
          success: false,
          error: 'D1 database binding topilmadi',
        },
        { status: 500 }
      )
    }

    const period = url.searchParams.get('period')
    const direction = url.searchParams.get('direction') ?? 'all'
    if (period) {
      if (!['day','week','month','year','all'].includes(period) || !['all','school','director-exam','preschool','technical','matematika'].includes(direction)) {
        return Response.json({success:false,error:'Noto‘g‘ri filtr'},{status:400})
      }
      const offset=5*3600000
      const local=new Date(Date.now()+offset)
      local.setUTCHours(0,0,0,0)
      if(period==='week')local.setUTCDate(local.getUTCDate()-(local.getUTCDay()+6)%7)
      else if(period==='month')local.setUTCDate(1)
      else if(period==='year')local.setUTCMonth(0,1)
      const since=period==='all'?0:local.getTime()-offset
      const categories:Record<string,string[]>={all:[],school:['school','director-exam',...Array.from({length:10},(_,i)=>'m'+(i+1))],'director-exam':['director-exam'],preschool:['preschool','preschool-practice'],technical:['technical','technical-practice'],matematika:['matematika']}
      const ids=categories[direction]
      const filter=ids.length?' AND a.category_id IN ('+ids.map(()=>'?').join(',')+')':''
      const query=`WITH totals AS (
        SELECT a.telegram_id, SUM(CASE WHEN a.score>=90 THEN 100 WHEN a.score>=80 THEN 80 WHEN a.score>=70 THEN 60 WHEN a.score>=60 THEN 40 WHEN a.score>=50 THEN 25 ELSE 10 END) AS xp,
        COUNT(*) AS tests_count,SUM(a.correct) AS total_correct,SUM(a.total) AS total_questions,MAX(a.score) AS best_score,MAX(a.created_at) AS updated_at
        FROM attempts a WHERE a.created_at>=? ${filter} GROUP BY a.telegram_id
      ), ranked AS (
        SELECT totals.*,u.first_name,u.last_name,u.username,
        CASE WHEN totals.xp>=5000 THEN 6 WHEN totals.xp>=3000 THEN 5 WHEN totals.xp>=1800 THEN 4 WHEN totals.xp>=1000 THEN 3 WHEN totals.xp>=500 THEN 2 ELSE 1 END AS level,
        ROW_NUMBER() OVER (ORDER BY totals.xp DESC,totals.best_score DESC,totals.tests_count DESC,totals.updated_at ASC,totals.telegram_id ASC) AS rank,
        COUNT(*) OVER () AS population,
        LAG(totals.xp) OVER (ORDER BY totals.xp DESC,totals.best_score DESC,totals.tests_count DESC,totals.updated_at ASC,totals.telegram_id ASC) AS previous_xp
        FROM totals JOIN users u ON u.telegram_id=totals.telegram_id
      ) SELECT * FROM ranked WHERE rank<=30 OR telegram_id=? ORDER BY rank`
      type Ranked=RankingUser & {rank:number;population:number;previous_xp:number|null}
      const rows=(await db.prepare(query).bind(since,...ids,telegramId??'').all<Ranked>()).results??[]
      const totalUsers=Number(rows[0]?.population??0)
      const my=rows.find(r=>String(r.telegram_id)===telegramId)
      return Response.json({success:true,ranking:rows.filter(r=>r.rank<=30).map(r=>formatUser(r,r.rank)),totalUsers,me:my?{...formatUser(my,my.rank),totalUsers}:null,xpToNextRank:my?Math.max(0,Number(my.previous_xp??my.xp)-Number(my.xp)):0,updatedAt:Date.now()},{headers:{'Cache-Control':'no-store'}})
    }

    // Reytingning yagona tartiblash mezoni.
    const ORDER_BY = `
      xp DESC,
      best_score DESC,
      tests_count DESC,
      updated_at ASC,
      telegram_id ASC
    `

    // TOP 30 foydalanuvchi.
    const topResult = await db
      .prepare(`
        SELECT
          telegram_id,
          first_name,
          last_name,
          username,
          COALESCE(xp, 0) AS xp,
          COALESCE(level, 1) AS level,
          COALESCE(tests_count, 0) AS tests_count,
          COALESCE(total_correct, 0) AS total_correct,
          COALESCE(total_questions, 0) AS total_questions,
          COALESCE(best_score, 0) AS best_score,
          updated_at
        FROM users
        ORDER BY ${ORDER_BY}
        LIMIT 30
      `)
      .all<RankingUser>()

    const ranking = (topResult.results ?? []).map((user, index) =>
      formatUser(user, index + 1)
    )

    // Jami foydalanuvchilar.
    const totalResult = await db
      .prepare('SELECT COUNT(*) AS total FROM users')
      .first<{ total: number }>()

    const totalUsers = Number(totalResult?.total ?? 0)

    let myData = null
    let myRank: number | null = null
    let xpToNextRank = 0

    if (telegramId) {
      const myUser = await db
        .prepare(`
          SELECT
            telegram_id,
            first_name,
            last_name,
            username,
            COALESCE(xp, 0) AS xp,
            COALESCE(level, 1) AS level,
            COALESCE(tests_count, 0) AS tests_count,
            COALESCE(total_correct, 0) AS total_correct,
            COALESCE(total_questions, 0) AS total_questions,
            COALESCE(best_score, 0) AS best_score,
            updated_at
          FROM users
          WHERE telegram_id = ?
          LIMIT 1
        `)
        .bind(telegramId)
        .first<RankingUser>()

      if (myUser) {
        // Reytingdagi o‘rin: o‘zidan oldinda turganlar soni + 1.
        const rankResult = await db
          .prepare(`
            SELECT COUNT(*) AS rank
            FROM users
            WHERE
              COALESCE(xp, 0) > ?
              OR (
                COALESCE(xp, 0) = ?
                AND COALESCE(best_score, 0) > ?
              )
              OR (
                COALESCE(xp, 0) = ?
                AND COALESCE(best_score, 0) = ?
                AND COALESCE(tests_count, 0) > ?
              )
              OR (
                COALESCE(xp, 0) = ?
                AND COALESCE(best_score, 0) = ?
                AND COALESCE(tests_count, 0) = ?
                AND updated_at < ?
              )
              OR (
                COALESCE(xp, 0) = ?
                AND COALESCE(best_score, 0) = ?
                AND COALESCE(tests_count, 0) = ?
                AND updated_at = ?
                AND telegram_id < ?
              )
          `)
          .bind(
            Number(myUser.xp ?? 0),
            Number(myUser.xp ?? 0),
            Number(myUser.best_score ?? 0),
            Number(myUser.xp ?? 0),
            Number(myUser.best_score ?? 0),
            Number(myUser.tests_count ?? 0),
            Number(myUser.xp ?? 0),
            Number(myUser.best_score ?? 0),
            Number(myUser.tests_count ?? 0),
            myUser.updated_at,
            Number(myUser.xp ?? 0),
            Number(myUser.best_score ?? 0),
            Number(myUser.tests_count ?? 0),
            myUser.updated_at,
            myUser.telegram_id
          )
          .first<{ rank: number }>()

        myRank = Number(rankResult?.rank ?? 0) + 1

        myData = {
          ...formatUser(myUser),
          rank: myRank,
          totalUsers,
        }

        // O‘zidan bir pog‘ona yuqoridagi foydalanuvchi.
        if (myRank > 1) {
          const previousUser = await db
            .prepare(`
              SELECT
                COALESCE(xp, 0) AS xp
              FROM users
              WHERE
                COALESCE(xp, 0) > ?
                OR (
                  COALESCE(xp, 0) = ?
                  AND COALESCE(best_score, 0) > ?
                )
                OR (
                  COALESCE(xp, 0) = ?
                  AND COALESCE(best_score, 0) = ?
                  AND COALESCE(tests_count, 0) > ?
                )
                OR (
                  COALESCE(xp, 0) = ?
                  AND COALESCE(best_score, 0) = ?
                  AND COALESCE(tests_count, 0) = ?
                  AND updated_at < ?
                )
                OR (
                  COALESCE(xp, 0) = ?
                  AND COALESCE(best_score, 0) = ?
                  AND COALESCE(tests_count, 0) = ?
                  AND updated_at = ?
                  AND telegram_id < ?
                )
              ORDER BY ${ORDER_BY.replaceAll('updated_at', 'updated_at')}
              LIMIT 1
            `)
            .bind(
              Number(myUser.xp ?? 0),
              Number(myUser.xp ?? 0),
              Number(myUser.best_score ?? 0),
              Number(myUser.xp ?? 0),
              Number(myUser.best_score ?? 0),
              Number(myUser.tests_count ?? 0),
              Number(myUser.xp ?? 0),
              Number(myUser.best_score ?? 0),
              Number(myUser.tests_count ?? 0),
              myUser.updated_at,
              Number(myUser.xp ?? 0),
              Number(myUser.best_score ?? 0),
              Number(myUser.tests_count ?? 0),
              myUser.updated_at,
              myUser.telegram_id
            )
            .first<{ xp: number }>()

          if (previousUser) {
            xpToNextRank = Math.max(
              0,
              Number(previousUser.xp ?? 0) - Number(myUser.xp ?? 0)
            )
          }
        }
      }
    }

    return Response.json(
      {
        success: true,
        ranking,
        totalUsers,
        me: myData,
        xpToNextRank,
        updatedAt: Date.now(),
      },
      {
        headers: {
          'Cache-Control': 'no-store, no-cache, must-revalidate',
        },
      }
    )
  } catch (error) {
    console.error('RANKING API ERROR:', error)

    return Response.json(
      {
        success: false,
        error: 'Reytingni yuklashda server xatosi',
        details:
          error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    )
  }
}
