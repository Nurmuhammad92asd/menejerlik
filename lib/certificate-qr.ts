// QR Code Model 2, fixed version 6-L (136 data codewords, 2 blocks).
// Byte mode, mask 0, for ASCII verification links (up to 134 bytes).
export function certificateQr(text:string):boolean[][]{
 const bytes=new TextEncoder().encode(text);if(bytes.length>134)throw Error('QR manzil juda uzun')
 const bits:number[]=[];const append=(v:number,n:number)=>{for(let i=n-1;i>=0;i--)bits.push((v>>>i)&1)}
 append(4,4);append(bytes.length,8);for(const x of bytes)append(x,8)
 append(0,Math.min(4,1088-bits.length));while(bits.length%8)bits.push(0)
 for(let pad=0;bits.length<1088;pad++)append(pad%2?17:236,8)
 const data=Array.from({length:136},(_,i)=>bits.slice(i*8,i*8+8).reduce((a,b)=>(a<<1)|b,0))
 const mul=(a:number,b:number)=>{let z=0;for(let i=7;i>=0;i--){z=(z<<1)^((z>>>7)*0x11d);z^=((b>>>i)&1)*a}return z}
 const gen=Array(18).fill(0);gen[17]=1;let root=1
 for(let i=0;i<18;i++){for(let j=0;j<18;j++){gen[j]=mul(gen[j],root);if(j<17)gen[j]^=gen[j+1]}root=mul(root,2)}
 const blocks=[data.slice(0,68),data.slice(68)],ecc=blocks.map(block=>{const r=Array(18).fill(0);for(const b of block){const factor=b^r.shift()!;r.push(0);for(let j=0;j<18;j++)r[j]^=mul(gen[j],factor)}return r})
 const words:number[]=[];for(let j=0;j<68;j++)for(const b of blocks)words.push(b[j]);for(let j=0;j<18;j++)for(const b of ecc)words.push(b[j])
 const size=41,grid=Array.from({length:size},()=>Array<boolean>(size).fill(false)),fn=grid.map(r=>r.slice())
 const set=(x:number,y:number,d:boolean)=>{if(x>=0&&x<size&&y>=0&&y<size){grid[y][x]=d;fn[y][x]=true}}
 for(let i=0;i<size;i++){set(6,i,i%2===0);set(i,6,i%2===0)}
 for(const [cx,cy] of [[3,3],[size-4,3],[3,size-4]])for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const d=Math.max(Math.abs(dx),Math.abs(dy));set(cx+dx,cy+dy,d!==2&&d!==4)}
 for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)set(34+dx,34+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1)
 const format=0x77c4;const bit=(i:number)=>((format>>>i)&1)!==0
 for(let i=0;i<=5;i++)set(8,i,bit(i))
 set(8,7,bit(6));set(8,8,bit(7));set(7,8,bit(8))
 for(let i=9;i<15;i++)set(14-i,8,bit(i))
 for(let i=0;i<8;i++)set(size-1-i,8,bit(i))
 for(let i=8;i<15;i++)set(8,size-15+i,bit(i))
 set(8,size-8,true)
 let k=0
 for(let right=size-1;right>=1;right-=2){if(right===6)right=5;for(let v=0;v<size;v++){const y=((right+1)&2)===0?size-1-v:v;for(let j=0;j<2;j++){const x=right-j;if(fn[y][x])continue;const d=k<words.length*8?((words[k>>>3]>>>(7-(k&7)))&1)!==0:false;grid[y][x]=d!==((x+y)%2===0);k++}}}
 return grid
}
