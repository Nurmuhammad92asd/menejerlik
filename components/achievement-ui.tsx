'use client'
import type {ReactNode} from 'react'
import {Award,BarChart3,CalendarDays,ClipboardList,Clock3,Crown,MapPin,Medal,ShieldCheck,Smartphone,Target,Trophy,Users,Zap,TriangleAlert,UserRound} from 'lucide-react'
import {IconBadge,type LearningVisual} from '@/components/learning-icons'
export const metricVisuals={
 rank:{Icon:Trophy,tone:'gold'},xp:{Icon:Zap,tone:'violet'},group:{Icon:Users,tone:'technical'},app:{Icon:Smartphone,tone:'school'},tests:{Icon:ClipboardList,tone:'technical'},accuracy:{Icon:Target,tone:'school'},best:{Icon:Award,tone:'gold'},
 history:{Icon:Clock3,tone:'neutral'},analytics:{Icon:BarChart3,tone:'technical'},focus:{Icon:Target,tone:'preschool'},location:{Icon:MapPin,tone:'technical'},calendar:{Icon:CalendarDays,tone:'violet'},profile:{Icon:UserRound,tone:'technical'},certificate:{Icon:ShieldCheck,tone:'gold'},error:{Icon:TriangleAlert,tone:'rose'}
} satisfies Record<string,LearningVisual>
export type MetricKey=keyof typeof metricVisuals
export function RankBadge({rank,large=false}:{rank:number;large?:boolean}){
 const valid=Number.isInteger(rank)&&rank>0
 const metal=rank===1?'gold':rank===2?'silver':rank===3?'bronze':'other'
 return <span className={'achievement-rank'+(large?' achievement-rank-large':'')} data-metal={metal} aria-label={valid?rank+'-o‘rin':'O‘rin aniqlanmagan'}>{valid&&rank<=3&&(rank===1?<Crown size={16} aria-hidden="true"/>:<Medal size={16} aria-hidden="true"/>)}<span>{valid?rank:'—'}</span></span>
}
export function MetricTile({kind,label,value,detail,compact=false}:{kind:MetricKey;label:string;value:ReactNode;detail?:ReactNode;compact?:boolean}){
 const visual=metricVisuals[kind]
 return <div className={'achievement-metric'+(compact?' achievement-metric-compact':'')} data-tone={visual.tone}><IconBadge visual={visual}/><div className="achievement-metric-copy"><span className="achievement-metric-label">{label}</span><strong className="achievement-metric-value">{value}</strong>{detail!=null&&<span className="achievement-metric-detail">{detail}</span>}</div></div>
}
export function AchievementHeading({kind,children}:{kind:MetricKey;children:ReactNode}){
 return <h2 className="achievement-heading"><IconBadge visual={metricVisuals[kind]}/><span>{children}</span></h2>
}
export function ScoreTag({score}:{score:number|null}){
 const valid=score!==null&&Number.isFinite(score),tone=!valid?'neutral':score>=80?'school':score>=60?'preschool':'rose'
 return <span className="achievement-score" data-tone={tone}>{valid?Math.round(score)+'%':'—'}</span>
}
