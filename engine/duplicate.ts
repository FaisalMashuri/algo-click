// Jalannya kode Contains Duplicate, langkah demi langkah. Nomor baris menunjuk ke kode yang tampil di layar.
import {parseInput} from './trace';

export type Method='brute'|'set';
export const codes:Record<Method,string[]>={
  brute:[
    'func containsDuplicateBrute(nums []int) bool {',
    '    for i := 0; i < len(nums); i++ {',
    '        for j := i + 1; j < len(nums); j++ {',
    '            if nums[i] == nums[j] {',
    '                return true',
    '            }',
    '        }',
    '    }',
    '    return false',
    '}'],
  set:[
    'func containsDuplicate(nums []int) bool {',
    '    seen := make(map[int]struct{})',
    '    for _, num := range nums {',
    '        if _, ok := seen[num]; ok {',
    '            return true',
    '        }',
    '        seen[num] = struct{}{}',
    '    }',
    '    return false',
    '}'],
};

// checks: perbandingan (brute) atau cek catatan (set) sampai langkah ini. seen: isi catatan sesudah langkah ini.
export type DupStep={line:number;checks:number;seen:number[]}&(
  |{kind:'compare';i:number;j:number;same:boolean}
  |{kind:'lookup';i:number;found:boolean}
  |{kind:'insert';i:number}
  |{kind:'return';held:number[];answer:boolean});

export function traceDuplicate(numbers:number[],method:Method):DupStep[]{
  const steps:DupStep[]=[];let checks=0;
  if(method==='brute'){
    for(let i=0;i<numbers.length;i++)for(let j=i+1;j<numbers.length;j++){
      const same=numbers[i]===numbers[j];checks++;
      steps.push({kind:'compare',line:4,checks,seen:[],i,j,same});
      if(same)return [...steps,{kind:'return',line:5,checks,seen:[],held:[i,j],answer:true}];
    }
    return [...steps,{kind:'return',line:9,checks,seen:[],held:[],answer:false}];
  }
  const seen=new Set<number>();
  for(let i=0;i<numbers.length;i++){
    const found=seen.has(numbers[i]);checks++;
    steps.push({kind:'lookup',line:4,checks,seen:[...seen],i,found});
    if(found)return [...steps,{kind:'return',line:5,checks,seen:[...seen],held:[i],answer:true}];
    seen.add(numbers[i]);
    steps.push({kind:'insert',line:7,checks,seen:[...seen],i});
  }
  return [...steps,{kind:'return',line:9,checks,seen:[...seen],held:[],answer:false}];
}

export function readNumbers(raw:string,empty='Isi dulu nomor tiketnya.'){
  if(!raw.trim())throw new Error(empty);
  const {numbers}=parseInput(raw,'0');
  if(numbers.length>8)throw new Error('Maksimal 8 angka supaya muat di panggung.');
  if(numbers.some(n=>Math.abs(n)>999))throw new Error('Pakai angka antara −999 dan 999.');
  return numbers;
}
