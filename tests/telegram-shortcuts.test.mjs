import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {TEST_SHORTCUTS,shortcutService,shortcutKeyboard} from '../lib/telegram-shortcuts.ts'
test('every bot shortcut maps to an existing mini app service',()=>{
 const source=readFileSync(new URL('../components/menejerlik-hub.tsx',import.meta.url),'utf8')
 const ids=new Set()
 for(const item of TEST_SHORTCUTS.flat()){
  assert.ok(!ids.has(item.id));ids.add(item.id)
  assert.equal(shortcutService(item.id),item.service)
  assert.ok(source.includes("title:'"+item.service+"'"),item.service)
 }
 assert.equal(shortcutService('presentation'),'Taqdimot yaratish')
 assert.ok(source.includes("title:'Taqdimot yaratish'"))
 for(const bad of ['__proto__','chat','unknown',null,1])assert.equal(shortcutService(bad),undefined)
 assert.equal(shortcutKeyboard('https://example.com').inline_keyboard[0][0].web_app.url,'https://example.com?section=students')
})
