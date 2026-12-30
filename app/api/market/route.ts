// The Cloudflare worker owns Telegram authentication and the D1 marketplace.
const unavailable=()=>Response.json({error:'Bilim Market uchun @topmenejerbot ichidagi ilovani oching. Bu serverda savdo bazasi ulanmagan.'},{status:503,headers:{'Cache-Control':'no-store'}})
export const GET=unavailable
export const POST=unavailable
