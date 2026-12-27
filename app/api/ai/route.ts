// The Cloudflare custom worker authenticates and handles this route.
// Do not silently fall back to an operator-funded API from another runtime.
export async function GET(){return Response.json({error:'AI Cloudflare Worker orqali ishlaydi.'},{status:503})}
export async function POST(){return GET()}
