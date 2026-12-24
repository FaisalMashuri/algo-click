import {readFileSync} from 'node:fs';
import {describe,expect,it} from 'vitest';
import {codes,traceIntersection,type Lists} from '../engine/intersection';
import {intersectionScene} from '../engine/intersection-scene';
import {apart,bruteFrames,bruteWork,fastWork,frames,lists,mapFrames,mapWork,parts,slowWork} from '../engine/intersection-story';
import {colors} from '../engine/scenes';

const pairs:Lists[]=[lists,apart,[[1,2,2,1],[2,2]],[[4,9,5],[9,4,9,8,4]],[[1,2],[3,4]],[[5,5],[5,5,5]],[[6],[2,4,6,8]],[[0,-1],[-1,0]]];

describe('Intersection of Two Arrays',()=>{
  it('kedua cara memberi irisan yang unik',()=>{
    for(const pair of pairs)for(const method of ['brute','map'] as const){
      const want=[...new Set(pair[0])].filter(v=>pair[1].includes(v)).sort();
      expect([...traceIntersection(pair,method).at(-1)!.result].sort(),`${method} ${JSON.stringify(pair)}`).toEqual(want);
    }
  });
  it('angka yang dikutip sama dengan jalannya kode',()=>{
    expect([bruteWork,mapWork]).toEqual([9,8]);
    expect(traceIntersection(lists,'brute').at(-1)!.result).toEqual([7,3]);
    expect(traceIntersection(lists,'map').at(-1)!.result).toEqual([3,7]);
    expect(traceIntersection(apart,'brute').at(-1)!.work).toBe(slowWork(4));
    expect(traceIntersection(apart,'map').at(-1)!.work).toBe(fastWork(4));
  });
  it('kode di layar sama dengan Go referensi',()=>{
    const go=readFileSync('algorithms/intersection-of-two-arrays/solution.go','utf8').replace(/\r/g,'').replace(/\t/g,'    ');
    for(const code of Object.values(codes))expect(go).toContain(code.slice(1).join('\n'));
  });
  it('bagian urut dan lengkap, baris yang disorot ada',()=>{
    const order=frames.map(f=>f.part);
    expect(order).toEqual([...order].sort((a,b)=>a-b));
    expect(new Set(order).size).toBe(parts.length);
    for(const f of frames)if(f.code)expect(codes[f.code.of][f.code.line-1]).toBeTruthy();
  });
  it('tiap adegan punya id unik, posisi berupa angka, dan isi hasil yang sesuai',()=>{
    for(const f of [...frames,...pairs.flatMap(p=>[...bruteFrames(p),...mapFrames(p)])]){
      const s=intersectionScene(f);
      expect(new Set(s.it.map(i=>i.id)).size,f.title).toBe(s.it.length);
      expect(s.it.length>0&&s.it.every(i=>[...i.p,...i.s].every(Number.isFinite)),f.title).toBe(true);
      if(f.result)expect(s.it.filter(i=>/^r-?\d/.test(i.id)).map(i=>i.v)).toEqual(f.result);
    }
  });
  it('mode tebak tidak membocorkan hasil',()=>{
    for(const all of [bruteFrames(),mapFrames()])all.forEach((f,k)=>{
      if(!f.check)return;
      const s=intersectionScene(f,true);
      expect(s.it.find(i=>i.id==='b'+f.j)!.c).toBe(colors.yellow);
      expect(f.result).toEqual(all[k-1]?.result??[]);
    });
  });
});
