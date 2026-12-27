import {certificateQr} from './certificate-qr'
export type Cert={name:string;school:string;region:string;district:string;track:string;stage:string;week:string;score:number;total:number;rank:number;code:string}
export const SAMPLE_CERT:Cert={name:'Ishtirokchi Ism Familiya Sharifi',school:'54-sonli umumta’lim maktabi',region:'Namangan viloyati',district:'To‘raqo‘rg‘on tumani',track:'7-sinf · Matematika',stage:'Maktab',week:'2026-12-28',score:23,total:30,rank:7,code:'00000000000000000000000000000000'}
export const SAMPLE_DIPLOMA:Cert={...SAMPLE_CERT,score:30,rank:1,stage:'Respublika finali',code:'00000000000000000000000000000001'}
export const CERT_WIDTH=1600,CERT_HEIGHT=1131
export function drawCertificate(ctx:CanvasRenderingContext2D,c:Cert,sample=false){
 const win=c.rank<=3&&c.score>0,ink=win?'#172b47':'#16443e',accent=win?'#b18435':'#28796f',soft=win?'#eadaae':'#cfe5dc'
 const width=CERT_WIDTH,height=CERT_HEIGHT
 ctx.clearRect(0,0,width,height)
 ctx.fillStyle='#fffdf8';ctx.fillRect(0,0,width,height)
 // Offset perimeter line and restrained ornament.
 ctx.strokeStyle=ink;ctx.lineWidth=7;ctx.strokeRect(32,32,1536,1067)
 ctx.strokeStyle=accent;ctx.lineWidth=2;ctx.strokeRect(46,46,1508,1039)
 const corner=(x:number,y:number,sx:number,sy:number)=>{ctx.save();ctx.translate(x,y);ctx.scale(sx,sy);ctx.strokeStyle=accent;ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(0,155);ctx.lineTo(0,0);ctx.lineTo(155,0);ctx.moveTo(15,95);ctx.lineTo(15,15);ctx.lineTo(95,15);ctx.stroke();ctx.fillStyle=accent;ctx.beginPath();ctx.moveTo(30,30);ctx.lineTo(44,37);ctx.lineTo(37,51);ctx.lineTo(23,44);ctx.closePath();ctx.fill();ctx.restore()}
 corner(66,66,1,1);corner(1534,66,-1,1);corner(66,1065,1,-1);corner(1534,1065,-1,-1)
 // Brand seal is original, not a state emblem.
 ctx.beginPath();ctx.arc(800,135,56,0,2*Math.PI);ctx.fillStyle=ink;ctx.fill()
 ctx.beginPath();ctx.arc(800,135,46,0,2*Math.PI);ctx.strokeStyle=soft;ctx.lineWidth=2;ctx.stroke()
 ctx.strokeStyle='#fffdf8';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(775,119);ctx.lineTo(795,125);ctx.lineTo(795,151);ctx.lineTo(775,145);ctx.closePath();ctx.moveTo(805,125);ctx.lineTo(825,119);ctx.lineTo(825,145);ctx.lineTo(805,151);ctx.closePath();ctx.stroke()
 const txt=(s:string,x:number,y:number,size:number,color=ink,bold=false,serif=false,max=1390,align:CanvasTextAlign='center')=>{ctx.textAlign=align;ctx.textBaseline='alphabetic';ctx.font=(bold?'bold ':'')+size+'px '+(serif?'Georgia, "Times New Roman", serif':'Arial, sans-serif');ctx.fillStyle=color;ctx.fillText(s,x,y,max)}
 const line=(x:number,y:number,x2:number,y2:number,color=accent,lw=2)=>{ctx.strokeStyle=color;ctx.lineWidth=lw;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x2,y2);ctx.stroke()}
 txt('B I L I M   A I',800,230,32,ink,true)
 txt('MUSTAQIL ONLAYN OLIMPIADA',800,261,21,accent,true)
 txt(win?c.rank+'-O‘RIN DIPLOMI':'ISHTIROK SERTIFIKATI',800,360,win?72:62,ink,true,true)
 line(580,383,1020,383,accent,3)
 txt(win?'Yuqori natijasi va faxrli o‘rni uchun':'Bilim bellashuvida ishtirok etgani uchun',800,444,30)
 txt(c.name,800,520,56,ink,true,true,1350)
 txt(c.region+'  ·  '+c.district,800,572,30,ink,false,false,1350)
 txt(c.school,800,613,32,ink,true,false,1350)
 ctx.fillStyle=soft;ctx.fillRect(164,648,1272,132)
 txt(c.stage+' bosqichi  ·  '+c.track,800,690,30,ink,true,false,1210)
 txt('NATIJA',470,728,20,ink,true);txt(c.score+' / '+c.total,470,762,35,ink,true)
 line(800,710,800,766,accent,1)
 txt('O‘RNI',1130,728,20,ink,true);txt(String(c.rank),1130,762,35,ink,true)
 const link='https://menejerlik.nurmuhammadtalatbekov.workers.dev/api/olympiad/verify?code='+c.code
 // 4-module quiet zone. 41x41 version 6, integer pixels.
 const qr=certificateQr(link),cell=4,x0=1282,y0=815
 ctx.fillStyle='#ffffff';ctx.fillRect(x0,y0,196,196)
 ctx.fillStyle='#182c36';for(let y=0;y<qr.length;y++)for(let x=0;x<qr.length;x++)if(qr[y][x])ctx.fillRect(x0+16+x*cell,y0+16+y*cell,cell,cell)
 txt('OLIMPIADA HAFTASI',165,855,20,accent,true,false,900,'left')
 txt(c.week,165,893,32,ink,true,false,900,'left')
 txt('SERTIFIKAT KODI',165,939,20,accent,true,false,900,'left')
 txt(sample?'NAMUNA · haqiqiy hujjat emas':c.code,165,974,25,ink,false,false,1050,'left')
 txt('QR orqali tekshirish',1380,1035,18,ink,false,false,220)
 txt('Mustaqil platforma hujjati. Davlat namunasidagi rasmiy hujjat emas.',800,1059,19,'#53605d')
 if(sample){ctx.save();ctx.translate(800,565);ctx.rotate(-0.25);ctx.globalAlpha=.12;txt('NAMUNA',0,0,170,'#8b2828',true,false,1100);ctx.restore()}
}
