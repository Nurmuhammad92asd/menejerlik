// Unified ranking uses the original, completed group rounds and stored app attempts.
// No counter migration, no per-vote XP writes and no duplicated historical attempts.
const PERIODS=['day','week','month','year','all']
const DIRECTIONS=['all','student','teacher','school','director-exam','preschool','mtt-teacher','technical','matematika','english','president','logic','olympiad']
const XP="CASE WHEN score>=90 THEN 100 WHEN score>=80 THEN 80 WHEN score>=70 THEN 60 WHEN score>=60 THEN 40 WHEN score>=50 THEN 25 ELSE 10 END"
const gradeCategory="CASE WHEN r.grade BETWEEN 1 AND 11 THEN 'matematika' WHEN r.grade BETWEEN 31 AND 41 THEN 'student' WHEN r.grade BETWEEN 100 AND 103 THEN 'logic' WHEN r.grade BETWEEN 104 AND 107 THEN 'olympiad' WHEN r.grade BETWEEN 108 AND 115 THEN 'president' WHEN r.grade BETWEEN 12 AND 19 THEN 'english' WHEN r.grade=22 OR r.grade BETWEEN 51 AND 65 THEN 'teacher' WHEN r.grade BETWEEN 71 AND 75 THEN 'mtt-teacher' WHEN r.grade=0 THEN 'director-exam' WHEN r.grade=20 THEN 'preschool' WHEN r.grade=21 THEN 'technical' ELSE 'other' END"
const appCategory="CASE WHEN a.category_id LIKE 'president:%' THEN 'president' WHEN a.category_id LIKE 'logic:%' OR a.category_id='logic' THEN 'logic' WHEN a.category_id LIKE 'student:%' OR a.category_id='student' THEN 'student' WHEN a.category_id LIKE 'teacher:%' OR a.category_id='teacher-math' OR a.category_id='teacher' THEN 'teacher' WHEN a.category_id LIKE 'mtt-teacher:%' OR a.category_id='mtt-teacher' THEN 'mtt-teacher' WHEN a.category_id IN ('preschool','preschool-practice') THEN 'preschool' WHEN a.category_id IN ('technical','technical-practice') THEN 'technical' WHEN a.category_id='matematika' THEN 'matematika' WHEN a.category_id='english' THEN 'english' WHEN a.category_id='director-exam' THEN 'director-exam' WHEN a.category_id='school' OR a.category_id IN ('m1','m2','m3','m4','m5','m6','m7','m8','m9','m10') THEN 'school' ELSE 'other' END"
const GROUP_SQL=`timed_totals AS (SELECT q.round_id,COUNT(*) total FROM group_math_items q JOIN group_math_rounds r ON r.id=q.round_id AND r.status='closed' WHERE q.message_id IS NOT NULL GROUP BY q.round_id),
short_totals AS (SELECT q.round_id,COUNT(*) total FROM group_quiz_questions q JOIN group_quiz_rounds r ON r.id=q.round_id AND r.status='closed' WHERE q.message_id IS NOT NULL GROUP BY q.round_id),
group_raw AS (
 SELECT CAST(v.user_id AS TEXT) telegram_id,MAX(v.display_name) display_name,${gradeCategory} category,
 SUM(CASE WHEN v.choice=q.answer THEN 1 ELSE 0 END) correct,t.total total,MAX(v.answered_at) created_at
 FROM group_math_rounds r JOIN timed_totals t ON t.round_id=r.id
 JOIN group_math_items q ON q.round_id=r.id AND q.message_id IS NOT NULL
 JOIN group_quiz_votes v ON v.round_id=r.id AND v.position=q.position
 WHERE r.status='closed' AND v.user_id NOT GLOB '*[^0-9]*' AND CAST(v.user_id AS INTEGER)>0
 GROUP BY r.id,v.user_id
 UNION ALL
 SELECT CAST(v.user_id AS TEXT) telegram_id,MAX(v.display_name) display_name,'technical' category,
 SUM(CASE WHEN v.choice=q.answer THEN 1 ELSE 0 END) correct,t.total total,MAX(v.answered_at) created_at
 FROM group_quiz_rounds r JOIN short_totals t ON t.round_id=r.id
 JOIN group_quiz_questions q ON q.round_id=r.id AND q.message_id IS NOT NULL
 JOIN group_quiz_votes v ON v.round_id=r.id AND v.position=q.position
 WHERE r.status='closed' AND v.user_id NOT GLOB '*[^0-9]*' AND CAST(v.user_id AS INTEGER)>0
 GROUP BY r.id,v.user_id
)`
const aliases:Record<string,string[]>={all:[],student:['student','matematika','president','logic','olympiad'],teacher:['teacher'],school:['school','director-exam'], 'director-exam':['director-exam'],preschool:['preschool','mtt-teacher'],'mtt-teacher':['mtt-teacher'],technical:['technical'],matematika:['matematika'],english:['english'],president:['president'],logic:['logic'],olympiad:['olympiad']}
function shortName(value:unknown){
 const parts=String(value??'').trim().split(/\s+/).filter(Boolean)
 if(!parts.length)return 'Ishtirokchi'
 // Do not publish raw Telegram IDs, usernames or full surnames from group chats.
 const first=parts[0].replace(/^@/,'')
 return first.slice(0,35)+(parts.length>1?' '+parts.slice(1,3).map(p=>p[0]+'.').join(' '):'')
}
type Row={telegram_id:string;display_name:string|null;xp:number;tests_count:number;group_tests:number;app_tests:number;total_correct:number;total_questions:number;best_score:number;rank:number;population:number;previous_xp:number|null;group_users:number;app_users:number}
function format(r:Row){
 return {id:'rank-'+r.rank,rank:r.rank,name:shortName(r.display_name),xp:Number(r.xp),level:r.xp>=5000?6:r.xp>=3000?5:r.xp>=1800?4:r.xp>=1000?3:r.xp>=500?2:1,tests:Number(r.tests_count),groupTests:Number(r.group_tests),appTests:Number(r.app_tests),bestScore:Number(r.best_score),totalCorrect:Number(r.total_correct),totalQuestions:Number(r.total_questions),average:r.total_questions?Math.round(r.total_correct*100/r.total_questions):0}
}
export async function combinedRanking(request:Request,db:D1Database,owner:string|null,resolveChatTargets?:(ids:string[])=>Promise<Record<string,string>>){
 const u=new URL(request.url),period=u.searchParams.get('period')??'all',direction=u.searchParams.get('direction')??'all'
 if(!PERIODS.includes(period)||!DIRECTIONS.includes(direction))return Response.json({success:false,error:'Noto‘g‘ri filtr'},{status:400})
 const page=Math.max(1,Math.min(100000,Math.floor(Number(u.searchParams.get('page'))||1))),size=30
 const offset=5*3600000,local=new Date(Date.now()+offset);local.setUTCHours(0,0,0,0)
 if(period==='week')local.setUTCDate(local.getUTCDate()-(local.getUTCDay()+6)%7)
 else if(period==='month')local.setUTCDate(1)
 else if(period==='year')local.setUTCMonth(0,1)
 const since=period==='all'?0:local.getTime()-offset,ids=aliases[direction]
 const filter=ids.length?' AND category IN ('+ids.map(()=>'?').join(',')+')':''
 const query=`WITH ${GROUP_SQL}, all_scores AS (
  SELECT CAST(a.telegram_id AS TEXT) telegram_id,TRIM(COALESCE(u.first_name,'')||' '||COALESCE(u.last_name,'')) display_name,${appCategory} category,
  a.correct,a.total,a.score,a.created_at,'app' source
  FROM attempts a LEFT JOIN users u ON u.telegram_id=a.telegram_id
  WHERE a.total>0 AND a.correct BETWEEN 0 AND a.total
  UNION ALL
  SELECT telegram_id,display_name,category,correct,total,ROUND(correct*100.0/total),created_at,'group' FROM group_raw WHERE total>0
 ), filtered AS (SELECT * FROM all_scores WHERE created_at>=? ${filter}),
 totals AS (
  SELECT telegram_id,MAX(NULLIF(display_name,'')) display_name,SUM(${XP}) xp,COUNT(*) tests_count,
  SUM(source='group') group_tests,SUM(source='app') app_tests,SUM(correct) total_correct,SUM(total) total_questions,
  MAX(score) best_score,MAX(created_at) updated_at FROM filtered GROUP BY telegram_id
 ), ranked AS (
  SELECT *,ROW_NUMBER() OVER (ORDER BY xp DESC,best_score DESC,tests_count DESC,updated_at ASC,telegram_id ASC) rank,
  COUNT(*) OVER () population,SUM(group_tests>0) OVER () group_users,SUM(app_tests>0) OVER () app_users,
  LAG(xp) OVER (ORDER BY xp DESC,best_score DESC,tests_count DESC,updated_at ASC,telegram_id ASC) previous_xp FROM totals
 ) SELECT * FROM ranked WHERE rank BETWEEN ? AND ? OR telegram_id=? OR rank=1 ORDER BY rank`
 const rows=(await db.prepare(query).bind(since,...ids,(page-1)*size+1,page*size,owner??'').all<Row>()).results??[]
 const totalUsers=Number(rows[0]?.population??0),my=owner?rows.find(r=>r.telegram_id===owner):undefined
 const pageRows=rows.filter(r=>r.rank>=(page-1)*size+1&&r.rank<=page*size)
 const targets=resolveChatTargets?await resolveChatTargets(pageRows.filter(r=>r.telegram_id!==owner).map(r=>r.telegram_id)):{}
 return Response.json({success:true,ranking:pageRows.map(r=>({...format(r),chatTarget:targets[r.telegram_id]??null})),totalUsers,groupUsers:Number(rows[0]?.group_users??0),appUsers:Number(rows[0]?.app_users??0),page,pageSize:size,totalPages:Math.max(1,Math.ceil(totalUsers/size)),me:my?{...format(my),totalUsers}:null,xpToNextRank:my?Math.max(0,Number(my.previous_xp??my.xp)-my.xp):0,updatedAt:Date.now()},{headers:{'Cache-Control':'no-store'}})
}

