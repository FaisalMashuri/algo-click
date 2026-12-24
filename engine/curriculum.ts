// Membaca kurikulum dari Markdown: materi (Kurikulum-materi.md) adalah tulang punggung roadmap,
// soal (Kurikulum-soal.md) mengisi tiap module materi.
export type Problem={code:string;title:string;level?:'Easy'|'Medium'|'Hard';reasoning?:string};
export type Module={id:string;number:string;title:string;part:'fundamental'|'leetcode';focus:string;flagship?:string;prerequisites?:string;problems:Problem[]};
export type Family={code:string;title:string;module:string;change:string};

const levels={E:'Easy',M:'Medium',H:'Hard'} as const;
const slug=(text:string)=>text.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');

export function parseCurriculum(markdown:string){
  const modules:Module[]=[], family:Family[]=[];
  let current:Module|undefined;
  for(const raw of markdown.split('\n')){
    const line=raw.trim();
    let m:RegExpMatchArray|null;
    if((m=line.match(/^Module (\d{2}) — (.+)$/))){
      current={id:`${m[1]}-${slug(m[2])}`,number:m[1],title:m[2],part:Number(m[1])<4?'fundamental':'leetcode',focus:'',problems:[]};
      modules.push(current);
    } else if(/^PART [CD]\b/.test(line)){
      current=undefined;
    } else if((m=line.match(/^#(\d+) (.+?)\t(\d{2}) — [^\t]+\t(.+)$/))){
      family.push({code:'#'+m[1],title:m[2],module:m[3],change:m[4]});
    } else if(!current){
      continue;
    } else if((m=line.match(/^(?:Learning objective|Fundamental): (.+)$/))){
      current.focus=m[1];
    } else if((m=line.match(/^Prerequisites: (.+)$/))){
      current.prerequisites=m[1];
    } else if((m=line.match(/^Flagship: (.+)$/))){
      current.flagship=m[1].replace(/\.$/,'');
    } else if((m=line.match(/^(NV-\d{4})\t([^\t]+)\t(.+)$/))){
      current.problems.push({code:m[1],title:m[2],reasoning:m[3]});
    } else if((m=line.match(/^\d+\t#(\d+) (.+?)\t([EMH])(?:\t(.+))?$/))){
      current.problems.push({code:'#'+m[1],title:m[2],level:levels[m[3] as keyof typeof levels],reasoning:m[4]});
    } else if(!current.focus&&/^Pada module terakhir/.test(line)){
      current.focus=line;
    }
  }
  for(const item of modules)item.focus=item.focus.charAt(0).toUpperCase()+item.focus.slice(1);
  return {modules,family};
}

export type Material={code:string;title:string;insight?:string};
export type MaterialModule={id:string;number:string;title:string;phase:number;focus:string;aha?:string;materials:Material[];cases:string[]};
export type Phase={number:number;title:string;intro:string};
export type Later={number:string;title:string;chain:string};

export function parseMaterials(markdown:string){
  const phases:Phase[]=[], modules:MaterialModule[]=[], later:Later[]=[];
  let current:MaterialModule|undefined, caseTable=false, introFor:Phase|undefined;
  for(const raw of markdown.split('\n')){
    const line=raw.trim();
    let m:RegExpMatchArray|null;
    // Sesudah bagian DSA, yang diambil hanya daftar module lanjutan.
    if(/^II\. /.test(line))current=undefined;
    if((m=line.match(/^Phase (\d) — (.+)$/))){
      introFor={number:Number(m[1]),title:m[2],intro:''};phases.push(introFor);current=undefined;
    } else if((m=line.match(/^Module (\d{2}) — (.+)$/))){
      introFor=undefined;caseTable=false;
      current={id:`${m[1]}-${slug(m[2])}`,number:m[1],title:m[2],phase:phases.at(-1)?.number??1,focus:'',materials:[],cases:[]};
      modules.push(current);
    } else if((m=line.match(/^(\d{2}) — ([^\t]+)\t(.+→.+)$/))){
      later.push({number:m[1],title:m[2],chain:m[3]});
    } else if(introFor){
      introFor.intro=(introFor.intro+' '+line).trim();
    } else if(!current){
      continue;
    } else if((m=line.match(/^Pertanyaan utama: (.+)$/))){
      current.focus=m[1];
    } else if((m=line.match(/^Aha moment[^:]*: (.+)$/))){
      current.aha=m[1].charAt(0).toUpperCase()+m[1].slice(1);
    } else if((m=line.match(/^Case study: (.+?)\.?$/))){
      current.cases.push(...m[1].split(', '));
    } else if(/^Urutan case study|^Urutan\tSoal/.test(line)){
      caseTable=true;
    } else if((m=line.match(/^(\d{2}\.\d{2})\t([^\t]+)(?:\t(.+))?$/))){
      current.materials.push({code:m[1],title:m[2],insight:m[3]});
    } else if(caseTable&&(m=line.match(/^\d+\t([^\t]+)\t.+$/))){
      current.cases.push(m[1]);
    }
  }
  return {phases,modules,later};
}
