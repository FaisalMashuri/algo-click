// Jalannya kode Ransom Note, langkah demi langkah. Nomor baris menunjuk ke kode yang tampil di layar.
import type {Method,Stock} from './anagram';

export type Pair=[note:string,magazine:string];
export const codes:Record<Method,string[]>={
  brute:[
    'func canConstructBrute(ransomNote string, magazine string) bool {',
    '    used := make([]bool, len(magazine))',
    '    for i := 0; i < len(ransomNote); i++ {',
    '        found := false',
    '        for j := 0; j < len(magazine); j++ {',
    '            if !used[j] && ransomNote[i] == magazine[j] {',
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
  // Solusi pengguna, ditampilkan apa adanya.
  count:[
    'func canConstruct(ransomNote string, magazine string) bool {',
    '    seen := make(map[rune]int)',
    '',
    '    for _, char := range magazine {',
    '        seen[char]++',
    '    }',
    '',
    '    for _, char := range ransomNote {',
    '        if seen[char] == 0 {',
    '            return false',
    '        }',
    '        seen[char]--',
    '    }',
    '    return true',
    '}'],
};

// i: posisi di surat, j: posisi di majalah. used: huruf majalah yang sudah digunting (brute).
export type RansomStep={line:number;work:number;used:number[];stock:Stock}&(
  |{kind:'look';i:number;j:number;result:'used'|'same'|'different'}
  |{kind:'add';j:number}
  |{kind:'need';i:number;ok:boolean}
  |{kind:'take';i:number}
  |{kind:'return';answer:boolean;i?:number});

export function traceRansom([note,magazine]:Pair,method:Method):RansomStep[]{
  const steps:RansomStep[]=[], stock=new Map<string,number>();
  let work=0, used:number[]=[];
  const state=(line:number)=>({line,work,used,stock:[...stock]});
  if(method==='brute'){
    for(let i=0;i<note.length;i++){
      let found=false;
      for(let j=0;j<magazine.length&&!found;j++){
        work++;
        const result=used.includes(j)?'used':note[i]===magazine[j]?'same':'different';
        if(result==='same'){found=true;used=[...used,j]}
        steps.push({kind:'look',i,j,result,...state(6)});
      }
      if(!found)return [...steps,{kind:'return',answer:false,i,...state(13)}];
    }
    return [...steps,{kind:'return',answer:true,...state(16)}];
  }
  for(let j=0;j<magazine.length;j++){
    work++;stock.set(magazine[j],(stock.get(magazine[j])??0)+1);
    steps.push({kind:'add',j,...state(5)});
  }
  for(let i=0;i<note.length;i++){
    const left=stock.get(note[i])??0;
    steps.push({kind:'need',i,ok:left>0,...state(9)});
    if(!left)return [...steps,{kind:'return',answer:false,i,...state(10)}];
    work++;stock.set(note[i],left-1);
    steps.push({kind:'take',i,...state(12)});
  }
  return [...steps,{kind:'return',answer:true,...state(14)}];
}
