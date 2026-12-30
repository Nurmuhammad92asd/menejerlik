// The authenticated user's completed, server-recorded attempts. This deliberately
// does not merge unverified device practice or manufacture an attempt from XP.
import {HISTORY_DIRECTIONS} from './history-directions'
type Direction=keyof typeof HISTORY_DIRECTIONS
type Source='app'|'group'
type Row={id:string;category_id:string;topic_id:string|null;grade:number|null;direction:Direction;source:Source;correct:number;total:number;answered:number|null;created_at:number;duration_sec:number|null;score:number;population:number;sum_correct:number;sum_total:number;group_count:number;app_count:number}
const appDirection="CASE WHEN a.category_id LIKE 'president:%' THEN 'president' WHEN a.category_id LIKE 'student:%' OR a.category_id='student' THEN 'student' WHEN a.category_id LIKE 'teacher:%' OR a.category_id IN ('teacher-math','teacher') THEN 'teacher' WHEN a.category_id LIKE 'mtt-teacher:%' OR a.category_id='mtt-teacher' THEN 'mtt-teacher' WHEN a.category_id IN ('preschool','preschool-practice') THEN 'preschool' WHEN a.category_id IN ('technical','technical-practice') THEN 'technical' WHEN a.category_id IN ('matematika','english') THEN a.category_id WHEN a.category_id LIKE 'logic:%' OR a.category_id='logic' THEN 'logic' WHEN a.category_id IN ('school','director-exam','m1','m2','m3','m4','m5','m6','m7','m8','m9','m10') THEN 'school' ELSE 'other' END"
const groupDirection="CASE WHEN r.grade BETWEEN 1 AND 11 THEN 'matematika' WHEN r.grade BETWEEN 31 AND 41 THEN 'student' WHEN r.grade BETWEEN 100 AND 103 THEN 'logic' WHEN r.grade BETWEEN 104 AND 107 THEN 'olympiad' WHEN r.grade BETWEEN 108 AND 115 THEN 'president' WHEN r.grade BETWEEN 12 AND 19 THEN 'english' WHEN r.grade=22 OR r.grade BETWEEN 51 AND 65 THEN 'teacher' WHEN r.grade BETWEEN 71 AND 75 THEN 'mtt-teacher' WHEN r.grade=0 THEN 'school' WHEN r.grade=20 THEN 'preschool' WHEN r.grade=21 THEN 'technical' ELSE 'other' END"
export const PERSONAL_HISTORY_SQL=`WITH mine_timed AS (
 SELECT r.id,r.grade,SUM(CASE WHEN v.choice=q.answer THEN 1 ELSE 0 END) correct,COUNT(*) answered,MAX(v.answered_at) created_at
 FROM group_quiz_votes v JOIN group_math_rounds r ON r.id=v.round_id AND r.status='closed'
 JOIN group_math_items q ON q.round_id=v.round_id AND q.position=v.position AND q.message_id IS NOT NULL
 WHERE v.user_id=? GROUP BY r.id
), mine_short AS (
 SELECT r.id,SUM(CASE WHEN v.choice=q.answer THEN 1 ELSE 0 END) correct,COUNT(*) answered,MAX(v.answered_at) created_at
 FROM group_quiz_votes v JOIN group_quiz_rounds r ON r.id=v.round_id AND r.status='closed'
 JOIN group_quiz_questions q ON q.round_id=v.round_id AND q.position=v.position AND q.message_id IS NOT NULL
 WHERE v.user_id=? GROUP BY r.id
), attempts_mine AS (
 SELECT a.id,a.category_id,a.topic_id,NULL grade,${appDirection} direction,'app' source,a.correct,a.total,NULL answered,a.created_at,a.duration_sec
 FROM attempts a WHERE a.telegram_id=? AND a.total>0 AND a.correct BETWEEN 0 AND a.total
 UNION ALL
 SELECT 'timed:'||r.id,'group',NULL,r.grade,${groupDirection},'group',r.correct,
 (SELECT COUNT(*) FROM group_math_items q WHERE q.round_id=r.id AND q.message_id IS NOT NULL),r.answered,r.created_at,NULL FROM mine_timed r
 UNION ALL
 SELECT 'short:'||r.id,'group',NULL,NULL,'technical','group',r.correct,
 (SELECT COUNT(*) FROM group_quiz_questions q WHERE q.round_id=r.id AND q.message_id IS NOT NULL),r.answered,r.created_at,NULL FROM mine_short r
), filtered AS (
 SELECT *,ROUND(correct*100.0/total) score FROM attempts_mine
 WHERE total>0 AND correct BETWEEN 0 AND total AND created_at>=? AND (?='all' OR source=?) AND (?='all' OR direction=?)
), measured AS (
 SELECT *,COUNT(*) OVER () population,SUM(correct) OVER () sum_correct,SUM(total) OVER () sum_total,
 SUM(source='group') OVER () group_count,SUM(source='app') OVER () app_count FROM filtered
)`
const fallback=(r:Row)=>HISTORY_DIRECTIONS[r.direction]??'Boshqa sinovlar'
export async function personalHistory(request:Request,db:D1Database,id:string,labelApp:(r:{id:string;category_id:string;topic_id:string|null;correct:number;total:number;created_at:number})=>string|null,labelGroup:(grade:number)=>string){
 const u=new URL(request.url),rawSource=u.searchParams.get('source')??'all',source=['all','app','group'].includes(rawSource)?rawSource:'all',rawDirection=u.searchParams.get('direction')??'all',direction=Object.hasOwn(HISTORY_DIRECTIONS,rawDirection)?rawDirection:'all',period=u.searchParams.get('period')??'all',sort=u.searchParams.get('sort')??'recent'
 const page=Math.max(1,Math.min(1000,Math.floor(Number(u.searchParams.get('page'))||1))),size=12,now=Date.now(),since=period==='7'?now-7*86400000:period==='30'?now-30*86400000:0
 const order=sort==='best'?'score DESC,created_at DESC,id':sort==='lowest'?'score ASC,created_at DESC,id':'created_at DESC,id'
 const rows=(await db.prepare(PERSONAL_HISTORY_SQL+' SELECT * FROM measured ORDER BY '+order+' LIMIT ? OFFSET ?').bind(id,id,id,since,source,source,direction,direction,size,(page-1)*size).all<Row>()).results??[]
 const r=rows[0],count=r?.population??0
 const items=rows.map(a=>({id:a.id,source:a.source,direction:a.direction,title:a.source==='group'?(a.grade===null?'Texnikum · Guruh sinovi':labelGroup(a.grade)):labelApp(a)??fallback(a),correct:a.correct,total:a.total,answered:a.answered,at:a.created_at,durationSec:a.duration_sec,score:a.score}))
 return Response.json({items,total:count,page,hasNext:page*size<count,groupCount:r?.group_count??0,appCount:r?.app_count??0,accuracy:r?.sum_total?Math.round(100*r.sum_correct/r.sum_total):null},{headers:{'Cache-Control':'private, no-store'}})
}
