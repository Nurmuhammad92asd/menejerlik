import {test} from 'node:test'
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import {communityChatApi,validateChatText,purgeCommunityChat} from '../lib/community-chat.ts'
import {personalPanel,personalPanelKeyboard,personalPeriod,ownPrivateChat} from '../lib/bot-personal-panel.ts'
function database(){
 const sql=new DatabaseSync(':memory:')
 sql.exec(readFileSync(new URL('../migrations/0003_community_chat.sql',import.meta.url),'utf8'))
 const db={prepare(query){return statement([]);function statement(args){return {bind(...a){return statement(a)},async all(){return {results:sql.prepare(query).all(...args)}},async first(){return sql.prepare(query).get(...args)??null},async run(){return {meta:sql.prepare(query).run(...args)}}}}},async batch(items){return Promise.all(items.map(i=>i.run()))}}
 return {db,sql}
}
const user=(owner,admin=false)=>({owner,admin})
const a=user('aaaa1111'),b=user('bbbb2222'),c=user('cccc3333'),admin=user('dddd4444',true)
const get=(db,actor,query='room=study')=>communityChatApi(new Request('https://test/api?'+query),db,actor)
const post=(db,actor,body)=>communityChatApi(new Request('https://test/api',{method:'POST',body:JSON.stringify(body)}),db,actor)
test('chat authentication, room separation, pseudonyms and rate limiting',async()=>{
 const {db}=database()
 assert.equal((await get(db,null)).status,401)
 assert.equal((await post(db,a,{action:'send',room:'study',text:'Salom, matematika savolim bor.'})).status,201)
 assert.equal((await post(db,a,{action:'send',room:'study',text:'Yana salom'})).status,429)
 const data=await (await get(db,b)).json();assert.equal(data.items.length,1);assert.equal(data.items[0].alias,'Bilimdon AAAA1111');assert.equal(data.items[0].mine,false);assert.ok(!('owner' in data.items[0]))
 assert.equal((await (await get(db,a)).json()).items[0].mine,true)
 assert.equal((await (await get(db,b,'room=school')).json()).items.length,0)
 assert.equal((await get(db,b,'view=reports')).status,403)
 assert.equal((await post(db,b,{action:'remove',id:data.items[0].id})).status,403)
})
test('reports are unique, two reporters hide messages, moderators can review; blocks hide author',async()=>{
 const {db,sql}=database()
 let r=await (await post(db,a,{action:'send',room:'study',text:'Savol matni'})).json()
 assert.equal((await post(db,b,{action:'report',id:r.id})).status,200)
 await post(db,b,{action:'report',id:r.id})
 assert.equal((await (await get(db,c)).json()).items.length,1)
 assert.equal((await (await get(db,b)).json()).items.length,0)
 await post(db,c,{action:'report',id:r.id})
 assert.equal((await (await get(db,a)).json()).items.length,0)
 assert.equal((await (await get(db,admin,'view=reports')).json()).items[0].reports,2)
 sql.prepare('UPDATE community_messages SET created_at=?').run(Date.now()-5000)
 r=await (await post(db,a,{action:'send',room:'school',text:'Maktab bo‘yicha savol'})).json()
 assert.equal((await post(db,b,{action:'block',id:r.id})).status,200)
 assert.equal((await (await get(db,b,'room=school')).json()).items.length,0)
 assert.equal((await (await get(db,c,'room=school')).json()).items.length,1)
 await post(db,a,{action:'remove',id:r.id})
 assert.equal((await (await get(db,c,'room=school')).json()).items.length,0)
 sql.prepare('UPDATE community_messages SET created_at=?').run(Date.now()-8*86400000)
 await purgeCommunityChat(db)
 assert.equal(sql.prepare('SELECT COUNT(*) n FROM community_messages').get().n,0)
 assert.equal(sql.prepare('SELECT COUNT(*) n FROM community_reports').get().n,0)
})
test('chat refuses contact, link, empty and oversized messages',()=>{
 for(const value of ['','https://example.com','@user','+998 90 123 45 67','t.me/test','x'.repeat(501)])assert.equal(validateChatText(value),null)
 assert.equal(validateChatText('2 + 3 = 5'),'2 + 3 = 5')
})
test('private panel guards identity and shows authentic numbers, escapes HTML',()=>{
 assert.equal(ownPrivateChat({id:1,type:'private'},{id:1}),true)
 assert.equal(ownPrivateChat({id:1,type:'group'},{id:1}),false)
 assert.equal(ownPrivateChat({id:1,type:'private'},{id:2}),false)
 assert.equal(personalPeriod('junk'),'all')
 const summary={items:[{title:'<a>Math',source:'group',correct:2,total:5,score:40,at:1}],total:1,appCount:0,groupCount:1,accuracy:40}
 assert.match(personalPanel(summary,'7'),/&lt;a&gt;Math.*2\/5/)
 assert.match(personalPanel(summary,'30',true),/40%/)
 assert.match(personalPanel({...summary,total:0,items:[],accuracy:null},'all'),/Hozircha/)
 assert.ok(personalPanelKeyboard('7','https://test').inline_keyboard.flat().some(x=>x.callback_data==='pm:results:30'))
})
