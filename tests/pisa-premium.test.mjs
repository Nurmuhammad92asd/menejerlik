import {test} from 'node:test'
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {QUESTIONS} from '../components/pisa/data.ts'
import {LESSONS} from '../components/pisa/lessons.ts'
import {pickRankedQuestion,nextDifficulty,TEST_LENGTH,clampDifficulty} from '../components/pisa/engine.ts'
import {rankAnswers,pisaRankedApi} from '../lib/pisa-ranked.ts'
const domains=['mathematics','reading','science','problem-solving']
test('existing question bank and lessons retain valid unique questions and options',()=>{
 assert.ok(QUESTIONS.length>=50);assert.equal(new Set(QUESTIONS.map(q=>q.id)).size,QUESTIONS.length)
 for(const domain of domains){assert.ok(QUESTIONS.some(q=>q.domain===domain));assert.ok(LESSONS.some(l=>l.domain===domain))}
 for(const q of QUESTIONS){assert.ok(q.options.length>=2);assert.ok(q.correct>=0&&q.correct<q.options.length);assert.ok(q.difficulty>=1&&q.difficulty<=8)}
})
test('unchanged ranked engine generates reproducible eight-question paper and validates answers',()=>{
 const now=Date.now(),session={id:'session',owner:'owner',domain:null,initial_level:3,started_at:now-3000,submitted_at:null}
 const used=[],answers=[];let level=clampDifficulty(3),streak=0
 for(let i=0;i<TEST_LENGTH;i++){const q=pickRankedQuestion(QUESTIONS,level,used,session.id);answers.push({questionId:q.id,selected:q.correct,usedHint:false});used.push(q.id);const n=nextDifficulty(level,true,streak);level=n.difficulty;streak=n.streak}
 assert.equal(new Set(used).size,TEST_LENGTH);assert.equal(rankAnswers(session,answers,now).correct,TEST_LENGTH)
 assert.equal(rankAnswers(session,answers.slice(0,3),now),null)
 assert.equal(rankAnswers(session,[{...answers[0],questionId:'wrong'},...answers.slice(1)],now),null)
})
test('ranking pagination retains true rank and own placement outside current page',async()=>{
 const sql=new DatabaseSync(':memory:')
 const db={prepare(query){return statement([]);function statement(args){return{bind(...a){return statement(a)},async run(){return{meta:sql.prepare(query).run(...args)}},async all(){return{results:sql.prepare(query).all(...args)}}}}}}
 const request=p=>new Request('https://example.test/api/pisa/leaderboard?'+p)
 await pisaRankedApi(request(''),db,null)
 const insert=sql.prepare('INSERT INTO pisa_ranked_sessions VALUES(?,?,?,?,?,?,?,?,?,?)')
 for(let i=1;i<=35;i++)insert.run('id'+i,'owner'+i,null,3,1,2,1000-i,6,8,4)
 const first=await (await pisaRankedApi(request('limit=20&page=1'),db,'owner35')).json()
 assert.equal(first.totalUsers,35);assert.equal(first.totalPages,2);assert.equal(first.me.rank,35);assert.equal(first.leaderboard.length,20)
 const second=await (await pisaRankedApi(request('limit=20&page=2'),db,'owner35')).json()
 assert.equal(second.leaderboard[0].rank,21);assert.equal(second.leaderboard[14].rank,35);assert.equal(second.me.userId,'owner35')
})
