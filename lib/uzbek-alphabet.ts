// Presentation-only Uzbek alphabet conversion. Stored answers, identifiers and
// registered personal names are never rewritten. Foreign-language text is kept.
const technical=/^(?:english|cash|chatgpt|chat|chrome|chromium|photoshop|shopify|javascript|typescript|react|github|share|sheet|sheets|shell|shadcn|shakespeare|windows|switch|search|watch|launch|church|school|schools|teacher|teachers|teaching|speech|reach|teach|each|choose|choice|choices|check|checked|chess|challenge|child|children|chinese|china|chicago|english|french|spanish|finish|wish|fish|dish|push|rush|brush|wash|show|shown|shoes|shop|shopping|short|should|shall|she|ship|shift|shape|sharp|shark|shine|shiny|shadow|shirt|shoulder|share|shut|shout|shower|chair|cheese|chicken|cheap|chocolate|cherry|chain|change|chance|charge|chart|chapter|character|match|much|such|which|rich|touch|coach|branch|fetch|catch|patch|batch|beach|lunch|march|research|technology|technical|tech|machine|mechanism|achievement|achieve|sheets|cashflow|shanghai|flash|dashboard|workshop|scholarship|relationship|leadership|membership|ownership|partnership|champion|championship|speech|english-speaking)$/i
const english=/\b(?:the|what|which|where|when|why|how|who|whose|choose|complete|correct|sentence|word|meaning|translate|translation|pronoun|grammar|vocabulary|reading|writing|speaking|listening|is|are|was|were|have|has|had|does|did|will|would|could|should|this|these|those|there|they|their|we|you|your|our|my|his|her|she|he|it|and|or|but|of|to|for|from|with|in|on|at|not|can|must)\b/i
const uzSignal=/(?:[og][‘’ʻʼ`'](?=\p{L})|[öğşç]|\b(?:maktab|sinf\w*|fan\w*|savol\w*|javob\w*|uchun|bilan|hamda|qaysi|qanday|nima|nega|necha|tushun\w*|bilim\w*|natija\w*|test(?:lar|ni|da|dan|ga|imiz)\w*|bosqich\w*|foydalan\w*|boshl\w*|yakun\w*|ish\w*|boshqar\w*|tashkil\w*|tahlil\w*|shaxsiy|izoh\w*|mashq\w*|oquv\w*|uzbek|ingliz|tanla\w*|ber\w*|saqla\w*|bo‘l\w*|hamma|barcha|kerak|yangi|tuman\w*|viloyat\w*|shahar\w*|chegara\w*|toifa\w*|olimpiada\w*|sertifikat\w*|qo‘sh\w*|qayt\w*|guruh\w*|kirish|chiqish|quyidagi|qabul\w*|ta’lim\w*|xodim\w*|o‘rin\w*|tugma\w*|yubor\w*|miqdor\w*|hisob\w*|foiz\w*|masala\w*|qoid\w*|rejala\w*|tartib\w*|mavjud|bo'lib|mavzu\w*|kitob\w*|qism\w*|dars\w*|odam\w*|shakl\w*|chiziq\w*|shart\w*)\b)/iu
const uzWord=/^(?:shahar|shaxs|shart|shakl|sharif|sharq|sharoit|sharh|shar|shosh|shogird|shif|shifokor|shisha|shirin|shod|shovqin|shu|shunda|shundan|shuning|shubha|shukr|she'r|she’r|shoir|shunaqa|shunday|shuncha|shuningdek|shamol|sham|shanba|dushanba|seshanba|payshanba|shaxmat|shaffof|shikoyat|shikast|shov|shox|sho‘|sho'|chiq|chiz|chashma|chala|chaq|chal|charch|chiroy|chin|choy|chorak|chorva|chorshanba|chora|chodir|chek|chegar|chet|chop|cho‘|cho'|chuch|chumol|chunki|chun|bosh|tash|mash|yash|yosh|qosh|qush|osh|o‘sh|o'sh|qish|ish|kish|pish|tush|tesh|esh|uch|kuch|kech|kich|ich|och|soch|so‘ch|sach|qoch|qich|bech|nech|hech|yech|ko‘ch|ko'ch|ko‘sh|ko'sh|qarash|qarsh|aralash|birlashtir|birikish|rivojlanish|yozish|o‘qish|o'qish|bildirish|belgilash|saqlash|tanlash|yuklash|yuborish|tayyorlash|tekshir|tushuntir|o‘zgarish|o'zgarish|bajarish|o‘rganish|o'rganish|o‘rnatish|o'rnatish|topshiriq|topshir|qaytarish|yetkazish|to‘ldirish|to'ldirish|yaxshi|xush|xash|xech|qash|bo‘sh|bo'sh|a'zo|a’zo)/iu
const protectedPart=/(https?:\/\/[^\s<>"']+|www\.[^\s<>"']+|[\w.+-]+@[\w.-]+\.[\p{L}]{2,}|@[\w_]+|\/[a-zA-Z][\w_/-]*(?:@[\w_]+)?|<[^>]+>|```[\s\S]*?```|`[^`\n]*`|&(?:#\d+|#x[\da-f]+|[a-z]+);)/giu
const convertWord=(word:string)=>word
 .replace(/([og])([‘’ʻʼ`'´])(?=\p{L}|$)/giu,(_m:string,c:string)=>c==='O'?'Ö':c==='G'?'Ğ':c==='o'?'ö':'ğ')
 .replace(/sh|ch/gi,m=>m[0]==='S'?'Ş':m[0]==='s'?'ş':m[0]==='C'?'Ç':'ç')
export function newUzbek(text:string,force=false):string{
 if(!/[og][‘’ʻʼ`'´]|sh|ch/i.test(text))return text
 return text.split(protectedPart).map((part,index)=>{
  if(index%2||!part)return part
  return part.split('\n').map(line=>{
   const uz=force||uzSignal.test(line)
   if(!uz&&english.test(line))return line
   return line.replace(/[\p{L}\p{M}]+(?:[‘’ʻʼ`'´][\p{L}\p{M}]*)*/gu,word=>{
    if(technical.test(word)||/^(?:o[’']clock|[a-z]+[’'](?:s|t|d|m|ll|re|ve))$/i.test(word)&&!uzWord.test(word)&&!/[‘ʻʼ]/.test(word))return word
    // Standalone foreign options such as "shoe" or "check" must not change.
    const oldApostrophe=/[og][‘ʻʼ´]|[og][’`'](?=\p{L})/iu.test(word)
    return uz||uzWord.test(word)||oldApostrophe?convertWord(word):word
   })
  }).join('\n')
 }).join('')
}
// Only Telegram display fields are converted. Commands, callback data, URLs,
// phone numbers, IDs and correctness indices are left exactly as received.
export function telegramAlphabet(body:Record<string,unknown>,preserveText=false):Record<string,unknown>{
 const convert=(value:unknown,key=''):unknown=>{
  if(typeof value==='string')return preserveText&&['text','question','explanation'].includes(key)?value:['text','caption','question','explanation','description','label'].includes(key)?newUzbek(value):value
  if(Array.isArray(value))return value.map(v=>convert(v,key==='options'?'text':key))
  if(!value||typeof value!=='object')return value
  const item=value as Record<string,unknown>
  // Entity offsets refer to the original Unicode string.
  if(item.entities||item.caption_entities||item.question_entities||item.explanation_entities||item.text_entities)return item
  const mapped=Object.fromEntries(Object.entries(item).map(([k,v])=>[k,k==='keyboard'&&Array.isArray(v)?v.map(row=>Array.isArray(row)?row.map(button=>button&&typeof button==='object'&&('request_contact' in button||'web_app' in button)?convert(button):button):row):convert(v,k)]))
  if(Array.isArray(item.options)&&Array.isArray(mapped.options)){
   const values=(list:unknown[])=>list.map(o=>typeof o==='string'?o:String((o as {text?:unknown})?.text??'')).map(x=>x.replace(/^[A-D][.)]\s*/,''))
   if(new Set(values(mapped.options)).size<new Set(values(item.options)).size)mapped.options=item.options
  }
  return mapped
 }
 return convert(body) as Record<string,unknown>
}

export function preserveQuestion(q:{id?:string;topicId?:string;sectionId?:string;question:string;options?:string[]}):boolean{
 if(/english|ingliz/i.test([q.id,q.topicId,q.sectionId].join(' ')))return true
 if(/\b(?:harf\w*|alifbo\w*|imlo\w*|tovush\w*|orfograf\w*|yozilish\w*|yoziladi|yozilgan)\b/iu.test(q.question))return true
 const opts=q.options??[],converted=opts.map(o=>newUzbek(o))
 return new Set(converted).size<new Set(opts).size
}
