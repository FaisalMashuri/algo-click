import {builtins,type Expr,type Program,type Stmt} from './lang';

export const categories={work:'Operasi kerja',compare:'Perbandingan',assign:'Assignment',lookup:'Lookup',insert:'Insert',call:'Pemanggilan fungsi'} as const;
export type Category=keyof typeof categories;
// Model memori konseptual dalam "sel". Bukan layout atau ukuran memori runtime Go.
export type Memory={locals:number; arrays:number; entries:number; frames:number};
export type Step={line:number; vars:Record<string,number>; loops:number[]; ops:Category[]; mem:Memory; call:number};
export type Call={id:number; parent:number; depth:number; name:string; args:number[]; work:number};
export type Trace={steps:Step[]; calls:Call[]; peak:number; allocated:number; maxDepth:number};
export type Inputs=Record<string,number|number[]>;

const LIMIT=20000;
export const cells=(m:Memory)=>m.locals+m.arrays+m.entries+m.frames;
type Frame={vars:Map<string,number>; arrays:Map<string,number[]>; maps:Map<string,Map<number,number>>; loops:number[]; call:number; depth:number};

export function run(program:Program,inputs:Inputs):Trace {
  const steps:Step[]=[],calls:Call[]=[],frames:Frame[]=[];
  let peak=0,allocated=0,maxDepth=0,pending:Category[]=[];
  const newFrame=(call:number,depth:number):Frame=>({vars:new Map(),arrays:new Map(),maps:new Map(),loops:[],call,depth});
  frames.push(newFrame(-1,0));

  function memory():Memory{
    const m={locals:0,arrays:0,entries:0,frames:frames.length-1};
    for(const f of frames){
      m.locals+=f.vars.size;
      f.arrays.forEach(a=>m.arrays+=a.length);
      f.maps.forEach(x=>m.entries+=x.size);
    }
    return m;
  }
  function record(line:number,f:Frame){
    if(steps.length>=LIMIT)throw new Error(`Lebih dari ${LIMIT.toLocaleString('id-ID')} langkah. Kecilkan input, atau periksa loop yang tidak berhenti.`);
    const mem=memory();
    peak=Math.max(peak,cells(mem));
    steps.push({line,vars:Object.fromEntries(f.vars),loops:[...f.loops],ops:pending,mem,call:f.call});
    pending=[];
  }
  function value(e:Expr,f:Frame):number{
    switch(e.kind){
      case 'num':return e.value;
      case 'var':{
        const v=f.vars.get(e.name)??inputs[e.name];
        if(typeof v!=='number')throw new Error(`Variabel "${e.name}" belum punya nilai.`);
        return v;
      }
      case 'index':{
        const a=f.arrays.get(e.name)??inputs[e.name];
        const i=value(e.at,f);
        if(!Array.isArray(a)||i<0||i>=a.length)throw new Error(`Akses ${e.name}[${i}] di luar batas.`);
        return a[i];
      }
      case 'call':{
        if(e.name==='has'){
          const [target,key]=e.args;
          const map=target.kind==='var'?f.maps.get(target.name):undefined;
          if(!map)throw new Error('has() membutuhkan map.');
          pending.push('lookup');
          return map.has(value(key,f))?1:0;
        }
        const fn=Object.hasOwn(builtins,e.name)?builtins[e.name]:undefined;
        if(!fn)throw new Error(`Fungsi "${e.name}" tidak dikenal.`);
        return fn(...e.args.map(a=>value(a,f)));
      }
      case 'bin':{
        const a=value(e.a,f);
        if(e.op==='and')return a&&value(e.b,f)?1:0;
        if(e.op==='or')return a||value(e.b,f)?1:0;
        const b=value(e.b,f);
        switch(e.op){
          case '+':return a+b; case '-':return a-b; case '*':return a*b;
          case '/':return Math.floor(a/b); case '%':return a%b;
          case '<':return +(a<b); case '<=':return +(a<=b); case '>':return +(a>b); case '>=':return +(a>=b);
          case '==':return +(a===b); default:return +(a!==b);
        }
      }
    }
  }
  // Mengembalikan true bila fungsi yang sedang berjalan sudah `return`.
  function block(body:Stmt[],f:Frame):boolean{
    for(const s of body)if(exec(s,f))return true;
    return false;
  }
  function exec(s:Stmt,f:Frame):boolean{
    switch(s.kind){
      case 'for':{
        const to=value(s.to,f);
        for(let i=value(s.from,f);i<=to;i++){
          f.vars.set(s.v,i);f.loops.push(i);record(s.line,f);
          const done=block(s.body,f);
          f.loops.pop();
          if(done)return true;
        }
        f.vars.delete(s.v);
        return false;
      }
      case 'while':
        for(;;){
          const ok=value(s.cond,f);pending.push('compare');record(s.line,f);
          if(!ok)return false;
          if(block(s.body,f))return true;
        }
      case 'if':{
        const ok=value(s.cond,f);
        // Kondisi yang hanya berisi has() dihitung sebagai lookup, bukan perbandingan tambahan.
        if(!(s.cond.kind==='call'&&s.cond.name==='has'))pending.push('compare');
        record(s.line,f);
        return block(ok?s.then:s.else,f);
      }
      case 'assign':{const v=value(s.value,f);f.vars.set(s.name,v);pending.push('assign');record(s.line,f);return false}
      case 'array':{
        const size=value(s.size,f);
        if(size<0||size>10000)throw new Error('Ukuran array harus 0 sampai 10.000.');
        f.arrays.set(s.name,new Array(size).fill(0));allocated+=size;record(s.line,f);return false;
      }
      case 'map':f.maps.set(s.name,new Map());record(s.line,f);return false;
      case 'free':f.arrays.delete(s.name);f.maps.delete(s.name);record(s.line,f);return false;
      case 'put':{
        const map=f.maps.get(s.name);
        if(!map)throw new Error(`"${s.name}" bukan map.`);
        const key=value(s.key,f);
        if(!map.has(key))allocated++;
        map.set(key,value(s.value,f));pending.push('insert');record(s.line,f);return false;
      }
      case 'work':
        pending.push('work');
        if(f.call>=0)calls[f.call].work++;
        record(s.line,f);return false;
      case 'return':if(s.value)value(s.value,f);record(s.line,f);return true;
      case 'invoke':{
        const fn=Object.hasOwn(program.funcs,s.name)?program.funcs[s.name]:undefined;
        if(!fn)throw new Error(`Fungsi "${s.name}" belum didefinisikan.`);
        if(f.depth>=200)throw new Error('Rekursi lebih dalam dari 200. Periksa base case.');
        const args=s.args.map(a=>value(a,f));
        const id=calls.length;
        calls.push({id,parent:f.call,depth:f.depth,name:s.name,args,work:0});
        pending.push('call');record(s.line,f);
        const frame=newFrame(id,f.depth+1);
        fn.params.forEach((p,i)=>frame.vars.set(p,args[i]));
        frames.push(frame);maxDepth=Math.max(maxDepth,frame.depth);
        record(fn.line,frame);
        block(fn.body,frame);
        frames.pop();
        return false;
      }
    }
  }
  block(program.main,frames[0]);
  return {steps,calls,peak,allocated,maxDepth};
}

export function count(trace:Trace,enabled:readonly Category[],upTo=trace.steps.length){
  const byLine:Record<number,number>={},byCategory:Partial<Record<Category,number>>={};
  let total=0;
  for(let i=0;i<upTo;i++){
    const step=trace.steps[i];
    byLine[step.line]=(byLine[step.line]??0)+1;
    for(const op of step.ops){
      byCategory[op]=(byCategory[op]??0)+1;
      if(enabled.includes(op))total++;
    }
  }
  return {total,byLine,byCategory};
}
