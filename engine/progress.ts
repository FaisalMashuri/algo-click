import {aliases,itinerary,resolveLink,type Lesson} from './learning';
const legacy=['observe','beginner','brute','bottleneck','aha','lookup','map','coding','dry-run','break','correctness','tradeoffs','transfer'];
export type Progress={cursor:string; completed:string[]; notes:Record<string,string>};
// `raw`: progres susunan sekarang. `previous`: susunan 28 bab (hanya posisinya yang dibawa).
// `old`: indeks angka dari versi paling awal. Penanda selesai tidak pernah dipindahkan.
export function restore(lesson:Lesson, raw:string|null, previous:string|null, old:string|null):Progress {
  const steps=itinerary(lesson);
  const start=(chapter:string|undefined)=>(steps.find(x=>x.chapter.id===chapter)??steps[0]).key;
  const initial:Progress={cursor:start(old===null?undefined:aliases[legacy[Number(old)]]),completed:[],notes:{}};
  try {
    if(!raw){
      if(!previous)return initial;
      return {...initial,cursor:steps[resolveLink(lesson,String(JSON.parse(previous).cursor))].key};
    }
    const data=JSON.parse(raw);
    const ids=new Set(steps.map(x=>x.chapter.id));
    return {cursor:steps[resolveLink(lesson,String(data.cursor))].key,
      completed:Array.isArray(data.completed)?[...new Set<string>(data.completed.filter((id:string)=>ids.has(id)))]:[],
      notes:Object.fromEntries(Object.entries(data.notes??{}).filter(([id,text])=>ids.has(id)&&typeof text==='string')) as Record<string,string>};
  } catch{return initial}
}
