// Parser pseudocode terbatas. Tidak memakai eval: hanya konstruksi di bawah yang dikenali.
export type Expr =
  {kind:'num'; value:number} | {kind:'var'; name:string} |
  {kind:'bin'; op:string; a:Expr; b:Expr} |
  {kind:'index'; name:string; at:Expr} | {kind:'call'; name:string; args:Expr[]};

export type Stmt = {line:number} & (
  {kind:'for'; v:string; from:Expr; to:Expr; body:Stmt[]} |
  {kind:'while'; cond:Expr; body:Stmt[]} |
  {kind:'if'; cond:Expr; then:Stmt[]; else:Stmt[]} |
  {kind:'assign'; name:string; value:Expr} |
  {kind:'array'; name:string; size:Expr} | {kind:'map'; name:string} | {kind:'free'; name:string} |
  {kind:'put'; name:string; key:Expr; value:Expr} |
  {kind:'work'} | {kind:'invoke'; name:string; args:Expr[]} | {kind:'return'; value?:Expr}
);
export type Func = {name:string; params:string[]; body:Stmt[]; line:number};
export type Program = {main:Stmt[]; funcs:Record<string,Func>; lines:string[]};

export const builtins:Record<string,(...x:number[])=>number> = {
  min:Math.min, max:Math.max,
  flog:x=>Math.floor(Math.log2(x)),
  clog:x=>Math.ceil(Math.log2(x)),
  pow:(a,b)=>a**b,
  fact:x=>{let r=1;for(let i=2;i<=x;i++)r*=i;return r},
};
const levels=[['or'],['and'],['==','!=','<','<=','>','>='],['+','-'],['*','/','%']];

export function parseExpr(source:string):Expr {
  const tokens=source.match(/\d+|[A-Za-z_]\w*|==|!=|<=|>=|[-+*/%<>()[\],]|\S/g)??[];
  let at=0;
  const peek=()=>tokens[at];
  const expect=(t:string)=>{if(tokens[at++]!==t)throw new Error(`Diharapkan "${t}" pada "${source}".`)};
  function binary(level:number):Expr{
    if(level===levels.length)return atom();
    let left=binary(level+1);
    while(levels[level].includes(peek())){const op=tokens[at++];left={kind:'bin',op,a:left,b:binary(level+1)}}
    return left;
  }
  function list(close:string):Expr[]{
    const out:Expr[]=[];
    while(peek()!==close){out.push(binary(0));if(peek()!==',')break;at++}
    expect(close);return out;
  }
  function atom():Expr{
    const t=tokens[at++];
    if(t===undefined)throw new Error(`Ekspresi belum lengkap: "${source}".`);
    if(/^\d+$/.test(t))return {kind:'num',value:Number(t)};
    if(t==='('){const e=binary(0);expect(')');return e}
    if(t==='-')return {kind:'bin',op:'-',a:{kind:'num',value:0},b:atom()};
    if(!/^[A-Za-z_]/.test(t))throw new Error(`Simbol "${t}" tidak didukung.`);
    if(peek()==='('){at++;return {kind:'call',name:t,args:list(')')}}
    if(peek()==='['){at++;const index=binary(0);expect(']');return {kind:'index',name:t,at:index}}
    return {kind:'var',name:t};
  }
  const result=binary(0);
  if(at<tokens.length)throw new Error(`Tidak dikenali: "${tokens.slice(at).join(' ')}".`);
  return result;
}

export function parse(code:string):Program {
  const lines=code.replace(/\t/g,'  ').split('\n');
  if(lines.length>80)throw new Error('Maksimal 80 baris.');
  const rows=lines.map((raw,i)=>({line:i+1,indent:raw.length-raw.trimStart().length,text:raw.replace(/#.*/,'').trim()})).filter(r=>r.text);
  const funcs:Record<string,Func>={};
  let at=0;
  function block(indent:number):Stmt[]{
    const out:Stmt[]=[];
    while(at<rows.length&&rows[at].indent>=indent){
      const row=rows[at];
      if(row.indent>indent)throw new Error(`Baris ${row.line}: indentasi tidak sesuai.`);
      at++;
      const body=()=>{
        if(at>=rows.length||rows[at].indent<=indent)throw new Error(`Baris ${row.line}: blok kosong.`);
        return block(rows[at].indent);
      };
      try{
        const {text,line}=row;let m:RegExpMatchArray|null;
        if((m=text.match(/^func (\w+)\(([\w, ]*)\)$/))){
          funcs[m[1]]={name:m[1],params:m[2].split(',').map(p=>p.trim()).filter(Boolean),body:body(),line};
        }else if((m=text.match(/^for (\w+) = (.+) to (.+)$/))){
          out.push({kind:'for',line,v:m[1],from:parseExpr(m[2]),to:parseExpr(m[3]),body:body()});
        }else if((m=text.match(/^while (.+)$/))){
          out.push({kind:'while',line,cond:parseExpr(m[1]),body:body()});
        }else if((m=text.match(/^if (.+)$/))){
          const cond=parseExpr(m[1]),then=body();
          let other:Stmt[]=[];
          if(rows[at]?.indent===indent&&rows[at].text==='else'){at++;other=body()}
          out.push({kind:'if',line,cond,then,else:other});
        }else if(text==='work()')out.push({kind:'work',line});
        else if((m=text.match(/^free (\w+)$/)))out.push({kind:'free',line,name:m[1]});
        else if((m=text.match(/^put (\w+)\[(.+)\] = (.+)$/)))out.push({kind:'put',line,name:m[1],key:parseExpr(m[2]),value:parseExpr(m[3])});
        else if((m=text.match(/^return(?: (.+))?$/)))out.push({kind:'return',line,value:m[1]?parseExpr(m[1]):undefined});
        else if((m=text.match(/^(\w+) = map\(\)$/)))out.push({kind:'map',line,name:m[1]});
        else if((m=text.match(/^(\w+) = array\((.+)\)$/)))out.push({kind:'array',line,name:m[1],size:parseExpr(m[2])});
        else if((m=text.match(/^(\w+) = (.+)$/)))out.push({kind:'assign',line,name:m[1],value:parseExpr(m[2])});
        else{
          const e=parseExpr(text);
          if(e.kind!=='call')throw new Error('Perintah tidak didukung.');
          out.push({kind:'invoke',line,name:e.name,args:e.args});
        }
      }catch(error){
        const message=(error as Error).message;
        throw new Error(message.startsWith('Baris')?message:`Baris ${row.line}: ${message}`);
      }
    }
    return out;
  }
  const main=block(0);
  return {main,funcs,lines};
}
