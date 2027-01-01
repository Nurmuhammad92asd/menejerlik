import {presentationAIText,type OmniRouteEnv} from './omniroute'
import {parsePresentationInput,templatePresentation,presentationPrompt,validatePresentationAI} from './presentation-content'
export async function presentationApi(request:Request,env:OmniRouteEnv,userId:string){
 const error=(message:string,status:number)=>Response.json({error:message},{status,headers:{'Cache-Control':'no-store'}})
 try{
  const raw=await request.text();if(raw.length>6000)return error('So‘rov juda uzun.',413)
  let input
  try{input=parsePresentationInput(JSON.parse(raw))}catch{return error('Mavzu, yil yoki boshqa maydonlarni tekshiring.',400)}
  if(input.mode==='template')return Response.json(templatePresentation(input),{headers:{'Cache-Control':'no-store'}})
  const result=await presentationAIText(env,userId,presentationPrompt(input))
  if('error' in result)return error(result.error,result.status)
  try{return Response.json(validatePresentationAI(result.text,input),{headers:{'Cache-Control':'no-store'}})}
  catch{return error('AI to‘liq va to‘g‘ri shakldagi 12 slayd qaytarmadi. Qolipni oching yoki qayta urinib ko‘ring.',502)}
 }catch{return error('Taqdimot xizmati vaqtincha mavjud emas.',503)}
}
