import test from 'node:test';
import assert from 'node:assert/strict';
import { dailyAnnouncement, DAILY_ANNOUNCEMENTS, ANNOUNCE_BATCH, ANNOUNCE_START_HOUR, ANNOUNCE_END_HOUR } from '../lib/daily-announcements.ts';

test('all 14 rotating announcements are distinct, truthful and contain group guidance',()=>{
 const messages=Array.from({length:14},(_,i)=>dailyAnnouncement(new Date(Date.UTC(2026,11,27+i)).toISOString().slice(0,10)));
 assert.equal(new Set(messages).size,14);
 assert.equal(DAILY_ANNOUNCEMENTS.length,14);
 for(const text of messages){assert.match(text,/Ishtirok bepul/);assert.match(text,/\/start/);assert.match(text,/administrator/);}
 assert.equal(dailyAnnouncement('2026-12-27'),dailyAnnouncement('2027-01-10'));
});
test('bounded batch and quiet hours',()=>{assert.equal(ANNOUNCE_BATCH,16);assert.equal(ANNOUNCE_START_HOUR,10);assert.equal(ANNOUNCE_END_HOUR,22);});
