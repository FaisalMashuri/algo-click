export const pillars = {
  think: ['Learn how to think', 'Computational Thinking'],
  measure: ['Learn how to measure', 'Complexity & Performance'],
  data: ['Learn how data works', 'Memory & Data Representation'],
  choose: ['Learn how to choose', 'Data Structures & Access Patterns'],
  discover: ['Learn how to discover', 'Guided Discovery & Implementation'],
  transfer: ['Learn how to solve independently', 'Knowledge Transfer'],
} as const;
export type Pillar = keyof typeof pillars;
export type Visual =
  {numbers:number[]; active?:number[]; good?:number[]; pointers?:Record<string,number>; note?:string} |
  {pairs:number[]; show:'all'|'no-diagonal'|'unique'; note?:string};
export type Option = {label:string; feedback:string; correct?:boolean};
export type Tool = 'scale'|'pair-grid'|'arrange'|'stopwatch'|'derive'|'staircase'|'memory'|'containers'|'hash'|'growth'|'order'|'live-code'|'trace'|'cost';
// Teks isi boleh memakai **tebal** dan `kode`.
export type Block = string | {code:string[]} | {table:string[][]};
export type Step = {prompt:string; visual?:Visual} & (
  {kind:'choice'; options:Option[]} |
  {kind:'number'; answers:string[]; wrong:string; right:string} |
  {kind:'order'; cards:string[]; wrong:string; right:string} |
  {kind:'write'; checklist:string[]}
);
// `ask`: penjelasan (`reveal`) baru muncul setelah semua langkah dijawab. `tool`: eksperimen bebas.
export type Scene = {id:string; title:string; say:string; intro?:Block[]} & (
  {method:'ask'; steps:Step[]; hints?:string[]; reveal?:Block[]} |
  {method:'tool'; tool:Tool} |
  {method:'read'}
);
// Scene terakhir setiap bab adalah bukti paham (`ask`); menyelesaikannya menandai bab selesai.
export interface Chapter {id:string; title:string; objective:string; bridge?:string; scenes:Scene[]}
export interface Stage {pillar:Pillar; chapters:Chapter[]}
export interface Lesson {id:string; title:string; stages:Stage[]}
export function itinerary(lesson:Lesson) {
  return lesson.stages.flatMap(stage=>stage.chapters.flatMap(chapter=>chapter.scenes.map(scene=>({
    stage,chapter,scene,key:[stage.pillar,chapter.id,scene.id].join('/')
  }))));
}
// Tautan dan posisi dari susunan lama (28 bab) diarahkan ke bab yang paling dekat isinya.
export const aliases:Record<string,string>={
  observe:'minta',constraints:'aturan',identity:'minta',beginner:'tangan-ke-kode',brute:'tangan-ke-kode',
  count:'satuan-kerja',loops:'turunkan-rumus',bottleneck:'yang-dicari',redundancy:'yang-dicari',aha:'yang-dicari',
  layout:'akses-vs-cari',visited:'isi-catatan',representation:'isi-catatan',
  access:'pilih-wadah',lookup:'pilih-wadah',map:'laci',tradeoffs:'bayaran',
  derive:'urutan-operasi',order:'urutan-operasi',break:'urutan-operasi',coding:'tulis-kode','dry-run':'tulis-kode',correctness:'bukti',
  'constraints-change':'rak-urut',alternatives:'tiga-barang',principle:'belanja',transfer:'login',reasoning:'login',
};
export function resolveLink(lesson:Lesson, path:string) {
  const steps=itinerary(lesson);
  const at=(p:string)=>steps.findIndex(step=>step.key===p || step.stage.pillar===p || step.key.startsWith(p+'/'));
  const exact=at(path);
  if(exact>=0)return exact;
  const chapter=aliases[path.split('/')[1]??path];
  return Math.max(0,steps.findIndex(step=>step.chapter.id===chapter));
}
