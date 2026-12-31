// Shared vector award artwork for Telegram PDFs and Mini App canvas previews.
// All motifs are original geometry, not official school or government insignia.
export type AwardTheme={id:string;name:string;deep:string;accent:string;paper:string;soft:string;motif:'network'|'ribbon'|'geometry'|'orbit'|'book'|'leaf'|'grid'|'wave'|'shield'|'steps'|'sun'|'star'}
const theme=(id:string,name:string,deep:string,accent:string,paper:string,soft:string,motif:AwardTheme['motif']):AwardTheme=>({id,name,deep,accent,paper,soft,motif})
const THEMES={
 logic:theme('logic','MANTIQ VA IQ','#382463','#a66ad1','#fcf8ff','#e8d9fa','network'),
 olympiad:theme('olympiad','MATEMATIKA OLIMPIADASI','#172d49','#bf8a30','#fffaf0','#f1deb1','ribbon'),
 presidentMath:theme('president-math','PREZIDENT MAKTABIGA TAYYORLOV','#163b48','#d2a059','#fcfaf2','#f4e2ba','geometry'),
 presidentEnglish:theme('president-english','PREZIDENT MAKTABIGA TAYYORLOV','#23366a','#b47cc9','#faf7ff','#e7d9f5','orbit'),
 presidentThinking:theme('president-thinking','PREZIDENT MAKTABIGA TAYYORLOV','#234254','#51a9bc','#f4fcfd','#ccedf1','orbit'),
 director:theme('director','TA’LIM BOSHQARUVI','#142c46','#b89453','#fffaf0','#eadab7','shield'),
 teacher:theme('teacher','PEDAGOGIK MAHORAT','#59314b','#ba8572','#fff8f5','#f4dfd5','book'),
 preschool:theme('preschool','MAKTABGACHA TA’LIM','#35624d','#bd9e4d','#fcfff7','#e6efd0','leaf'),
 technical:theme('technical','KASBIY TA’LIM','#274957','#71a0a8','#f5fafb','#dceef0','grid'),
 english:theme('english','ENGLISH ACADEMY','#253773','#bd657c','#fbf8ff','#f1deeb','book'),
 math:theme('math','MATEMATIKA','#144565','#468ab9','#f5fbff','#d8edf7','geometry'),
 language:theme('language','TIL VA ADABIYOT','#683d36','#c08d62','#fffaf4','#f4e4d0','book'),
 history:theme('history','TARIX VA JAMIYAT','#5b3828','#b48b4c','#fffaf1','#f1dfbb','steps'),
 science:theme('science','TABIIY VA ANIQ FANLAR','#245850','#64a79a','#f5fcf9','#dceee6','orbit'),
 informatics:theme('informatics','RAQAMLI TEXNOLOGIYALAR','#1b3d56','#458eb7','#f4faff','#d5e9f3','grid'),
 arts:theme('arts','IJOD VA SAN’AT','#732f57','#d18b6c','#fff9fa','#f6e0e8','wave'),
 sport:theme('sport','JISMONIY TARBIYA','#895029','#d39335','#fffbf1','#f5e7c8','steps'),
 ethics:theme('ethics','TARBIYA VA HUQUQ','#37503c','#8d9b56','#fbfdf5','#e7edd6','sun'),
 general:theme('general','BILIM VA IZLANISH','#164b44','#bc9853','#fffcf3','#ecdfbd','star'),
}
function norm(text:string){return text.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/[‘’ʻʼ`´']/g,'').replace(/ö/g,'o').replace(/ğ/g,'g').replace(/ş/g,'sh').replace(/ç/g,'ch')}
export function certificateTheme(subject:string,role?:string):AwardTheme{
 const s=norm(subject),r=norm(role??'')
 if(s.includes('prezident'))return /ingliz|english/.test(s)?THEMES.presidentEnglish:/fikrlash|mantiq|thinking/.test(s)?THEMES.presidentThinking:THEMES.presidentMath
 if(/olimpiada|olympiad/.test(s))return THEMES.olympiad
 if(/mantiq|iq\b|avvalgi fikrlash/.test(s))return THEMES.logic
 if(/\bmtt\b|maktabgacha|bogcha|tarbiyachi|hamshira/.test(s)||r.startsWith('mtt'))return THEMES.preschool
 if(/texnikum|kasbiy talim|professional talim/.test(s)||r==='technical')return THEMES.technical
 if(/direktor|menejer|boshqaruv|management/.test(s)||r==='director')return THEMES.director
 if(/attestatsiya|pedagog|oqituvchi/.test(s)||r==='teacher')return THEMES.teacher
 if(/ingliz|english/.test(s))return THEMES.english
 if(/aralash fanlar/.test(s))return THEMES.general
 if(/matematika|algebra|geometriya/.test(s))return THEMES.math
 if(/ona tili|rus tili|adabiyot|oqish savodxonligi|uzbek tili|til va/.test(s))return THEMES.language
 if(/tarix|geografiya|iqtisodiyot/.test(s))return THEMES.history
 if(/informatika|texnologiya|chizmachilik/.test(s))return THEMES.informatics
 if(/fizika|kimyo|biologiya|tabiiy|astronomiya/.test(s))return THEMES.science
 if(/musiqa|tasviriy|sanat/.test(s))return THEMES.arts
 if(/jismoniy|sport/.test(s))return THEMES.sport
 if(/tarbiya|huquq/.test(s))return THEMES.ethics
 return THEMES.general
}
export const AWARD_W=1600,AWARD_H=1131
export type Point=[number,number]
export type Art={rect(x:number,y:number,w:number,h:number,color:string):void;frame(x:number,y:number,w:number,h:number,color:string,width:number):void;line(x:number,y:number,x2:number,y2:number,color:string,width:number):void;poly(points:Point[],fill:string|null,stroke?:string,width?:number):void;text(s:string,x:number,y:number,size:number,color:string,bold?:boolean,max?:number,left?:boolean):void}
export type AwardArtData={subject:string;role?:string;name:string;school:string;region:string;district:string;detail?:string;correct:number;total:number;id:string;date:string;kind:'achievement'|'olympiad';rank?:number;stage?:string;qr:boolean[][];sample?:boolean}
// Each subject has its own composition, silhouette and ornament, not just a palette.
type Layout='left'|'right'|'arch'|'editorial'|'organic'|'classic'
const layouts:Record<string,Layout>={
 logic:'left',olympiad:'arch','president-math':'editorial','president-english':'classic','president-thinking':'right',
 director:'left',teacher:'classic',preschool:'organic',technical:'editorial',english:'editorial',math:'classic',
 language:'left',history:'arch',science:'organic',informatics:'right',arts:'organic',sport:'right',ethics:'arch',general:'classic'
}
export function drawAwardArt(a:Art,c:AwardArtData){
 const t=certificateTheme(c.subject,c.kind==='olympiad'?c.role:undefined),{deep,accent,paper,soft}=t
 const ink='#162735', white='#ffffff'
 const medal=c.kind==='olympiad'&&(c.rank??0)>=1&&(c.rank??0)<=3&&c.correct>0
 const podium=medal?([{edge:'#a77824',fill:'#f3dfa1',ink:'#604112'},{edge:'#728295',fill:'#e7eef4',ink:'#34485a'},{edge:'#9d603a',fill:'#efd3ba',ink:'#694129'}][c.rank!-1]):null
 const layout=medal?'arch':layouts[t.id]??'classic'
 const edge=podium?.edge??accent
 const {rect,frame,poly,text:txt}=a
 const line=(x:number,y:number,x2:number,y2:number,col=accent,w=2)=>a.line(x,y,x2,y2,col,w)
 const circle=(x:number,y:number,r:number,fill:string|null,stroke?:string,w=2)=>poly(Array.from({length:48},(_,i)=>[x+r*Math.cos(i*Math.PI/24),y+r*Math.sin(i*Math.PI/24)] as Point),fill,stroke,w)
 const rad=(x:number,y:number,r:number,n:number,inner=r)=>Array.from({length:n*2},(_,i)=>{const q=i*Math.PI/n-Math.PI/2,d=i%2?inner:r;return [x+d*Math.cos(q),y+d*Math.sin(q)] as Point})
 const mark=(x:number,y:number,r:number,cl:string)=>poly([[x,y-r],[x+r,y],[x,y+r],[x-r,y]],cl)
 const percent=c.total>0?(Math.floor(c.correct/c.total*1000)/10).toFixed(1)+'%':'—'
 const result=c.kind==='olympiad'?String(c.rank??'—'):percent
 const title=medal?c.rank+'-O‘RIN DIPLOMI':c.kind==='olympiad'?'ISHTIROK SERTIFIKATI':'MAXSUS SERTIFIKAT'
 const reason=medal?'Olimpiadada faxrli o‘rin egallagani uchun':c.kind==='olympiad'?'Olimpiadada faol ishtirok etgani uchun':'Test sinovida 70 foizdan yuqori natija uchun'
 const location=c.region+' · '+c.district
 const disclaimer=c.sample?'NAMUNA — haqiqiy sertifikat emas':'BILIM AI ichki rag‘batlantiruvchi hujjati. Rasmiy maqomga ega emas.'
 // Original, subject-specific line artwork. Coordinates are relative to the emblem.
 const emblem=(x:number,y:number,r:number,cl:string)=>{
  const L=(x1:number,y1:number,x2:number,y2:number,w=3)=>line(x+x1*r,y+y1*r,x+x2*r,y+y2*r,cl,w)
  const C=(x1:number,y1:number,rr:number,filled=false)=>circle(x+x1*r,y+y1*r,rr*r,filled?cl:null,cl,2.8)
  const P=(p:Point[],fill=false)=>poly(p.map(([u,v])=>[x+u*r,y+v*r] as Point),fill?cl:null,cl,3)
  if(medal){poly(rad(x,y,r,16,r*.86),podium!.fill,edge,3);C(0,0,.76);txt(['','I','II','III'][c.rank!],x,y+r*.25,r*.85,podium!.ink,true,r*1.35);return}
  switch(t.id){
   case 'logic': {const ps:Point[]=[[-.8,-.25],[-.4,-.8],[.55,-.7],[.85,.15],[.2,.8],[-.75,.55]];ps.forEach(([u,v],i)=>{const [z,w]=ps[(i+1)%ps.length];L(u,v,z,w);L(u,v,0,0);C(u,v,.065,true)});C(0,0,.12,true);break}
   case 'olympiad': P([[-.65,-.45],[.65,-.45],[.45,.1],[0,.45],[-.45,.1]]);L(0,.45,0,.73);L(-.4,.73,.4,.73,5);P([[-.65,-.35],[-.95,-.35],[-.85,.03],[-.45,.2]]);P([[.65,-.35],[.95,-.35],[.85,.03],[.45,.2]]);break
   case 'president-math': P([[-.8,.65],[0,-.8],[.8,.65]]);P([[-.4,.65],[0,-.08],[.4,.65]]);L(0,-.8,0,.65);C(0,-.08,.08,true);break
   case 'president-english': P([[-.88,-.55],[.88,-.55],[.88,.35],[.3,.35],[0,.75],[-.12,.35],[-.88,.35]]);txt('A+',x,y+r*.14,r*.7,cl,true,r*1.4);break
   case 'president-thinking': for(let i=0;i<4;i++){const q=i*Math.PI/2;P(Array.from({length:4},(_,j)=>{const p=q+j*Math.PI/2;return [.42*Math.cos(q)+.31*Math.cos(p),.42*Math.sin(q)+.31*Math.sin(p)] as Point}))}C(0,0,.12,true);break
   case 'director': P([[-.72,-.7],[.72,-.7],[.63,.25],[0,.86],[-.63,.25]]);L(-.36,.02,-.08,.3,5);L(-.08,.3,.45,-.3,5);break
   case 'teacher': P([[-.8,-.52],[-.12,-.35],[-.12,.62],[-.8,.4]]);P([[.12,-.35],[.8,-.52],[.8,.4],[.12,.62]]);for(let i=0;i<3;i++){L(-.65,-.28+i*.22,-.27,-.17+i*.22,2);L(.27,-.17+i*.22,.65,-.28+i*.22,2)}break
   case 'preschool': C(0,-.42,.22);for(let i=0;i<6;i++){const q=i*Math.PI/3;C(.43*Math.cos(q),-.42+.43*Math.sin(q),.22)}L(0,.12,0,.9,4);P([[0,.67],[-.72,.45],[-.48,.83]]);P([[0,.68],[.72,.45],[.48,.83]]);break
   case 'technical': C(0,0,.72);C(0,0,.26);for(let i=0;i<8;i++){const q=i*Math.PI/4;L(.7*Math.cos(q),.7*Math.sin(q),.94*Math.cos(q),.94*Math.sin(q),7)}break
   case 'english': C(0,0,.85);L(-.84,0,.84,2);L(0,-.84,0,.84,2);C(0,0,.48);txt('EN',x,y+r*.17,r*.42,cl,true,r*.8);break
   case 'math': txt('π',x,y+r*.49,r*1.35,cl,true,r*1.4);L(-.9,.7,.9,.7,3);break
   case 'language': P([[-.8,.66],[.55,-.7],[.82,-.43],[-.51,.78]]);L(-.51,.78,-.8,.66);L(-.8,.66,-.92,.9);L(-.92,.9,-.51,.78);L(.38,-.52,.65,-.25);break
   case 'history': P([[-.9,-.45],[0,-.85],[.9,-.45]]);L(-.9,-.4,.9,-.4,5);for(let i=0;i<4;i++)L(-.65+i*.43,-.35,-.65+i*.43,.62,6);L(-.9,.68,.9,.68,6);L(-1,.82,1,.82,3);break
   case 'science': for(let i=0;i<3;i++){const q=i*Math.PI/3;P(Array.from({length:44},(_,j)=>{const k=j*Math.PI/22,u=.88*Math.cos(k),v=.29*Math.sin(k);return [u*Math.cos(q)-v*Math.sin(q),u*Math.sin(q)+v*Math.cos(q)] as Point}))}C(0,0,.13,true);break
   case 'informatics': P([[-.8,-.66],[.8,-.66],[.8,.66],[-.8,.66]]);P([[-.35,-.3],[-.65,0],[-.35,.3]]);P([[.35,-.3],[.65,0],[.35,.3]]);L(.15,-.42,-.15,.42);break
   case 'arts': P([[-.86,-.2],[-.55,-.7],[.1,-.85],[.73,-.48],[.87,.06],[.5,.5],[.15,.35],[-.05,.7],[-.68,.5]]);for(const [u,v] of [[-.48,-.24],[-.12,-.5],[.35,-.38],[.52,.04]])C(u,v,.12,true);break
   case 'sport': C(0,-.65,.16,true);L(0,-.42,-.23,.1,6);L(-.23,.1,.45,.32,6);L(.45,.32,.1,.88,6);L(-.23,.1,-.78,.7,6);L(0,-.42,.48,-.13,5);L(0,-.42,-.6,-.24,5);break
   case 'ethics': L(0,-.78,0,.72,4);L(-.72,-.4,.72,-.4,4);L(-.65,-.4,-.95,.28);L(-.65,-.4,-.35,.28);L(.65,-.4,.35,.28);L(.65,-.4,.95,.28);P([[-.95,.28],[-.35,.28],[-.65,.55]]);P([[.35,.28],[.95,.28],[.65,.55]]);L(-.45,.75,.45,.75,5);break
   default: poly(rad(x,y,r,5,r*.43),null,cl,4)
  }
 }
 const qr=(x:number,y:number,size:number)=>{const m=c.qr,cell=size/(m.length+8);rect(x,y,size,size,white);frame(x-4,y-4,size+8,size+8,edge,1.5);for(let j=0;j<m.length;j++)for(let i=0;i<m.length;i++)if(m[j][i])rect(x+(i+4)*cell,y+(j+4)*cell,cell+.02,cell+.02,'#111827')}
 const brand=(x:number,y:number,col:string,max:number,left=false)=>{txt('BILIM AI',x,y,38,col,true,max,left);txt('@topmenejerbot',x,y+32,21,col,false,max,left)}
 const metadata=(x:number,y:number,w:number,col=ink,center=false)=>{txt(c.stage?c.stage+' · Olimpiada haftasi':'BERILGAN SANA',x,y,18,col,true,w,!center);txt(c.date,x,y+33,27,col,true,w,!center);txt('NOYOB HUJJAT KODI',x,y+67,17,col,false,w,!center);txt(c.id,x,y+95,22,col,false,w,!center)}
 const identity=(x:number,y:number,w:number,left=false)=>{txt(c.name,x,y,61,ink,true,w,left);txt(c.school+(c.detail?' · '+c.detail:''),x,y+49,29,ink,true,w,left);txt(location,x,y+88,24,ink,false,w,left)}
 const score=(x:number,y:number,w:number,fg:string,bg:string,vertical=false)=>{rect(x,y,w,vertical?180:126,bg);if(vertical){txt('TO‘G‘RI JAVOBLAR',x+w/2,y+38,18,fg,false,w-24);txt(c.correct+' / '+c.total,x+w/2,y+77,36,fg,true,w-24);line(x+25,y+91,x+w-25,y+91,fg,1);txt(c.kind==='olympiad'?'O‘RNI':'NATIJA',x+w/2,y+120,18,fg,false,w-24);txt(result,x+w/2,y+160,38,fg,true,w-24)}else{const mid=x+w/2;line(mid,y+18,mid,y+108,fg,1);txt('TO‘G‘RI JAVOBLAR',x+w/4,y+38,18,fg,false,w/2-25);txt(c.correct+' / '+c.total,x+w/4,y+91,42,fg,true,w/2-25);txt(c.kind==='olympiad'?'O‘RNI':'NATIJA',x+w*.75,y+38,18,fg,false,w/2-25);txt(result,x+w*.75,y+91,42,fg,true,w/2-25)}}
 rect(0,0,AWARD_W,AWARD_H,paper)
 if(layout==='left'||layout==='right'){
  const left=layout==='left',rail=left?0:1190,main=left?410:0,x=main+78,w=1034,cx=x+w/2,rx=rail+205
  rect(rail,0,410,1131,deep);rect(left?397:1190,0,13,1131,edge)
  // Rail silhouettes are custom to each discipline.
  if(t.id==='logic'||t.id==='informatics'){for(let j=0;j<6;j++)for(let i=0;i<4;i++){const px=rail+35+i*110,py=28+j*52;line(px,py,px+35,py+22,accent,1);circle(px,py,3,accent)}}
  else if(t.id==='director'){for(let i=0;i<4;i++)poly([[rail+30+i*23,0],[rail+410-i*23,0],[rail+205,180-i*15]],null,edge,2)}
  else if(t.id==='language'){for(let i=0;i<5;i++)line(rail+30,40+i*22,rail+380,40+i*22,accent,1.5)}
  else if(t.id==='sport'){for(let i=0;i<4;i++)poly([[rail+i*50,0],[rail+60+i*50,0],[rail+410,180+i*18],[rail+410,230+i*18]],accent)}
  else{for(let i=0;i<5;i++)frame(rx-80-i*14,75-i*14,160+i*28,145+i*28,accent,1.2)}
  brand(rx,295,white,350);circle(rx,440,100,soft,edge,3);emblem(rx,440,64,deep)
  score(rail+40,585,330,deep,soft,true);qr(rx-91,815,182);txt('QR orqali tekshirish',rx,1030,17,white,false,350)
  frame(main+24,28,1142,1075,edge,1.5);txt(t.name,x,126,27,deep,true,w,true);line(x,148,x+w,148,edge,3)
  txt(title,x,250,t.id==='director'?77:66,deep,true,w,true);txt(reason,x,307,25,ink,false,w,true)
  identity(x,414,w,true)
  line(x,535,x+w,535,edge,2);txt('YO‘NALISH',x,590,18,deep,false,w,true);txt(c.subject,x,643,40,deep,true,w,true)
  metadata(x,792,w);line(x,916,x+w,916,edge,1.5);txt(disclaimer,x,968,17,ink,false,w,true)
  return
 }
 if(layout==='arch'){
  rect(0,0,1600,1131,deep);rect(42,42,1516,1047,paper);frame(22,22,1556,1087,edge,3)
  // Formal arch, temple columns or balanced ornamental frame.
  const arch=Array.from({length:41},(_,i)=>{const q=Math.PI+i*Math.PI/40;return [800+690*Math.cos(q),256+178*Math.sin(q)] as Point})
  poly([[110,256],...arch,[1490,256],[1490,66],[110,66]],soft)
  for(let i=0;i<3;i++)poly(Array.from({length:41},(_,j)=>{const q=Math.PI+j*Math.PI/40;return [800+(690-i*18)*Math.cos(q),256+(178-i*12)*Math.sin(q)] as Point}),null,edge,1.6)
  if(t.id==='history')for(const x of [78,1474]){rect(x,280,48,620,soft);for(let i=0;i<4;i++)line(x+8+i*10,290,x+8+i*10,890,edge,1)}
  if(t.id==='ethics')for(const x of [94,1506])for(let j=0;j<7;j++)mark(x,300+j*95,15,edge)
  if(medal){for(const d of [-1,1])poly([[800+d*28,176],[800+d*112,244],[800+d*64,226],[800+d*48,251],[800+d*6,186]],edge);if(c.rank===1){frame(58,58,1484,1015,edge,4);for(const x of [126,1474])for(let j=0;j<5;j++)poly(rad(x,320+j*106,24,6,12),edge)}else if(c.rank===2){for(const x of [75,1525])line(x,285,x,900,edge,8)}else{for(const x of [86,1514])for(let j=0;j<7;j++)mark(x,300+j*90,13,edge)}}
  circle(800,162,82,podium?.fill??paper,edge,3);emblem(800,162,60,deep)
  brand(220,130,deep,300);txt(t.name,1330,138,23,deep,true,330)
  txt(title,800,341,78,deep,true,1250);txt(reason,800,391,27,ink,false,1250)
  identity(800,478,1220)
  txt(c.subject,800,617,37,deep,true,1190);line(275,641,1325,641,edge,2)
  score(350,673,900,white,deep)
  metadata(165,865,1030);qr(1250,838,176);txt('QR orqali tekshirish',1338,1042,17,deep,false,245)
  txt(disclaimer,165,1040,17,ink,false,1025,true);return
 }
 if(layout==='organic'){
  // Free-form sweeping areas and a sculptural emblem rather than a rectangular header.
  const sweep=(pts:Point[],cl:string)=>poly(pts,cl)
  if(t.id==='preschool'){
   for(const [x,y,r] of [[0,0,250],[185,0,140],[0,205,140],[1600,1131,265],[1410,1131,145],[1600,925,140]])circle(x,y,r,soft)
   for(let i=0;i<5;i++)circle(70+i*34,1096,8+i*2,accent)
  }else if(t.id==='science'){
   for(let i=0;i<5;i++){const q=i*.16;poly(Array.from({length:80},(_,j)=>{const p=j*Math.PI/40,u=440*Math.cos(p),v=210*Math.sin(p);return [1400+u*Math.cos(q)-v*Math.sin(q),85+u*Math.sin(q)+v*Math.cos(q)] as Point}),null,accent,1.4)}
   sweep([[0,1030],[1600,770],[1600,1131],[0,1131]],soft)
  }else{
   for(let i=0;i<3;i++){sweep([[0,80+i*50],[490,0],[740,0],[0,330+i*70]],i%2?accent:soft);sweep([[1600,790+i*53],[1150,1131],[1600,1131]],i%2?accent:soft)}
  }
  brand(108,129,deep,600,true);txt(t.name,108,219,26,deep,true,1080,true)
  circle(1345,198,104,deep,edge,3);emblem(1345,198,69,white)
  txt(title,108,349,74,deep,true,1195,true);txt(reason,108,404,27,ink,false,1300,true)
  identity(108,488,1390,true)
  line(108,610,1490,610,edge,2);txt(c.subject,108,674,38,deep,true,1390,true)
  score(108,717,920,deep,soft)
  metadata(108,885,1030);qr(1252,842,174);txt('QR orqali tekshirish',1339,1043,17,deep,false,240)
  txt(disclaimer,108,1050,17,ink,false,1100,true);return
 }
 if(layout==='editorial'){
  // Modern asymmetric cover design: open whitespace, cropped geometric title block.
  rect(0,0,1600,232,deep);rect(0,232,1600,8,edge);brand(100,90,white,650,true);txt(t.name,100,178,29,soft,true,1120,true)
  if(t.id==='technical'){for(let j=0;j<3;j++)for(let i=0;i<4;i++)frame(1140+i*62,33+j*58,42,42,edge,2)}
  else if(t.id==='english'){for(let i=0;i<4;i++)line(1100+i*95,0,1600,210-i*54,edge,2)}
  else{for(let i=0;i<4;i++)poly([[1140+i*75,215],[1310+i*75,15],[1480+i*75,215]],null,edge,2)}
  emblem(1450,118,72,white)
  txt(title,100,352,76,deep,true,1400,true);txt(reason,100,408,27,ink,false,1390,true)
  identity(100,500,1400,true)
  rect(100,625,850,188,soft);txt('YO‘NALISH',133,675,20,deep,false,790,true);txt(c.subject,133,740,40,deep,true,790,true)
  score(980,625,520,white,deep,true)
  line(100,837,1500,837,edge,2);metadata(100,878,1070);qr(1280,865,164);txt('QR orqali tekshirish',1362,1053,17,deep,false,250)
  txt(disclaimer,100,1042,17,ink,false,1100,true);return
 }
 // Heritage and academic styles: no header bar, different complete border structures.
 if(t.id==='teacher'){frame(35,35,1530,1061,deep,4);frame(52,52,1496,1027,edge,1);for(const x of [85,1515])for(let i=0;i<9;i++)mark(x,151+i*104,11,edge)}
 else if(t.id==='math'){frame(28,28,1544,1075,deep,4);for(const [x,y,dx,dy] of [[54,54,1,1],[1546,54,-1,1],[54,1077,1,-1],[1546,1077,-1,-1]])for(let i=0;i<5;i++)poly([[x,y],[x+dx*(65+i*20),y],[x,y+dy*(65+i*20)]],null,edge,1.7)}
 else if(t.id==='president-english'){for(const x of [24,1544])rect(x,0,32,1131,deep);for(const x of [66,1534])line(x,42,x,1089,edge,5);rect(94,32,1412,12,accent);rect(94,1087,1412,12,accent)}
 else{frame(32,32,1536,1067,edge,5);frame(48,48,1504,1035,deep,1.5);for(const [x,y] of [[80,80],[1520,80],[80,1051],[1520,1051]])poly(rad(x,y,32,8,14),edge)}
 brand(800,112,deep,1000);txt(t.name,800,197,25,deep,true,1200)
 circle(800,278,62,soft,edge,2);emblem(800,278,43,deep);line(235,278,705,278,edge,2);line(895,278,1365,278,edge,2)
 txt(title,800,388,75,deep,true,1320);txt(reason,800,441,27,ink,false,1290)
 identity(800,531,1300)
 txt(c.subject,800,675,36,deep,true,1280)
 // Two separate result cards with ample space instead of a single generic band.
 rect(250,714,515,112,soft);rect(835,714,515,112,soft)
 txt('TO‘G‘RI JAVOBLAR',507,752,18,deep,false,460);txt(c.correct+' / '+c.total,507,801,43,deep,true,460)
 txt(c.kind==='olympiad'?'O‘RNI':'NATIJA',1092,752,18,deep,false,460);txt(result,1092,801,43,deep,true,460)
 metadata(138,880,1050);qr(1268,852,172);txt('QR orqali tekshirish',1354,1048,17,deep,false,245)
 txt(disclaimer,138,1046,17,ink,false,1070,true)
}
