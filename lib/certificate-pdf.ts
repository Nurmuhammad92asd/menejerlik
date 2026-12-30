import {fonts} from './olympiad-pdf-fonts'
import {drawAwardArt,AWARD_W,AWARD_H,type AwardArtData,type Point} from './certificate-art'
type Font={b64:string;glyphs:Record<string,number[]>;bbox:number[];ascent:number;descent:number}
const fontData=fonts as Record<'bold'|'regular',Font>
const dec=(s:string)=>{const b=atob(s),out=new Uint8Array(b.length);for(let i=0;i<b.length;i++)out[i]=b.charCodeAt(i);return out}
const enc=new TextEncoder()
const hex=(n:number)=>n.toString(16).padStart(4,'0').toUpperCase()
const n=(x:number)=>Number(x.toFixed(3)).toString()
const rgb=(s:string)=>[1,3,5].map(i=>n(parseInt(s.slice(i,i+2),16)/255)).join(' ')
export function renderAwardPdf(c:AwardArtData):Uint8Array{
 const W=AWARD_W,H=AWARD_H,commands:string[]=[]
 const sx=842/W,sy=595/H
 const txt=(s:string,x:number,y:number,size:number,color:string,bold=false,max=1280,left=false)=>{
  const f=fontData[bold?'bold':'regular'],data=Array.from(s.normalize('NFC'),ch=>f.glyphs[String(ch.codePointAt(0))]??f.glyphs['63'])
  const width=data.reduce((v,g)=>v+g[1],0)*size/1000,scale=Math.min(1,max/Math.max(1,width)),xx=left?x:x-width*scale/2
  commands.push('BT /'+(bold?'F1':'F2')+' '+n(size*sy)+' Tf '+rgb(color)+' rg '+n(scale*sx/sy)+' 0 0 1 '+n(xx*sx)+' '+n((H-y)*sy)+' Tm <'+data.map(g=>hex(g[0])).join('')+'> Tj ET')
 }

 const rect=(x:number,y:number,w:number,h:number,color:string)=>commands.push(rgb(color)+' rg '+[n(x*sx),n((H-y-h)*sy),n(w*sx),n(h*sy),'re f'].join(' '))
 const frame=(x:number,y:number,w:number,h:number,color:string,lw:number)=>commands.push(rgb(color)+' RG '+n(lw*sx)+' w '+[n(x*sx),n((H-y-h)*sy),n(w*sx),n(h*sy),'re S'].join(' '))
 const line=(x:number,y:number,x2:number,y2:number,color:string,lw:number)=>commands.push(rgb(color)+' RG '+n(lw*sx)+' w '+[n(x*sx),n((H-y)*sy),'m',n(x2*sx),n((H-y2)*sy),'l S'].join(' '))
 const poly=(points:Point[],fill:string|null,stroke?:string,lw=1)=>{
  if(!points.length)return
  commands.push((fill?rgb(fill)+' rg ':'')+(stroke?rgb(stroke)+' RG '+n(lw*sx)+' w ':'')+points.map(([x,y],i)=>n(x*sx)+' '+n((H-y)*sy)+(i?' l':' m')).join(' ')+' h '+(fill?(stroke?'B':'f'):'S'))
 }
 drawAwardArt({rect,frame,line,poly,text:txt},c)
 const chunks:Uint8Array[]=[],offsets:number[]=[0];let length=0
 const push=(s:string|Uint8Array)=>{const b=typeof s==='string'?enc.encode(s):s;chunks.push(b);length+=b.length}
 const obj=(id:number,body:string)=>{offsets[id]=length;push(id+' 0 obj\n'+body+'\nendobj\n')}
 const stream=(id:number,dict:string,b:Uint8Array)=>{offsets[id]=length;push(id+' 0 obj\n<< '+dict+' /Length '+b.length+' >>\nstream\n');push(b);push('\nendstream\nendobj\n')}
 push('%PDF-1.4\n')
 obj(1,'<< /Type /Catalog /Pages 2 0 R >>')
 obj(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>')
 obj(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 842 595] /Resources << /Font << /F1 6 0 R /F2 11 0 R >> >> /Contents 5 0 R >>')
 obj(4,'<< >>')
 stream(5,'',enc.encode(commands.join('\n')))
 function font(key:'bold'|'regular',id:number,name:string){
  const f=fontData[key],byGid=new Map<number,{cp:number;w:number}>()
  for(const [cp,[gid,w]] of Object.entries(f.glyphs))if(!byGid.has(gid))byGid.set(gid,{cp:Number(cp),w})
  const ordered=[...byGid.entries()].sort((a,b)=>a[0]-b[0])
  const widths=ordered.map(([gid,{w}])=>gid+' ['+w+']').join(' ')
  obj(id,'<< /Type /Font /Subtype /Type0 /BaseFont /'+name+' /Encoding /Identity-H /DescendantFonts ['+(id+1)+' 0 R] /ToUnicode '+(id+4)+' 0 R >>')
  obj(id+1,'<< /Type /Font /Subtype /CIDFontType2 /BaseFont /'+name+' /CIDSystemInfo << /Registry (Adobe) /Ordering (Identity) /Supplement 0 >> /FontDescriptor '+(id+2)+' 0 R /CIDToGIDMap /Identity /DW 1000 /W ['+widths+'] >>')
  obj(id+2,'<< /Type /FontDescriptor /FontName /'+name+' /Flags 32 /FontBBox ['+f.bbox.join(' ')+'] /ItalicAngle 0 /Ascent '+f.ascent+' /Descent '+f.descent+' /CapHeight 730 /StemV 80 /FontFile2 '+(id+3)+' 0 R >>')
  const bytes=dec(f.b64);stream(id+3,'/Length1 '+bytes.length,bytes)
  const cmap=['/CIDInit /ProcSet findresource begin','12 dict begin begincmap','/CIDSystemInfo << /Registry (Adobe) /Ordering (UCS) /Supplement 0 >> def','/CMapName /Identity-UCS def /CMapType 2 def','1 begincodespacerange <0000> <FFFF> endcodespacerange']
  for(let i=0;i<ordered.length;i+=100){const part=ordered.slice(i,i+100);cmap.push(part.length+' beginbfchar',...part.map(([g,{cp}])=>'<'+hex(g)+'> <'+hex(cp)+'>'),'endbfchar')}
  cmap.push('endcmap CMapName currentdict /CMap defineresource pop end end');stream(id+4,'',enc.encode(cmap.join('\n')))
 }
 font('bold',6,'DejaVuSerif-Bold');font('regular',11,'DejaVuSans')
 const xref=length;push('xref\n0 16\n0000000000 65535 f \n');for(let i=1;i<16;i++)push(String(offsets[i]).padStart(10,'0')+' 00000 n \n')
 push('trailer\n<< /Size 16 /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n')
 const result=new Uint8Array(length);let pos=0;for(const b of chunks){result.set(b,pos);pos+=b.length}return result
}

