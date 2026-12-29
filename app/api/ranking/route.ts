import {getCloudflareContext} from '@opennextjs/cloudflare'
import {combinedRanking} from '@/lib/combined-ranking'
// The Cloudflare worker authenticates personal rank; this public fallback never trusts query-string user IDs.
export async function GET(request:Request){
 try{const {env}=await getCloudflareContext({async:true});if(!env.DB)throw Error('DB missing');return await combinedRanking(request,env.DB,null)}
 catch{return Response.json({success:false,error:'Reyting vaqtincha mavjud emas.'},{status:503})}
}
