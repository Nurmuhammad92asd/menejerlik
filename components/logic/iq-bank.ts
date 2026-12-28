import type { BilingualText } from './logic-types'

export const levels = ['easy', 'medium', 'hard'] as const
export type IQLevel = typeof levels[number]
export const categories = ['sequence', 'calculation', 'deduction', 'spatial', 'attention'] as const
export type IQCategory = typeof categories[number]
export type IQQuestion = {
  id: string; category: IQCategory; level: IQLevel
  question: BilingualText; options: string[]; correct: number; explanation: BilingualText
}
export const categoryLabels: Record<IQCategory, BilingualText> = {
  sequence: {uz:'Sonli qonuniyat',en:'Number patterns'},
  calculation: {uz:'Hisoblash',en:'Numerical reasoning'},
  deduction: {uz:'Mantiqiy xulosa',en:'Deduction'},
  spatial: {uz:'Fazoviy fikrlash',en:'Spatial reasoning'},
  attention: {uz:'Diqqat va tahlil',en:'Attention and analysis'},
}
const bi = (uz:string,en:string):BilingualText => ({uz,en})
const mod = (n:number,m:number) => ((n%m)+m)%m
function item(level:IQLevel, d:number, k:number, i:number):IQQuestion {
  const n=i+2, a=n+2*d, b=2+d+i%5, c=3+d+(i%4)
  const category=categories[Math.floor(k/2)]
  let q:BilingualText, why:BilingualText, answer:number, wrong:number[]
  switch(k) {
    case 0: {
      const step=b, list=d===0?[a,a+step,a+2*step,a+3*step]:d===1?[a,a+step,a+2*step+1,a+3*step+3]:[a,a+step,a+step+c,a+2*step+c]
      answer=d===0?a+4*step:d===1?a+4*step+6:a+2*step+2*c
      q=bi('Ketma-ketlikni davom ettiring: '+list.join(', ')+', ?', 'Continue the sequence: '+list.join(', ')+', ?')
      why=d===0?bi('Har safar '+step+' qo‘shiladi.','Add '+step+' each time.'):d===1?bi('Qo‘shiladigan son har safar 1 ga ortadi.','The increment increases by 1 each time.'):bi('Navbat bilan '+step+' va '+c+' qo‘shiladi.','Alternate adding '+step+' and '+c+'.')
      wrong=[answer+1,answer-1,answer+step+2]; break
    }
    case 1: {
      const base=n+10*d, extra=d===0?0:d===1?1:c
      const list=[base]; for(let j=0;j<3;j++)list.push(list[j]*b+extra); answer=list[3]*b+extra
      q=bi('Keyingi sonni toping: '+list.join(', ')+', ?', 'Find the next number: '+list.join(', ')+', ?')
      why=extra?bi('Har safar '+b+' ga ko‘paytirib, '+extra+' qo‘shiladi.','Multiply by '+b+' and add '+extra+' each time.'):bi('Har safar '+b+' ga ko‘paytiriladi.','Each term is multiplied by '+b+'.')
      wrong=[answer-b,answer+b,answer+base*b]; break
    }
    case 2: {
      const x=a+b, y=c+d; answer=x*y-d*b
      q=bi(x+' qutining har birida '+y+' ta buyum bor. '+(d*b)+' tasi olindi. Nechta qoldi?', 'There are '+x+' boxes with '+y+' items each. '+(d*b)+' were removed. How many remain?')
      why=bi(x+' × '+y+' − '+(d*b)+' = '+answer, x+' × '+y+' − '+(d*b)+' = '+answer)
      wrong=[answer+y,answer-y,answer+b]; break
    }
    case 3: {
      const rate=b+d, x=n+d, total=rate*x+c; answer=Math.ceil(total/rate)
      q=bi('Bir idishga '+rate+' tadan buyum sig‘adi. '+total+' ta buyum uchun kamida nechta idish zarur?', 'Each container holds '+rate+' items. What is the minimum number of containers for '+total+' items?')
      why=bi(total+' ÷ '+rate+' natijasi yuqoriga yaxlitlanadi.','Round '+total+' ÷ '+rate+' up to a whole number.')
      wrong=[answer-1,answer+1,answer+2]; break
    }
    case 4: {
      const before=a, after=b; answer=before+after+1
      q=bi('Navbatda Dilshoddan oldin '+before+' kishi, keyin '+after+' kishi turibdi. Navbatda jami necha kishi?', 'In a queue, '+before+' people are ahead of Dilshod and '+after+' behind. How many people are in the queue?')
      why=bi('Oldindagilar, Dilshod va keyindagilar: '+before+' + 1 + '+after+'.','Count those ahead, Dilshod, and those behind: '+before+' + 1 + '+after+'.')
      wrong=[answer-1,answer+1,answer+2]; break
    }
    case 5: {
      const days=a+b, start=i%7, result=mod(start+days,7)
      const uz=['Dushanba','Seshanba','Chorshanba','Payshanba','Juma','Shanba','Yakshanba'], en=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']
      // Numbered weekday options keep options language-independent.
      q=bi('Bugun '+uz[start]+'. '+days+' kundan keyin haftaning nechanchi kuni? (Dushanba = 1)', 'Today is '+en[start]+'. What weekday number is it '+days+' days later? (Monday = 1)')
      answer=result+1; wrong=[mod(result+1,7)+1,mod(result+2,7)+1,mod(result+4,7)+1]
      why=bi('Hafta 7 kundan iborat. Javob — '+uz[result]+'.','A week has 7 days. The answer is '+en[result]+'.'); break
    }
    case 6: {
      const w=b+d+2,h=n+d; answer=2*(w+h)
      q=bi('To‘g‘ri to‘rtburchakning eni '+w+' sm, bo‘yi '+h+' sm. Uning perimetri necha sm?', 'A rectangle is '+w+' cm wide and '+h+' cm long. What is its perimeter in cm?')
      why=bi('Perimetr: 2 × ('+w+' + '+h+') = '+answer,'Perimeter: 2 × ('+w+' + '+h+') = '+answer)
      wrong=[w+h,answer+2,answer-2]; break
    }
    case 7: {
      const forward=a+b, back=b, right=c+d+n; answer=forward-back+right
      q=bi('Robot '+forward+' metr shimolga, '+back+' metr janubga, '+right+' metr sharqqa yurdi. Boshlang‘ich nuqtadan unga yetish uchun faqat shimol va sharqqa eng kam necha metr yuriladi?', 'A robot moves '+forward+' m north, '+back+' m south, then '+right+' m east. How many metres along north/east directions are minimally needed to reach it from the start?')
      why=bi('Shimolga '+(forward-back)+' m va sharqqa '+right+' m: '+answer+' m.','Net north '+(forward-back)+' m plus east '+right+' m: '+answer+' m.')
      wrong=[answer+back,answer-1,answer+1]; break
    }
    case 8: {
      const target=i%9+1, digits=Array.from({length:10+d*3},(_,j)=>(j%(3+d)===0||j===(i%7))?target:mod(target+j+1,10))
      answer=digits.filter(x=>x===target).length
      q=bi('Qator ichida '+target+' raqami necha marta uchraydi? '+digits.join(' '), 'How many times does the digit '+target+' occur? '+digits.join(' '))
      why=bi(target+' raqami '+answer+' marta uchraydi.', 'The digit '+target+' occurs '+answer+' times.')
      wrong=[answer-1,answer+1,answer+2]; break
    }
    default: {
      const nums=Array.from({length:5+d},(_,j)=>a+j*b), odd=nums[i%nums.length]+1
      nums[i%nums.length]=odd
      answer=odd
      q=bi('Qaysi son '+b+' qadamli qonuniyatga mos kelmaydi? '+nums.join(', '), 'Which number breaks the pattern with a step of '+b+'? '+nums.join(', '))
      why=bi('Qolgan sonlar '+a+' dan boshlangan va har safar '+b+' ga ortadigan ketma-ketlikka mos.','All other numbers fit a sequence starting at '+a+' with a step of '+b+'.')
      wrong=nums.filter(x=>x!==answer).slice(0,3)
    }
  }
  // Preserve distinct alternatives, even if a distractor happens to equal the answer.
  const values=[...new Set([answer,...wrong])]
  for(let off=1;values.length<4;off++) if(!values.includes(answer+off)) values.push(answer+off)
  const pos=mod(i+k+d,4)
  const opts=values.slice(1,4); opts.splice(pos,0,answer)
  return {id:'iq-'+level+'-'+k+'-'+i,category,level,question:q,explanation:why,options:opts.map(String),correct:pos}
}
export const IQ_BANK:IQQuestion[]=levels.flatMap((level,d)=>Array.from({length:10},(_,k)=>Array.from({length:10},(_,i)=>item(level,d,k,i))).flat())
function shuffle<T>(items:T[]):T[]{const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
export function createIQSession(level:IQLevel):IQQuestion[] {
  return shuffle(categories.flatMap(c=>shuffle(IQ_BANK.filter(q=>q.level===level&&q.category===c)).slice(0,4)))
}
