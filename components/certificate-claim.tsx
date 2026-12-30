'use client'
import {Award} from 'lucide-react'
import {getWebApp} from '@/lib/telegram'
export default function CertificateClaim(){
 function claim(){const url='https://t.me/topmenejerbot?start=certificate';const web=getWebApp() as (ReturnType<typeof getWebApp>&{openTelegramLink?:(url:string)=>void});if(web?.openTelegramLink)web.openTelegramLink(url);else window.open(url,'_blank','noopener,noreferrer')}
 return <div className="platform-card mt-3 space-y-2 p-3 text-foreground"><div className="flex items-center gap-2 font-bold"><Award className="text-primary" size={22}/> Sertifikatga erishdingiz</div><p className="text-sm text-muted-foreground">Natijangiz 70% dan yuqori. Telegram bot orqali ma’lumotlaringizni tasdiqlab sertifikat oling.</p><button type="button" className="platform-action w-full" onClick={claim}>Sertifikatni olish</button></div>
}
