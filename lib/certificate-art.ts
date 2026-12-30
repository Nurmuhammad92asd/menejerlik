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
export function drawAwardArt(a:Art,c:AwardArtData){
 const t=certificateTheme(c.subject,c.kind==='olympiad'?c.role:undefined),{deep,accent,paper,soft}=t
 const ink='#162735',white='#ffffff'
 const medal=c.kind==='olympiad'&&(c.rank??0)>=1&&(c.rank??0)<=3&&c.correct>0
 const podium=medal?([{edge:'#b98a31',fill:'#f8e6a8',ink:'#664916'},{edge:'#8c9aaa',fill:'#e7eef4',ink:'#405368'},{edge:'#ae7147',fill:'#f1d3bc',ink:'#6f432d'}][c.rank!-1]):null
 const ring=(x:number,y:number,r:number,color:string,fill:string|null=null,w=2)=>a.poly(Array.from({length:40},(_,i)=>[x+r*Math.cos(i*Math.PI/20),y+r*Math.sin(i*Math.PI/20)] as Point),fill,color,w)
 const diamond=(x:number,y:number,r:number,color:string)=>a.poly([[x,y-r],[x+r,y],[x,y+r],[x-r,y]],color)
 const line=(x:number,y:number,x2:number,y2:number,col=accent,w=2)=>a.line(x,y,x2,y2,col,w)
 const rect=a.rect,txt=a.text
 const corner=(x:number,y:number,dx:number,dy:number)=>{
  for(let i=0;i<4;i++){const n=12+12*i;line(x,y+dy*n,x+dx*n,y+dy*n,accent,1.5);line(x+dx*n,y+dy*n,x+dx*n,y,accent,1.5)}
 }
 // Two-line engraved frame, with different structural edge language per theme.
 rect(0,0,AWARD_W,AWARD_H,deep);rect(44,44,1512,1043,paper)
 a.frame(22,22,1556,1087,podium?.edge??accent,4);a.frame(57,57,1486,1017,accent,1.5)
 if(t.motif==='network'||t.motif==='grid'){
  for(const side of [0,1])for(let i=0;i<12;i++){
   const x=side?1514:86,y=126+i*78;const x2=x+(side?-18:18)
   line(x,y,x2,y+30,accent,1.4);line(x2,y+30,x,y+63,accent,1.4)
   if(t.motif==='network')ring(x,y,4,accent,accent,1)
   else a.frame(x-4,y-4,8,8,accent,1.4)
  }
 }else if(t.motif==='ribbon'||t.motif==='shield'||t.motif==='steps'){
  a.poly([[44,44],[390,44],[44,390]],soft)
  a.poly([[1556,1087],[1210,1087],[1556,741]],soft)
  for(const [x,y,dx,dy] of [[74,74,1,1],[1526,74,-1,1],[74,1057,1,-1],[1526,1057,-1,-1]])corner(x,y,dx,dy)
 }else{
  for(const [x,y,dx,dy] of [[75,75,1,1],[1525,75,-1,1],[75,1056,1,-1],[1525,1056,-1,-1]]){
   for(let r=25;r<=88;r+=15)for(let j=0;j<12;j++){const a0=j*Math.PI/24,a1=(j+1)*Math.PI/24;line(x+dx*r*Math.cos(a0),y+dy*r*Math.sin(a0),x+dx*r*Math.cos(a1),y+dy*r*Math.sin(a1),accent,1)}
  }
  // Repaint the outer edge so the ornament stays within the document.
  a.frame(22,22,1556,1087,accent,4)
 }
 // Brand header and independent subject medallion, with custom drawn glyphs.
 rect(112,108,1376,112,deep);rect(112,215,1376,5,accent)
 ring(178,164,36,accent,null,2);ring(178,164,29,accent,null,1)
 a.poly([[160,150],[176,155],[176,179],[160,173]],null,soft,2)
 a.poly([[180,155],[196,150],[196,173],[180,179]],null,soft,2)
 txt('BILIM AI',232,156,34,white,true,490,true)
 txt('@topmenejerbot',232,185,21,soft,false,500,true)
 txt(t.name,1134,169,25,soft,true,580)
 const mx=800,my=281
 if(medal||t.motif==='ribbon'||t.motif==='shield'){
  a.poly([[mx-22,my+15],[mx-58,my+41],[mx-33,my+34],[mx-20,my+45],[mx+1,my+25]],deep)
  a.poly([[mx+22,my+15],[mx+58,my+41],[mx+33,my+34],[mx+20,my+45],[mx-1,my+25]],deep)
 }
 ring(mx,my,43,podium?.edge??accent,paper,2);ring(mx,my,36,podium?.edge??accent,podium?.fill??deep,1)
 const glyph=(motif:AwardTheme['motif'])=>{
  const cl=soft
  if(motif==='network'){const ps:Point[]=[[mx-17,my-8],[mx+15,my-15],[mx+17,my+16],[mx-13,my+15]];for(let i=0;i<ps.length;i++){const [x,y]=ps[i],[xx,yy]=ps[(i+1)%ps.length];line(x,y,xx,yy,cl,2);line(x,y,mx,my,cl,1.5);ring(x,y,4,cl,cl,1)}ring(mx,my,4,cl,cl,1)}
  else if(motif==='geometry'){a.poly([[mx-21,my+17],[mx,my-22],[mx+21,my+17]],null,cl,3);line(mx-21,my+17,mx+21,my+17,cl,2);line(mx,my-22,mx,my+17,cl,1)}
  else if(motif==='orbit'){for(let i=0;i<3;i++){const angle=i*Math.PI/3;const pts=Array.from({length:32},(_,j)=>{const q=j*Math.PI/16,x=24*Math.cos(q),y=8*Math.sin(q);return [mx+x*Math.cos(angle)-y*Math.sin(angle),my+x*Math.sin(angle)+y*Math.cos(angle)] as Point});a.poly(pts,null,cl,1.7)}ring(mx,my,4,cl,cl,1)}
  else if(motif==='book'){a.poly([[mx-22,my-17],[mx-3,my-11],[mx-3,my+18],[mx-22,my+11]],null,cl,2);a.poly([[mx+3,my-11],[mx+22,my-17],[mx+22,my+11],[mx+3,my+18]],null,cl,2)}
  else if(motif==='leaf'){a.poly([[mx,my+22],[mx-21,my+4],[mx-18,my-16],[mx,my-23],[mx+18,my-16],[mx+21,my+4]],null,cl,2);line(mx,my-17,mx,my+20,cl,2);line(mx,my+2,mx-13,my-8,cl,2);line(mx,my+8,mx+14,my-3,cl,2)}
  else if(motif==='grid'){for(let j=0;j<3;j++)for(let i=0;i<3;i++)a.frame(mx-21+i*15,my-21+j*15,11,11,cl,1.6)}
  else if(motif==='steps'){for(let i=0;i<3;i++)a.rect(mx-22+i*15,my+19-(i+1)*12,11,(i+1)*12,cl)}
  else if(motif==='wave'){for(let i=0;i<3;i++)for(let j=0;j<12;j++)line(mx-21+j*3.5,my-13+i*13+6*Math.sin(j*.85),mx-21+(j+1)*3.5,my-13+i*13+6*Math.sin((j+1)*.85),cl,2)}
  else if(motif==='shield'){a.poly([[mx-19,my-17],[mx+19,my-17],[mx+17,my+5],[mx,my+22],[mx-17,my+5]],null,cl,2.5);line(mx-10,my,mx-3,my+8,cl,3);line(mx-3,my+8,mx+12,my-8,cl,3)}
  else if(motif==='sun'){ring(mx,my,12,cl,null,2);for(let i=0;i<8;i++){const p=i*Math.PI/4;line(mx+16*Math.cos(p),my+16*Math.sin(p),mx+24*Math.cos(p),my+24*Math.sin(p),cl,2)}}
  else{a.poly(Array.from({length:10},(_,i)=>{const q=i*Math.PI/5-Math.PI/2,r=i%2?10:24;return [mx+r*Math.cos(q),my+r*Math.sin(q)] as Point}),cl)}
 }
 if(medal)txt(['','I','II','III'][c.rank!],mx,my+12,35,podium!.ink,true,56);else glyph(t.motif)
 line(320,281,720,281,accent,1.5);line(880,281,1280,281,accent,1.5);diamond(320,281,5,accent);diamond(1280,281,5,accent)
 // Certified achievement is the title, never an official qualification.
 txt(medal?c.rank+'-O‘RIN DIPLOMI':c.kind==='olympiad'?'ISHTIROK SERTIFIKATI':'MAXSUS SERTIFIKAT',800,386,70,deep,true,1280)
 line(510,404,1090,404,podium?.edge??accent,medal?3:2)
 txt(medal?'Olimpiadada faxrli o‘rin egallagani uchun':c.kind==='olympiad'?'Olimpiadada faol ishtirok etgani uchun':'Test sinovida 70 foizdan yuqori natija uchun',800,449,27,ink,false,1280)
 txt(c.name,800,520,60,ink,true,1240)
 txt(c.school+(c.detail?' · '+c.detail:''),800,564,30,ink,true,1260)
 txt(c.region+' · '+c.district,800,602,25,ink,false,1260)
 line(270,618,1330,618,accent,1.4)
 // The band itself distinguishes subject award from podium award.
 if(t.motif==='network'||t.motif==='grid'||t.motif==='orbit'){
  rect(154,654,1292,161,soft);rect(154,654,10,161,podium?.edge??deep);rect(1436,654,10,161,podium?.edge??deep);if(podium)a.frame(165,665,1270,139,podium.edge,1.5)
  txt(c.subject,800,703,33,deep,true,1200)
  line(230,716,1370,716,deep,1)
  txt('TO‘G‘RI JAVOBLAR',420,751,18,deep,true,460);txt(c.correct+' / '+c.total,420,794,36,ink,true,460)
  txt(c.kind==='olympiad'?'O‘RNI':'NATIJA',1180,751,18,deep,true,460);txt(c.kind==='olympiad'?String(c.rank??'—'):(c.total>0?(Math.floor(c.correct/c.total*1000)/10).toFixed(1)+'%':'—'),1180,794,36,ink,true,460)
 }else{
  rect(154,654,1292,161,deep);a.frame(164,664,1272,141,podium?.edge??accent,medal?3:1.5)
  txt(c.subject,800,703,33,white,true,1200)
  line(230,716,1370,716,accent,1)
  txt('TO‘G‘RI JAVOBLAR',420,751,18,soft,true,460);txt(c.correct+' / '+c.total,420,794,36,white,true,460)
  txt(c.kind==='olympiad'?'O‘RNI':'NATIJA',1180,751,18,soft,true,460);txt(c.kind==='olympiad'?String(c.rank??'—'):(c.total>0?(Math.floor(c.correct/c.total*1000)/10).toFixed(1)+'%':'—'),1180,794,36,white,true,460)
 }
 txt(c.stage?c.stage+' · Olimpiada haftasi':'BERILGAN SANA',160,856,19,deep,true,880,true)
 txt(c.date,160,895,28,ink,true,720,true)
 txt('NOYOB HUJJAT KODI',160,940,19,deep,true,900,true)
 txt(c.id,160,976,23,ink,false,1040,true)
 line(160,994,1175,994,accent,1)
 txt(c.sample?'NAMUNA — haqiqiy sertifikat emas':'BILIM AI ichki rag‘batlantiruvchi hujjati. Rasmiy maqomga ega emas.',160,1030,17,'#56616a',false,1060,true)
 // Four-module mandatory quiet zone; ink always dark, never theme-dependent.
 const qr=c.qr,area=174,x0=1268,y0=847,cell=area/(qr.length+8)
 rect(x0,y0,area,area,white);a.frame(x0-5,y0-5,area+10,area+10,accent,1.2)
 for(let y=0;y<qr.length;y++)for(let x=0;x<qr.length;x++)if(qr[y][x])rect(x0+(x+4)*cell,y0+(y+4)*cell,cell+.02,cell+.02,'#111827')
 txt('QR orqali tekshirish',x0+area/2,1045,16,deep,false,240)
}
