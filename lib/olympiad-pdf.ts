import {newUzbek} from './uzbek-alphabet'
import {certificateQr} from './certificate-qr'
import {renderAwardPdf} from './certificate-pdf'
import type {Cert} from './olympiad-certificate'
export function awardPdf(c:Cert):Uint8Array{
 return renderAwardPdf({kind:'olympiad',subject:newUzbek(c.track,true),name:c.name,school:newUzbek(c.school,true),region:newUzbek(c.region,true),district:newUzbek(c.district,true),correct:c.score,total:c.total,rank:c.rank,stage:newUzbek(c.stage,true),date:c.week,id:c.code,qr:certificateQr('https://menejerlik.nurmuhammadtalatbekov.workers.dev/api/olympiad/verify?code='+c.code)})
}
