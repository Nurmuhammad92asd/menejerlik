import test from 'node:test'
import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'
registerHooks({resolve(specifier,context,nextResolve){try{return nextResolve(specifier,context)}catch(error){if(error.code==='ERR_MODULE_NOT_FOUND'&&specifier.startsWith('.')&&!/\.(?:ts|js|mjs)$/.test(specifier))return nextResolve(specifier+'.ts',context);throw error}}})
const { GROUP_MATH_BANK, sampleMathQuestions } = await import('../lib/group-math-bank.ts')
const { GROUP_ENGLISH_BANK } = await import('../lib/group-english-bank.ts')
const { schoolSubjects, schoolSubjectPool, selectSchoolQuestions } = await import('../lib/school-bank.ts')
const { ATTESTATION_TRACKS, attestationBank, createAttestationQuestions } = await import('../lib/attestation-practice.ts')
const { takePreschoolQuestions } = await import('../lib/preschool-practice.ts')
const { uniqueQuestions, expandBank } = await import('../lib/bank-expansion.ts')
const { technicalCompetitionBank } = await import('../lib/technical-competition.ts')
const { IMTIHON_TESTLARI } = await import('../lib/imtihon-testlari.ts')
const { getStructuredQuestions } = await import('../lib/structured-practice.ts')
const { originalLevels } = await import('../lib/original-practice.ts')
function valid(items,label){
 assert.equal(uniqueQuestions(items).length,items.length,label+' duplicate or invalid questions')
}
test('all eligible grade/subject banks have 300 unique questions and 30 per round',()=>{
 let total=0,bankCount=0
 for(let grade=1;grade<=11;grade++){
  for(const subject of schoolSubjects(grade)){
   const bank=schoolSubjectPool(subject,grade)
   assert.ok(bank.length>=300,grade+' '+subject+' '+bank.length)
   valid(bank,grade+' '+subject)
   const round=selectSchoolQuestions({grade,subjects:[subject]});assert.equal(round.length,30);valid(round,grade+' '+subject)
   total+=bank.length;bankCount++
  }
  const round=selectSchoolQuestions({grade,subjects:schoolSubjects(grade)});assert.equal(round.length,30);valid(round,'mixed '+grade)
 }
 console.log('School banks:',bankCount,'questions:',total)
})
test('English Academy and mathematics have complete expanded pools',()=>{
 for(const [code,bank] of Object.entries(GROUP_ENGLISH_BANK)){assert.ok(bank.length>=300,code+': '+bank.length);valid(bank,code)}
 for(const [grade,bank] of Object.entries(GROUP_MATH_BANK)){assert.ok(bank.length>=300,grade+': '+bank.length);valid(bank,grade);const sample=sampleMathQuestions(Number(grade));assert.equal(sample.length,30);assert.equal(sample.filter(q=>q.topicId.endsWith('-logic')).length,6)}
})
test('teacher tracks have 300 questions, preserving 21/3/6 and 35/5/10',()=>{
 let total=0
 for(const track of ATTESTATION_TRACKS){
  const bank=attestationBank(track.id);assert.ok(bank.length>=300,track.id+': '+bank.length);valid(bank,track.id);total+=bank.length
  for(const size of [30,50]){
   const items=createAttestationQuestions(track.id,size);assert.equal(items.length,size);valid(items,track.id)
   assert.deepEqual(['specialty','standard','skill'].map(part=>items.filter(q=>q.part===part).length),size===30?[21,3,6]:[35,5,10])
  }
 }
 console.log('Attestation tracks:',ATTESTATION_TRACKS.length,'questions:',total)
})
test('MTT manager pools have at least 300 and draw 30',()=>{const bank=takePreschoolQuestions(300);assert.equal(bank.length,300);valid(bank,'MTT');assert.equal(takePreschoolQuestions(30).length,30)})

test('management contest banks are at least 300',()=>{
 const banks=[expandBank(IMTIHON_TESTLARI,'director-exam'),expandBank(getStructuredQuestions(),'school-director'),technicalCompetitionBank(['t1','t2','t3','t4','t5','t6'].flatMap(id=>Object.values(originalLevels(id)).flat()))]
 for(const [i,bank] of banks.entries()){assert.ok(bank.length>=300,'management '+i+': '+bank.length);valid(bank,'management '+i)}
 console.log('Management pools:',banks.map(b=>b.length).join(', '))
})
