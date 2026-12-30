export const MARKET_SECTORS={school:'Maktab',preschool:'Bog‘cha',technical:'Texnikum'} as const
export type MarketSector=keyof typeof MARKET_SECTORS
export const MARKET_CATEGORIES:Record<MarketSector,readonly string[]>={school:['Rasm va dizayn','Qo‘l mehnati','Maket va ixtiro','Raqamli loyiha'],preschool:['Rasm va applikatsiya','Ijodiy buyum','Uslubiy material'],technical:['Hunarmandchilik','Tikuvchilik','Texnik loyiha','Raqamli mahsulot']}
export const MARKET_MODES={auction:'Auksion',fixed:'Belgilangan narx',custom:'Buyurtma'} as const
export type MarketMode=keyof typeof MARKET_MODES
export type MarketStatus='pending'|'active'|'reserved'|'closed'|'rejected'|'cancelled'
export type MarketItem={id:string;sector:MarketSector;category:string;title:string;description:string;mode:MarketMode;status:MarketStatus;price:number;current_price:number;bid_count:number;ends_at:number|null;created_at:number;region:string;district:string;institution:string;delivery:string;has_image:number;mine:boolean;leading:boolean;interested:boolean;is_favorite:boolean;preview?:string|null}
export const MARKET_MIN=1000,MARKET_MAX=10000000,MARKET_STEP=1000
export const marketMoney=(n:number)=>new Intl.NumberFormat('uz-UZ').format(n)+' so‘m'
export const sectorValid=(v:unknown):v is MarketSector=>typeof v==='string'&&Object.hasOwn(MARKET_SECTORS,v)
export const modeValid=(v:unknown):v is MarketMode=>typeof v==='string'&&Object.hasOwn(MARKET_MODES,v)
export const moneyValid=(v:unknown):v is number=>typeof v==='number'&&Number.isSafeInteger(v)&&v>=MARKET_MIN&&v<=MARKET_MAX&&v%MARKET_STEP===0
export const nextMarketBid=(price:number,bids:number)=>bids?price+MARKET_STEP:price
export const MARKET_STATUS:Record<MarketStatus,string>={pending:'Tekshiruvda',active:'Faol',reserved:'Band qilingan',closed:'Taklif bo‘lmagan',rejected:'Rad etilgan',cancelled:'Bekor qilingan'}
