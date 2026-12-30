import {certificateQr} from './certificate-qr'
import {drawAwardArt,type Point} from './certificate-art'
export type Cert={name:string;school:string;region:string;district:string;track:string;stage:string;week:string;score:number;total:number;rank:number;code:string}
export const SAMPLE_CERT:Cert={name:'Ismi Familiyasi Sharifi',school:'54-sonli umumta’lim maktabi',region:'Namangan viloyati',district:'To‘raqo‘rg‘on tumani',track:'7-sinf · Matematika',stage:'Maktab',week:'2026-12-28',score:23,total:30,rank:7,code:'00000000000000000000000000000000'}
export const SAMPLE_DIPLOMA:Cert={...SAMPLE_CERT,score:30,rank:1,stage:'Respublika finali',code:'00000000000000000000000000000001'}
export const CERT_WIDTH=1600,CERT_HEIGHT=1131

export function drawCertificate(ctx:CanvasRenderingContext2D,c:Cert,sample=false){
 ctx.clearRect(0,0,CERT_WIDTH,CERT_HEIGHT)
 const rect=(x:number,y:number,w:number,h:number,color:string)=>{ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
 const frame=(x:number,y:number,w:number,h:number,color:string,width:number)=>{ctx.strokeStyle=color;ctx.lineWidth=width;ctx.strokeRect(x,y,w,h)}
 const line=(x:number,y:number,x2:number,y2:number,color:string,width:number)=>{ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x2,y2);ctx.stroke()}
 const poly=(points:Point[],fill:string|null,stroke?:string,width=1)=>{if(!points.length)return;ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke()}}
 const text=(s:string,x:number,y:number,size:number,color:string,bold=false,max=1280,left=false)=>{ctx.textAlign=left?'left':'center';ctx.textBaseline='alphabetic';ctx.font=(bold?'bold ':'')+size+'px '+(bold?'Georgia, "Times New Roman", serif':'Arial, sans-serif');ctx.fillStyle=color;ctx.fillText(s,x,y,max)}
 drawAwardArt({rect,frame,line,poly,text},{kind:'olympiad',subject:c.track,name:c.name,school:c.school,region:c.region,district:c.district,correct:c.score,total:c.total,rank:c.rank,stage:c.stage,date:c.week,id:c.code,sample,qr:certificateQr('https://menejerlik.nurmuhammadtalatbekov.workers.dev/api/olympiad/verify?code='+c.code)})
}
