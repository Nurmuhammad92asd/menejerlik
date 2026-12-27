import {certificateQr} from './certificate-qr'
export type Cert={name:string;school:string;region:string;district:string;track:string;stage:string;week:string;score:number;total:number;rank:number;code:string}
export const SAMPLE_CERT:Cert={name:'Ismi Familiyasi Sharifi',school:'54-sonli umumta’lim maktabi',region:'Namangan viloyati',district:'To‘raqo‘rg‘on tumani',track:'7-sinf · Matematika',stage:'Maktab',week:'2026-12-28',score:23,total:30,rank:7,code:'00000000000000000000000000000000'}
export const SAMPLE_DIPLOMA:Cert={...SAMPLE_CERT,score:30,rank:1,stage:'Respublika finali',code:'00000000000000000000000000000001'}
export const CERT_WIDTH=1600,CERT_HEIGHT=1131
export function drawCertificate(ctx:CanvasRenderingContext2D,c:Cert,sample=false){
 const win=c.rank<=3&&c.score>0,ink=win?'#17283f':'#153f39',deep=win?'#071a33':'#052b28',mid=win?'#224263':'#1b6559',gold=win?'#b98a39':'#ad914e',light=win?'#f1dca5':'#ecdfb3',pale=win?'#f8efd9':'#edf4ed'
 const W=CERT_WIDTH,H=CERT_HEIGHT
 const gradient=(x:number,y:number,x2:number,y2:number,stops:[number,string][])=>{const g=ctx.createLinearGradient(x,y,x2,y2);for(const [p,col] of stops)g.addColorStop(p,col);return g}
 const foil=gradient(0,0,W,H,[[0,'#8a5c1e'],[.18,'#f4d180'],[.39,'#a8762a'],[.61,'#f5dfa6'],[.85,'#9d6d27'],[1,'#e9bd64']])
 const txt=(s:string,x:number,y:number,size:number,color:string=ink,bold=false,serif=false,max=1260,align:CanvasTextAlign='center')=>{ctx.textAlign=align;ctx.textBaseline='alphabetic';ctx.font=(bold?'bold ':'')+size+'px '+(serif?'Georgia, "Times New Roman", serif':'Arial, sans-serif');ctx.fillStyle=color;ctx.fillText(s,x,y,max)}
 const line=(x:number,y:number,x2:number,y2:number,color:string|CanvasGradient=gold,lw=1)=>{ctx.strokeStyle=color;ctx.lineWidth=lw;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x2,y2);ctx.stroke()}
 const circle=(x:number,y:number,r:number,fill:string|CanvasGradient)=>{ctx.fillStyle=fill;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()}
 const diamond=(x:number,y:number,r:number,color:string|CanvasGradient)=>{ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(x,y-r);ctx.lineTo(x+r,y);ctx.lineTo(x,y+r);ctx.lineTo(x-r,y);ctx.closePath();ctx.fill()}
 const frame=(x:number,y:number,w:number,h:number,col:string|CanvasGradient,lw:number)=>{ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.strokeRect(x,y,w,h)}
 ctx.clearRect(0,0,W,H)
 ctx.fillStyle=gradient(0,0,W,H,[[0,deep],[.48,mid],[1,deep]]);ctx.fillRect(0,0,W,H)
 // Engraved guilloche border, generated geometrically. No government emblems.
 ctx.save();ctx.globalAlpha=.24;ctx.strokeStyle=light;ctx.lineWidth=.8
 for(const [cx,cy] of [[28,36],[W-28,36],[28,H-36],[W-28,H-36]])for(let j=0;j<19;j++){
  ctx.beginPath();for(let k=0;k<=360;k++){const t=k*Math.PI/180,r=106+j*6+17*Math.sin(t*8+j*.35),x=cx+r*Math.cos(t),y=cy+r*Math.sin(t);if(k===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)}ctx.stroke()
 }
 for(let j=0;j<8;j++){ctx.beginPath();for(let x=0;x<=W;x+=5){const y=22+j*5+5*Math.sin(x*.043+j*.55);if(x===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)}ctx.stroke();ctx.beginPath();for(let x=0;x<=W;x+=5){const y=H-22-j*5+5*Math.sin(x*.043+j*.55);if(x===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)}ctx.stroke()}
 ctx.restore()
 frame(28,28,1544,1075,foil,5);frame(42,42,1516,1047,light,1)
 // Ivory paper inset with cut corners and shaded metallic edge.
 const paper=(inset:number)=>{const x=72+inset,y=65+inset,w=1456-2*inset,h=1001-2*inset,k=31;ctx.beginPath();ctx.moveTo(x+k,y);ctx.lineTo(x+w-k,y);ctx.lineTo(x+w,y+k);ctx.lineTo(x+w,y+h-k);ctx.lineTo(x+w-k,y+h);ctx.lineTo(x+k,y+h);ctx.lineTo(x,y+h-k);ctx.lineTo(x,y+k);ctx.closePath()}
 ctx.save();ctx.shadowColor='#0008';ctx.shadowBlur=16;ctx.shadowOffsetY=6;paper(0);ctx.fillStyle=foil;ctx.fill();ctx.restore()
 paper(5);ctx.fillStyle=gradient(100,100,1500,1000,[[0,'#fffef6'],[.58,'#fffaf0'],[1,'#f7f0df']]);ctx.fill()
 ctx.save();paper(12);ctx.clip();ctx.strokeStyle=gold;ctx.globalAlpha=.07;ctx.lineWidth=.9
 // Fine flowing curves, intentionally outside the main reading area.
 for(let j=0;j<18;j++){ctx.beginPath();for(let x=85;x<=1515;x+=8){const y=111+j*5+32*Math.sin(x*.010+j*.23)+12*Math.cos(x*.022);if(x===85)ctx.moveTo(x,y);else ctx.lineTo(x,y)}ctx.stroke();ctx.beginPath();for(let x=85;x<=1515;x+=8){const y=1020-j*4+25*Math.sin(x*.014+j*.25);if(x===85)ctx.moveTo(x,y);else ctx.lineTo(x,y)}ctx.stroke()}
 ctx.restore()
 paper(15);ctx.strokeStyle=gold;ctx.lineWidth=1.7;ctx.stroke()
 // Fine corner filigree: fan-shaped engraved strokes and gold diamond.
 for(const [x,y,sx,sy] of [[110,103,1,1],[1490,103,-1,1],[110,1028,1,-1],[1490,1028,-1,-1]]){
  ctx.save();ctx.translate(x,y);ctx.scale(sx,sy);ctx.strokeStyle=gold;ctx.lineWidth=1.2;
  for(let j=0;j<8;j++){ctx.beginPath();ctx.moveTo(0,20+j*7);ctx.bezierCurveTo(24+j*4,19,22,0,24+j*7,0);ctx.stroke()}
  diamond(13,13,6,foil);ctx.restore()
 }
 // Brand, left, with original book monogram.
 circle(182,157,43,ink);circle(182,157,37,foil);circle(182,157,33,deep)
 ctx.strokeStyle='#fff8e7';ctx.lineWidth=3.5;ctx.beginPath();ctx.moveTo(162,144);ctx.lineTo(178,149);ctx.lineTo(178,171);ctx.lineTo(162,165);ctx.closePath();ctx.moveTo(186,149);ctx.lineTo(202,144);ctx.lineTo(202,165);ctx.lineTo(186,171);ctx.closePath();ctx.stroke()
 txt('BILIM AI',243,154,34,ink,true,true,450,'left')
 txt('ONLAYN OLIMPIADA',245,185,17,gold,true,false,575,'left')
 // Authentic-looking but explicitly independent rosette. Rank is real data.
 const mx=1331,my=183
 const ribbon=(dir:number)=>{ctx.fillStyle=gradient(mx-80,my,mx+80,my+150,[[0,deep],[.5,mid],[1,deep]]);ctx.beginPath();ctx.moveTo(mx+dir*12,my+30);ctx.lineTo(mx+dir*60,my+121);ctx.lineTo(mx+dir*35,my+111);ctx.lineTo(mx+dir*15,my+132);ctx.lineTo(mx-dir*12,my+48);ctx.closePath();ctx.fill();ctx.strokeStyle=gold;ctx.lineWidth=1.5;ctx.stroke()}
 ribbon(-1);ribbon(1)
 ctx.save();ctx.translate(mx,my);ctx.beginPath();for(let i=0;i<72;i++){const t=i*Math.PI*2/72,r=i%2?74:83;const x=r*Math.cos(t),y=r*Math.sin(t);i?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.closePath();ctx.fillStyle=foil;ctx.fill();ctx.restore()
 circle(mx,my,69,deep);circle(mx,my,64,foil);circle(mx,my,57,deep)
 // Laurel sprigs inside the medallion.
 for(const dir of [-1,1])for(let i=0;i<5;i++){ctx.save();ctx.translate(mx+dir*(29+5*Math.sin(i*.55)),my+20-i*10);ctx.rotate(dir*(.62-i*.18));ctx.fillStyle=light;ctx.beginPath();ctx.ellipse(0,0,3.6,8.5,0,0,Math.PI*2);ctx.fill();ctx.restore()}
 txt(win?['','I','II','III'][c.rank]:'AI',mx,my+17,win?49:34,'#fff3cf',true,true,84)
 txt(win?'G‘OLIB':'BILIM',mx,my+42,12,light,true,false,82)
 // Main typographic hierarchy with quiet ornaments.
 line(380,244,692,244,foil,1.5);diamond(800,244,8,foil);line(908,244,1220,244,foil,1.5)
 line(708,244,770,244,foil,1);line(830,244,892,244,foil,1)
 txt(win?'F A X R I Y   T A Q D I R L A S H':'B I L I M   V A   I Z L A N I S H',800,277,19,gold,true)
 txt(win?c.rank+'-O‘RIN DIPLOMI':'ISHTIROK SERTIFIKATI',800,365,win?82:72,ink,true,true,1300)
 line(480,391,1120,391,foil,2.2);diamond(800,391,7,foil)
 txt(win?'Olimpiadada yuqori natija va faxrli o‘rin egallagani uchun':'Olimpiadada faol ishtirok etgani uchun',800,448,28,ink,false,true,1300)
 txt(c.name,800,532,62,ink,true,true,1280)
 line(275,550,1325,550,gold,1.2)
 txt(c.school,800,604,33,ink,true,false,1290)
 txt(c.region+'  ·  '+c.district,800,643,26,ink,false,false,1290)
 // Result band, proportional rather than a generic table.
 ctx.fillStyle=gradient(170,680,1430,830,[[0,deep],[.5,mid],[1,deep]]);ctx.fillRect(165,677,1270,150)
 frame(171,683,1258,138,foil,1.4)
 txt(c.stage.toLocaleUpperCase('uz')+' BOSQICHI',800,714,21,light,true,false,1190)
 txt(c.track,800,750,30,'#fffdf5',true,false,1175)
 line(235,766,1365,766,light,.65)
 txt('NATIJA  ·  '+c.score+' / '+c.total,475,802,23,'#fffdf5',true)
 line(800,775,800,811,light,1)
 txt('EGALLAGAN O‘RNI  ·  '+c.rank,1120,802,23,'#fffdf5',true)
 // Bottom verification section split into document identification and QR.
 const link='https://menejerlik.nurmuhammadtalatbekov.workers.dev/api/olympiad/verify?code='+c.code
 const qr=certificateQr(link),cell=3,x0=1294,y0=850
 ctx.fillStyle='#fff';ctx.fillRect(x0,y0,147,147);ctx.fillStyle=deep
 for(let y=0;y<qr.length;y++)for(let x=0;x<qr.length;x++)if(qr[y][x])ctx.fillRect(x0+12+x*cell,y0+12+y*cell,cell,cell)
 frame(x0-4,y0-4,155,155,gold,1.3)
 txt('QR orqali tekshirish',1367,1023,16,ink,false,false,230)
 txt('OLIMPIADA HAFTASI',169,877,17,gold,true,false,400,'left')
 txt(c.week,169,916,28,ink,true,false,400,'left')
 txt('HUJJATNING NOYOB KODI',169,960,17,gold,true,false,900,'left')
 txt(c.code,169,995,23,ink,false,false,1020,'left')
 line(169,1012,1198,1012,gold,1)
 txt('Rasmiy maqomga ega emas',677,1040,15,'#7c7c75',false,false,1050)
}
