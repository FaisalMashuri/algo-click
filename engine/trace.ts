export type Operation = 'INIT'|'VISIT'|'COMPARE'|'LOOKUP'|'INSERT'|'RETURN';
export type Step = { id:number; operation:Operation; line:number; explanation:string; i:number|null; j:number|null; value:number|null; complement:number|null; entries:[number,number][]; checks:number; result:[number,number]|null; comparison:boolean|null };
export type Variant = 'correct'|'insert-first'|'index-key';
export function parseInput(raw:string, targetRaw:string): { numbers:number[]; target:number } {
  if (!raw.trim() || !targetRaw.trim()) throw new Error('Masukkan array dan target.');
  const parts = raw.split(',').map(x=>x.trim());
  if (parts.some(x=>!/^[-+]?\d+$/.test(x)) || !/^[-+]?\d+$/.test(targetRaw.trim())) throw new Error('Gunakan bilangan bulat yang dipisahkan koma.');
  const numbers=parts.map(Number), target=Number(targetRaw);
  if (numbers.length > 30) throw new Error('Maksimal 30 angka agar trace tetap responsif.');
  if ([...numbers,target].some(x=>!Number.isSafeInteger(x)||Math.abs(x)>1000000)) throw new Error('Gunakan bilangan bulat antara -1.000.000 dan 1.000.000.');
  return {numbers,target};
}
export function trace(numbers:number[], target:number, method:'brute'|'map', variant:Variant='correct'):Step[] {
  const steps:Step[]=[]; const map=new Map<number,number>(); let checks=0;
  const push=(operation:Operation,line:number,explanation:string,i:number|null=null,j:number|null=null,complement:number|null=null,result:[number,number]|null=null,comparison:boolean|null=null)=>steps.push({id:steps.length,operation,line,explanation,i,j,value:i===null?null:numbers[i],complement,entries:Array.from(map.entries()),checks,result,comparison});
  push('INIT',method==='map'?2:1,'Mulai dengan belum ada pasangan yang diperiksa.');
  if(method==='brute') {
    for(let i=0;i<numbers.length;i++) for(let j=i+1;j<numbers.length;j++) {
      checks++; const match=numbers[i]+numbers[j]===target;
      push('COMPARE',4,`${numbers[i]} + ${numbers[j]} ${match?'=':'≠'} ${target}`,i,j,null,null,match);
      if(match){push('RETURN',5,`Pasangan ditemukan pada indeks ${i} dan ${j}.`,i,j,null,[i,j],true); return steps;}
    }
  } else {
    for(let i=0;i<numbers.length;i++) {
      const value=numbers[i], complement=target-value;
      push('VISIT',3,`Kunjungi angka ${value} pada indeks ${i}.`,i);
      if(variant==='insert-first'){map.set(value,i);push('INSERT',5,'BUG: angka saat ini dimasukkan sebelum lookup.',i,null,complement);}
      checks++;
      push('LOOKUP',variant==='insert-first'?6:5,`Cari ${complement}: ${target} − ${value}.`,i,null,complement);
      const found=map.get(complement);
      if(found!==undefined){push('RETURN',variant==='insert-first'?7:6,`Lookup menemukan indeks ${found}; kembalikan [${found}, ${i}].`,i,found,complement,[found,i],true);return steps;}
      map.set(variant==='index-key'?i:value,i);
      if(variant!=='insert-first') push('INSERT',8,variant==='index-key'?'BUG: indeks dipakai sebagai key, bukan angka.':`Simpan ${value} → ${i} untuk langkah berikutnya.`,i,null,complement);
    }
  }
  push('RETURN',method==='map'?10:9,'Semua kemungkinan telah diperiksa; tidak ada pasangan.',null,null,null,null,false);return steps;
}
export const mapCode = [
'func twoSum(nums []int, target int) []int {',
'    seen := make(map[int]int)',
'    for i, num := range nums {',
'        complement := target - num',
'        if j, ok := seen[complement]; ok {',
'            return []int{j, i}',
'        }',
'        seen[num] = i',
'    }',
'    return nil',
'}'];
export const bruteCode = ['func twoSumBrute(nums []int, target int) []int {','    for i := 0; i < len(nums); i++ {','        for j := i + 1; j < len(nums); j++ {','            if nums[i] + nums[j] == target {','                return []int{i, j}','            }','        }','    }','    return nil','}'];

export function mapSource(variant:Variant):string[] {
  const lines=[...mapCode];
  if(variant==='index-key')lines[7]='        seen[i] = i';
  if(variant==='insert-first'){
    const [insert]=lines.splice(7,1);
    lines.splice(4,0,insert);
  }
  return lines;
}
