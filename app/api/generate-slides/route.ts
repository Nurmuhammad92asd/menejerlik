import {NextResponse} from 'next/server'
// The authenticated Cloudflare Worker owns AI requests and quota enforcement.
export async function POST(){
 return NextResponse.json({error:'AI taqdimot xizmati uchun @topmenejerbot Mini App orqali kiring. Tahrirlanuvchi qolipdan foydalanish mumkin.'},{status:503,headers:{'Cache-Control':'no-store'}})
}
