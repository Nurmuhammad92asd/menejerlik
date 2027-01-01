import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {DatabaseSync} from 'node:sqlite'
import {processDelivery,purgeDeliveries,DELIVERY_LEASE_MS,DELIVERY_RETENTION_MS} from '../lib/telegram-delivery.ts'

function database(){
  const sql=new DatabaseSync(':memory:')
  sql.exec(readFileSync(new URL('../migrations/0027_telegram_delivery.sql',import.meta.url),'utf8'))
  const db={prepare(query){return statement([]);function statement(args){return {
    bind(...values){return statement(values)},
    async first(){return sql.prepare(query).get(...args)??null},
    async run(){return {meta:sql.prepare(query).run(...args)}}
  }}}}
  return {sql,db}
}

test('concurrent delivery is busy, completed delivery is acknowledged without rerunning',async()=>{
  const {db}=database()
  let release,entered,calls=0
  const started=new Promise(resolve=>{entered=resolve})
  const hold=new Promise(resolve=>{release=resolve})
  const first=processDelivery(db,42,async()=>{calls++;entered();await hold})
  await started
  assert.equal(await processDelivery(db,42,async()=>{calls++}),'busy')
  release()
  assert.equal(await first,'processed')
  assert.equal(await processDelivery(db,42,async()=>{calls++}),'duplicate')
  assert.equal(await processDelivery(db,43,async()=>{calls++}),'processed')
  assert.equal(calls,2)
})

test('failed delivery can be retried and invalid update IDs are rejected',async()=>{
  const {db}=database()
  await assert.rejects(processDelivery(db,8,async()=>{throw Error('temporary')}),/temporary/)
  assert.equal(await processDelivery(db,8,async()=>{}),'processed')
  for(const value of [null,undefined,-1,1.25,'8',Number.MAX_SAFE_INTEGER+1]){
    assert.equal(await processDelivery(db,value,async()=>assert.fail('invalid update processed')),'invalid')
  }
})

test('expired leases can be reclaimed without an old worker changing the new state',async()=>{
  const {db}=database()
  let release,entered
  const started=new Promise(resolve=>{entered=resolve})
  const hold=new Promise(resolve=>{release=resolve})
  const now=Date.now()
  const old=processDelivery(db,5,async()=>{entered();await hold},now)
  await started
  assert.equal(await processDelivery(db,5,async()=>{},now+DELIVERY_LEASE_MS-1),'busy')
  assert.equal(await processDelivery(db,5,async()=>{},now+DELIVERY_LEASE_MS),'processed')
  release()
  assert.equal(await old,'busy')
  assert.equal(await processDelivery(db,5,async()=>assert.fail('duplicate executed')),'duplicate')
})

test('retention cleanup keeps recent updates',async()=>{
  const {sql,db}=database()
  const now=Date.now()
  sql.prepare('INSERT INTO telegram_delivery VALUES(?,?,?,?)').run(1,'old',now-DELIVERY_RETENTION_MS-1,1)
  sql.prepare('INSERT INTO telegram_delivery VALUES(?,?,?,?)').run(2,'new',now-1000,1)
  await purgeDeliveries(db,now)
  assert.deepEqual(sql.prepare('SELECT update_id FROM telegram_delivery').all().map(r=>r.update_id),[2])
})
