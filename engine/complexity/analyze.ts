// Analisis statis berbasis aturan untuk batas ATAS. Konstruksi di luar aturan ditolak, tidak ditebak.
import type {Expr,Program,Stmt} from './lang';

type Term=Record<string,number>; // pangkat tiap variabel, mis. {n:2} atau {n:1,'log n':1}
export type Analysis={bound:string|null; rules:string[]; manual:string[]};
const inputs=['n','m'];

const times=(a:Term,b:Term)=>{const out={...a};for(const k in b)out[k]=(out[k]??0)+b[k];return out};
const covers=(a:Term,b:Term)=>Object.keys(b).every(k=>(a[k]??0)>=b[k]||(k.startsWith('log ')&&(a[k.slice(4)]??0)>0));
function simplify(terms:Term[]):Term[]{
  return terms.filter((t,i)=>!terms.some((u,j)=>i!==j&&covers(u,t)&&(!covers(t,u)||j<i)));
}
const product=(a:Term[],b:Term[])=>simplify(a.flatMap(x=>b.map(y=>times(x,y))));

export function format(terms:Term[]):string{
  const one=(t:Term)=>Object.entries(t).sort().map(([k,p])=>p===1?k:k+(p===2?'²':p===3?'³':'^'+p)).join(' ')||'1';
  return `O(${terms.map(one).sort().join(' + ')||'1'})`;
}

export function analyze(program:Program):Analysis {
  const rules=new Set<string>(),manual:string[]=[];
  function size(e:Expr,known:Map<string,Term[]>):Term[]|null{
    if(e.kind==='num')return [{}];
    if(e.kind==='var')return inputs.includes(e.name)?[{[e.name]:1}]:known.get(e.name)??null;
    if(e.kind==='bin'){
      const a=size(e.a,known),b=size(e.b,known);
      if(!a||!b)return null;
      if(e.op==='*')return product(a,b);
      if(e.op==='+'||e.op==='-')return simplify([...a,...b]);
      return e.op==='/'?a:null;
    }
    return null;
  }
  function block(body:Stmt[],known:Map<string,Term[]>):Term[]{
    const total:Term[]=[{}];
    for(const s of body){
      if(s.kind==='for'){
        const from=size(s.from,known),to=size(s.to,known);
        if(!from||!to){manual.push(`Baris ${s.line}: batas loop tidak bisa dinyatakan dari n atau m.`);continue}
        const runs=simplify([...from,...to]);
        const inner=block(s.body,new Map(known).set(s.v,runs));
        total.push(...product(runs,inner));
        rules.add(runs.every(t=>!Object.keys(t).length)?'Loop dengan batas konstan dikalikan faktor 1.':'Loop for: jumlah putaran dikalikan biaya isinya. Batas yang bergantung pada indeks luar dibatasi oleh batas luarnya.');
      }else if(s.kind==='while'){
        const c=s.cond;
        const name=c.kind==='bin'&&c.a.kind==='var'?c.a.name:null;
        const step=s.body.find(x=>x.kind==='assign'&&x.name===name);
        const scales=step?.kind==='assign'&&step.value.kind==='bin'&&['*','/'].includes(step.value.op)&&step.value.b.kind==='num'&&step.value.b.value>1;
        const onlyUpdate=s.body.every(x=>x===step||x.kind==='work');
        const growth=scales&&step.value.kind==='bin'?step.value.op:null;
        const limit=c.kind==='bin'?(growth==='/'&&name?known.get(name)??(inputs.includes(name)?[{[name]:1}]:null):size(c.b,known)):null;
        const variable=limit?.length===1?inputs.find(v=>limit[0][v]):undefined;
        if(growth&&onlyUpdate&&variable){total.push({['log '+variable]:1});rules.add('Loop while yang membagi atau mengali dengan konstanta berjalan O(log) kali.')}
        else manual.push(`Baris ${s.line}: pola while ini perlu penalaran manual (misalnya argumen amortisasi).`);
      }else if(s.kind==='if'){
        total.push(...block(s.then,known),...block(s.else,known));
        rules.add('Percabangan: diambil cabang termahal sebagai batas atas.');
      }else if(s.kind==='assign'){
        const v=size(s.value,known);
        if(v)known.set(s.name,v);else known.delete(s.name);
      }else if(s.kind==='array'){
        const v=size(s.size,known);
        if(v)total.push(...v);else manual.push(`Baris ${s.line}: ukuran alokasi tidak dikenali.`);
      }else if(s.kind==='invoke')manual.push(`Baris ${s.line}: pemanggilan fungsi atau rekursi perlu relasi rekurensi.`);
      else if(s.kind==='put')rules.add('Insert dan lookup map diasumsikan O(1) rata-rata.');
    }
    return simplify(total);
  }
  const terms=block(program.main,new Map());
  rules.add('Blok berurutan dijumlahkan, lalu suku yang didominasi dibuang.');
  return {bound:manual.length?null:format(terms),rules:[...rules],manual};
}
