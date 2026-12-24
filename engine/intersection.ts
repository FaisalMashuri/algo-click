// Jalannya kode Intersection of Two Arrays, langkah demi langkah. Nomor baris menunjuk ke kode yang tampil di layar.
export type Method='brute'|'map';
export type Lists=[nums1:number[],nums2:number[]];
export type Seen=[value:number,open:boolean][];

export const codes:Record<Method,string[]>={
  brute:[
    'func intersectionBrute(nums1 []int, nums2 []int) []int {',
    '    var result []int',
    '    for _, a := range nums1 {',
    '        for _, b := range nums2 {',
    '            if a == b {',
    '                if !contains(result, a) {',
    '                    result = append(result, a)',
    '                }',
    '                break',
    '            }',
    '        }',
    '    }',
    '    return result',
    '}'],
  // Solusi pengguna, ditampilkan apa adanya.
  map:[
    'func intersection(nums1 []int, nums2 []int) []int {',
    '    var result []int',
    '    seen := make(map[int]bool)',
    '',
    '    for _, num := range nums1 {',
    '        seen[num] = true',
    '    }',
    '',
    '    for _, num := range nums2 {',
    '        if seen[num] {',
    '            seen[num] = false',
    '            result = append(result, num)',
    '        }',
    '    }',
    '    return result',
    '}'],
};

// i: posisi di nums1, j: posisi di nums2. result dan seen adalah keadaan sesudah langkah ini.
export type IntersectionStep={line:number;work:number;result:number[];seen:Seen}&(
  |{kind:'compare';i:number;j:number;same:boolean}
  |{kind:'add';i:number;j:number;fresh:boolean}
  |{kind:'mark';i:number;again:boolean}
  |{kind:'ask';j:number;state:'open'|'taken'|'absent'}
  |{kind:'take';j:number}
  |{kind:'return'});

export function traceIntersection([nums1,nums2]:Lists,method:Method):IntersectionStep[]{
  const steps:IntersectionStep[]=[], seen=new Map<number,boolean>();
  let work=0, result:number[]=[];
  const state=(line:number)=>({line,work,result,seen:[...seen]});
  if(method==='brute'){
    nums1.forEach((a,i)=>{
      for(let j=0;j<nums2.length;j++){
        const same=a===nums2[j];work++;
        steps.push({kind:'compare',i,j,same,...state(5)});
        if(!same)continue;
        const fresh=!result.includes(a);
        if(fresh)result=[...result,a];
        steps.push({kind:'add',i,j,fresh,...state(fresh?7:9)});
        break;
      }
    });
    return [...steps,{kind:'return',...state(13)}];
  }
  nums1.forEach((num,i)=>{
    const again=seen.has(num);work++;seen.set(num,true);
    steps.push({kind:'mark',i,again,...state(6)});
  });
  nums2.forEach((num,j)=>{
    const open=seen.get(num);work++;
    steps.push({kind:'ask',j,state:open===undefined?'absent':open?'open':'taken',...state(10)});
    if(!open)return;
    seen.set(num,false);result=[...result,num];
    steps.push({kind:'take',j,...state(12)});
  });
  return [...steps,{kind:'return',...state(15)}];
}
