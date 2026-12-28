import { NextResponse } from 'next/server'
// Production requests are handled by the authenticated custom Cloudflare Worker.
// The old Next route accepted client-supplied totals; do not retain that write path.
export const dynamic = 'force-dynamic'
export function GET(){return NextResponse.json({error:'PISA reytingi faqat BILIM AI Worker orqali mavjud.'},{status:503})}
export function POST(){return NextResponse.json({error:'BILIM AI Worker orqali tasdiqlangan sessiyadan foydalaning.'},{status:410})}
