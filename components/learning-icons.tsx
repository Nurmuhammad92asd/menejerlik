'use client'
import {School,Baby,Wrench,GraduationCap,BrainCircuit,Presentation,Calculator,Brain,Award,Trophy,UserRound,MapPin,HeartPulse,BriefcaseBusiness,BookOpenCheck,ClipboardList,ChartNoAxesCombined,Clock3,BadgeCheck,Languages,Atom,FlaskConical,Dna,Globe,ScrollText,Monitor,Music,Palette,Footprints,HandHeart,MessageCircle,Blocks,BookOpen,Scale,Coins,Compass,Star,Microscope,PenLine,ShieldCheck,Store,type LucideIcon} from 'lucide-react'

export type IconTone='school'|'preschool'|'technical'|'violet'|'gold'|'rose'|'neutral'
export type LearningVisual={Icon:LucideIcon;tone:IconTone}
const v=(Icon:LucideIcon,tone:IconTone):LearningVisual=>({Icon,tone})
export const institutionVisuals={school:v(School,'school'),preschool:v(Baby,'preschool'),technical:v(Wrench,'technical')}
export const sectionVisuals={specialty:v(BookOpenCheck,'school'),standard:v(ShieldCheck,'technical'),skill:v(BrainCircuit,'violet')}
const serviceVisuals:Record<string,LearningVisual>={
 'Bilim Market':v(Store,'gold'),
 'O‘quvchilar akademiyasi':v(GraduationCap,'school'),'Fan testlari':v(GraduationCap,'school'),'Maktab o‘qituvchilari':v(BookOpenCheck,'school'),'Fanlar va attestatsiya':v(BookOpenCheck,'school'),
 'MTT pedagoglari':v(Blocks,'preschool'),'Tarbiyachilar va pedagoglar':v(Blocks,'preschool'),'MTT hamshiralari':v(HeartPulse,'rose'),'Hamshiralar':v(HeartPulse,'rose'),
 'Shaxsiy kabinet':v(UserRound,'technical'),'Mening natijalarim':v(ChartNoAxesCombined,'technical'),'Shaxsiy natijalarim':v(ChartNoAxesCombined,'technical'),
 'Mening profilim':v(UserRound,'technical'),'Ro‘yxatdan o‘tish':v(UserRound,'technical'),'Muassasam va ro‘yxatdan o‘tish':v(MapPin,'technical'),'Hudud va muassasa reytingi':v(MapPin,'technical'),
 'Sertifikatlarim':v(BadgeCheck,'gold'),'Reyting':v(Trophy,'gold'),'Umumiy reyting':v(Trophy,'gold'),'Maktab reytingi':v(Trophy,'gold'),'Maktabgacha ta’lim reytingi':v(Trophy,'gold'),'Texnikum reytingi':v(Trophy,'gold'),
 'Maktab direktorlari':v(BriefcaseBusiness,'school'),'Menejerlik va imtihon':v(BriefcaseBusiness,'school'),'Maktabgacha ta’lim':institutionVisuals.preschool,'Direktorlar (mudiralar)':v(BriefcaseBusiness,'preschool'),
 'Texnikum':institutionVisuals.technical,'Boshqaruv va kasbiy tayyorgarlik':v(Wrench,'technical'),
 'PISA':v(Calculator,'technical'),'Mantiq va IQ':v(Brain,'violet'),'Prezident maktabi':v(Award,'gold'),'Respublika olimpiadasi':v(Trophy,'gold'),'Respublika onlayn olimpiadasi':v(Trophy,'gold'),
 'AI yordamchi':v(BrainCircuit,'violet'),'Taqdimot yaratish':v(Presentation,'technical'),'O‘qishni davom ettirish':v(Clock3,'school'),'Yakuniy murakkab aralash sinov':v(ClipboardList,'violet')
}
export const serviceVisual=(title:string)=>serviceVisuals[title]??v(BookOpen,'neutral')
const subjectVisuals:Record<string,LearningVisual>={
 math:v(Calculator,'technical'),english:v(Languages,'violet'),uzbek:v(PenLine,'school'),science:v(Microscope,'school'),history:v(ScrollText,'gold'),geography:v(Globe,'technical'),informatics:v(Monitor,'technical'),
 physics:v(Atom,'violet'),chemistry:v(FlaskConical,'rose'),biology:v(Dna,'school'),reading:v(BookOpen,'school'),literature:v(BookOpenCheck,'violet'),russian:v(Languages,'rose'),
 music:v(Music,'violet'),art:v(Palette,'rose'),technology:v(Wrench,'technical'),sport:v(Footprints,'school'),ethics:v(HandHeart,'preschool'),law:v(Scale,'technical'),economics:v(Coins,'gold'),astronomy:v(Star,'violet'),drawing:v(Compass,'technical')
}
const attestationVisuals:Record<string,LearningVisual>={
 matematika:subjectVisuals.math,boshlangich:v(Blocks,'school'),'ona-tili-adabiyot':subjectVisuals.literature,'ingliz-tili':subjectVisuals.english,'rus-tili':subjectVisuals.russian,
 kimyo:subjectVisuals.chemistry,fizika:subjectVisuals.physics,biologiya:subjectVisuals.biology,geografiya:subjectVisuals.geography,tarix:subjectVisuals.history,informatika:subjectVisuals.informatics,
 musiqa:subjectVisuals.music,'tasviriy-sanat':subjectVisuals.art,texnologiya:subjectVisuals.technology,'jismoniy-tarbiya':subjectVisuals.sport,tarbiya:subjectVisuals.ethics,
 'mtt-tarbiyachi':v(Blocks,'preschool'),'mtt-musiqa':subjectVisuals.music,'mtt-logoped':v(MessageCircle,'technical'),'mtt-psixolog':v(Brain,'violet'),'mtt-jismoniy':subjectVisuals.sport
}
const academyVisuals:Record<string,LearningVisual>={pisa:serviceVisuals.PISA,english:subjectVisuals.english,math:subjectVisuals.math,science:subjectVisuals.science,logic:serviceVisuals['Mantiq va IQ'],president:serviceVisuals['Prezident maktabi'],olympiad:serviceVisuals['Respublika olimpiadasi']}
export const academyVisual=(id:string)=>academyVisuals[id]??v(GraduationCap,'neutral')
export const subjectVisual=(id:string)=>subjectVisuals[id]??v(BookOpen,'neutral')
export const attestationVisual=(id:string)=>attestationVisuals[id]??v(GraduationCap,'neutral')
export function IconBadge({visual,large=false}:{visual:LearningVisual;large?:boolean}){
 const {Icon,tone}=visual
 return <span className={'learning-icon'+(large?' learning-icon-large':'')} data-tone={tone} aria-hidden="true"><Icon size={large?26:22} strokeWidth={1.85}/></span>
}
export function LearningGlyph({visual}:{visual:LearningVisual}){const {Icon}=visual;return <Icon size={18} strokeWidth={1.85} aria-hidden="true"/>}
