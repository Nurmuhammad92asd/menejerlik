// One row per real participant per completed round; no storing duplicate scores.
export type GroupRatingRow={user_id:string;display_name:string;rounds:number;answered:number;correct:number;total:number;rank:number;population:number}
const PAGE_SIZE=10
export function groupRatingPageQuery(grades:number[]){
 if(!grades.length)throw Error('Empty group rating category')
 const slots=grades.map(()=>'?').join(','),short=grades.includes(21)
 return `WITH eligible AS (
   SELECT 't:'||id round_id,id FROM group_math_rounds WHERE chat_id=? AND status='closed' AND grade IN (${slots}) AND quiz_date>=?
  ), timed_totals AS (
   SELECT e.round_id,COUNT(*) total FROM eligible e JOIN group_math_items q ON q.round_id=e.id AND q.message_id IS NOT NULL GROUP BY e.round_id
  ), rounds AS (
   SELECT e.round_id,v.user_id,MAX(v.display_name) display_name,COUNT(*) answered,SUM(CASE WHEN v.choice=q.answer THEN 1 ELSE 0 END) correct,t.total
   FROM eligible e JOIN timed_totals t ON t.round_id=e.round_id
   JOIN group_math_items q ON q.round_id=e.id AND q.message_id IS NOT NULL JOIN group_quiz_votes v ON v.round_id=q.round_id AND v.position=q.position
   GROUP BY e.round_id,v.user_id
   ${short?`UNION ALL SELECT 's:'||r.id,v.user_id,MAX(v.display_name),COUNT(*),SUM(CASE WHEN v.choice=q.answer THEN 1 ELSE 0 END),
   (SELECT COUNT(*) FROM group_quiz_questions x WHERE x.round_id=r.id AND x.message_id IS NOT NULL)
   FROM group_quiz_rounds r JOIN group_quiz_questions q ON q.round_id=r.id AND q.message_id IS NOT NULL
   JOIN group_quiz_votes v ON v.round_id=q.round_id AND v.position=q.position
   WHERE r.chat_id=? AND r.status='closed' AND r.quiz_date>=? GROUP BY r.id,v.user_id`:''}
  ), totals AS (
   SELECT user_id,MAX(display_name) display_name,COUNT(*) rounds,SUM(answered) answered,SUM(correct) correct,SUM(total) total
   FROM rounds WHERE user_id NOT GLOB '*[^0-9]*' AND CAST(user_id AS INTEGER)>0 GROUP BY user_id
  ), ranked AS (
   SELECT *,ROW_NUMBER() OVER(ORDER BY correct DESC,answered DESC,user_id ASC) rank,COUNT(*) OVER() population FROM totals
  ) SELECT * FROM ranked WHERE rank BETWEEN ? AND ? OR rank=1 ORDER BY rank`
}
export async function readGroupRatingPage(db:D1Database,chatId:string,grades:number[],since:string,requested=1){
 let page=Number.isFinite(requested)?Math.max(1,Math.min(100000,Math.trunc(requested))):1
 const sql=groupRatingPageQuery(grades),args=[chatId,...grades,since,...(grades.includes(21)?[chatId,since]:[])]
 const read=async(p:number)=>(await db.prepare(sql).bind(...args,(p-1)*PAGE_SIZE+1,p*PAGE_SIZE).all<GroupRatingRow>()).results??[]
 let rows=await read(page)
 const population=Number(rows[0]?.population??0),pages=Math.max(1,Math.ceil(population/PAGE_SIZE))
 if(page>pages){page=pages;rows=page===1&&population===0?[]:await read(page)}
 return {page,pages,population,rows:rows.filter(r=>r.rank>=(page-1)*PAGE_SIZE+1&&r.rank<=page*PAGE_SIZE)}
}
