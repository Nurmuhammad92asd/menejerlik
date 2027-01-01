import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import ts from 'typescript'
const files=['slide-creator.tsx','slide-viewer.tsx','draft-library.tsx','slide-renderer.tsx','rehearsal-studio.tsx']
for(const name of files)test('Presentation UI compiles: '+name,()=>{
 const source=readFileSync(new URL('../components/slides/'+name,import.meta.url),'utf8')
 const result=ts.transpileModule(source,{fileName:name,reportDiagnostics:true,compilerOptions:{jsx:ts.JsxEmit.ReactJSX,target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext}})
 const errors=(result.diagnostics??[]).filter(d=>d.category===ts.DiagnosticCategory.Error)
 assert.equal(errors.length,0,errors.map(d=>ts.flattenDiagnosticMessageText(d.messageText,'\n')).join('\n'))
})
