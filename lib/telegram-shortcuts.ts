export const TEST_SHORTCUTS = [
  [{id:'students',label:'📚 Fan testlari',service:'O‘quvchilar akademiyasi'},{id:'teachers',label:'👩‍🏫 Attestatsiya',service:'Maktab o‘qituvchilari'}],
  [{id:'directors',label:'🏫 Maktab direktorlari',service:'Maktab direktorlari'},{id:'mtt-directors',label:'🏫 MTT direktorlari',service:'Maktabgacha ta’lim'}],
  [{id:'mtt-teachers',label:'🧸 MTT pedagoglari',service:'MTT pedagoglari'},{id:'nurses',label:'🩺 MTT hamshiralari',service:'MTT hamshiralari'}],
  [{id:'technical',label:'🛠 Texnikum',service:'Texnikum'},{id:'pisa',label:'🌐 PISA',service:'PISA'}],
  [{id:'logic',label:'🧠 Mantiq va IQ',service:'Mantiq va IQ'},{id:'president',label:'🎯 Prezident maktabi',service:'Prezident maktabi'}],
  [{id:'olympiad',label:'🏆 Olimpiada',service:'Respublika onlayn olimpiadasi'}],
] as const
export function shortcutService(section:unknown):string|undefined {
  if(typeof section!=='string')return undefined
  if(section==='presentation')return 'Taqdimot yaratish'
  return TEST_SHORTCUTS.flat().find(item=>item.id===section)?.service
}
export function shortcutKeyboard(baseUrl:string) {
  return {inline_keyboard:[
    ...TEST_SHORTCUTS.map(row=>row.map(item=>({text:item.label,web_app:{url:baseUrl+'?section='+encodeURIComponent(item.id)}}))),
    [{text:'⬅️ Asosiy menyu',callback_data:'pm:home'}]
  ]}
}
