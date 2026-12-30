import {PALETTES,type PresentationData} from './slide-types'
export type SlideDesign=PresentationData['design']
const valid=(value:unknown):value is string=>typeof value==='string'&&/^#[0-9a-f]{6}$/i.test(value)
const lum=(hex:string)=>hex.slice(1).match(/../g)!.map(s=>parseInt(s,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((n,x,i)=>n+x*[.2126,.7152,.0722][i],0)
export function contrast(a:string,b:string){const [lo,hi]=[lum(a),lum(b)].sort((a,b)=>a-b);return(hi+.05)/(lo+.05)}
function readable(bg:string,preferred:string){if(contrast(bg,preferred)>=4.5)return preferred;return contrast(bg,'#ffffff')>=contrast(bg,'#000000')?'#ffffff':'#000000'}
export function resolveSlidePalette(input:unknown){
 const d=(input&&typeof input==='object'?input:{}) as Partial<SlideDesign>,fallback=PALETTES[0]
 const primary=valid(d.primary)?d.primary:fallback.primary,secondary=valid(d.secondary)?d.secondary:fallback.secondary,accent=valid(d.accent)?d.accent:fallback.accent
 const textColor=readable(secondary,valid(d.textColor)?d.textColor:fallback.textColor)
 return {primary,secondary,accent,textColor,heading:readable(secondary,primary),onPrimary:readable(primary,'#ffffff')}
}
