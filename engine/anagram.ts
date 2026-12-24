// Jalannya kode Valid Anagram, langkah demi langkah. Nomor baris menunjuk ke kode yang tampil di layar.
export type Method='brute'|'count';
export type Words=[s:string,t:string];
export type Stock=[letter:string,left:number][];

export const codes:Record<Method,string[]>={
  brute:[
    'func isAnagramBrute(s string, t string) bool {',
    '    if len(s) != len(t) {',
    '        return false',
    '    }',
    '    used := make([]bool, len(t))',
    '    for i := 0; i < len(s); i++ {',
    '        found := false',
    '        for j := 0; j < len(t); j++ {',
    '            if !used[j] && s[i] == t[j] {',
    '                used[j] = true',
    '                found = true',
    '                break',
    '            }',
    '        }',
    '        if !found {',
    '            return false',
    '        }',
    '    }',
    '    return true',
    '}'],
  count:[
    'func isAnagram(s string, t string) bool {',
    '    if len(s) != len(t) {',
    '        return false',
    '    }',
    '    count := make(map[byte]int)',
    '    for i := 0; i < len(s); i++ {',
    '        count[s[i]]++',
    '    }',
    '    for i := 0; i < len(t); i++ {',
    '        if count[t[i]] == 0 {',
    '            return false',
    '        }',
    '        count[t[i]]--',
    '    }',
    '    return true',
    '}'],
};

// work: huruf yang dilihat (brute) atau perubahan stok (count). used: posisi t yang sudah dicoret sesudah langkah ini.
export type AnagramStep={line:number;work:number;used:number[];stock:Stock}&(
  |{kind:'length';same:boolean}
  |{kind:'look';i:number;j:number;result:'used'|'same'|'different'}
  |{kind:'add';i:number}
  |{kind:'need';j:number;ok:boolean}
  |{kind:'take';j:number}
  |{kind:'return';answer:boolean;why:'length'|'missing'|'done';i?:number;j?:number});

export function traceAnagram([s,t]:Words,method:Method):AnagramStep[]{
  const steps:AnagramStep[]=[], stock=new Map<string,number>();
  let work=0, used:number[]=[];
  const state=(line:number)=>({line,work,used,stock:[...stock]});
  steps.push({kind:'length',same:s.length===t.length,...state(2)});
  if(s.length!==t.length)return [...steps,{kind:'return',answer:false,why:'length',...state(3)}];
  if(method==='brute'){
    for(let i=0;i<s.length;i++){
      let found=false;
      for(let j=0;j<t.length&&!found;j++){
        work++;
        const result=used.includes(j)?'used':s[i]===t[j]?'same':'different';
        if(result==='same'){found=true;used=[...used,j]}
        steps.push({kind:'look',i,j,result,...state(9)});
      }
      if(!found)return [...steps,{kind:'return',answer:false,why:'missing',i,...state(16)}];
    }
    return [...steps,{kind:'return',answer:true,why:'done',...state(19)}];
  }
  for(let i=0;i<s.length;i++){
    work++;stock.set(s[i],(stock.get(s[i])??0)+1);
    steps.push({kind:'add',i,...state(7)});
  }
  for(let j=0;j<t.length;j++){
    const left=stock.get(t[j])??0;
    steps.push({kind:'need',j,ok:left>0,...state(10)});
    if(!left)return [...steps,{kind:'return',answer:false,why:'missing',j,...state(11)}];
    work++;stock.set(t[j],left-1);used=[...used,j];
    steps.push({kind:'take',j,...state(13)});
  }
  return [...steps,{kind:'return',answer:true,why:'done',...state(15)}];
}

export function readWords(rawS:string,rawT:string):Words{
  const words=[rawS,rawT].map(raw=>raw.trim().toLowerCase());
  if(words.some(w=>!w))throw new Error('Isi dulu kedua katanya.');
  if(words.some(w=>!/^[a-z]+$/.test(w)))throw new Error('Pakai huruf a–z saja, tanpa spasi.');
  if(words.some(w=>w.length>7))throw new Error('Maksimal 7 huruf per kata supaya muat di panggung.');
  return [words[0],words[1]];
}
