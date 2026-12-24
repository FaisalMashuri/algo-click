import {readFileSync} from 'node:fs';
import {describe,expect,it} from 'vitest';
import {codes,readWords,traceAnagram,type Words} from '../engine/anagram';
import {anagramScene} from '../engine/anagram-scene';
import {bruteFrames,bruteWork,countFrames,countWork,fastWork,frames,looks,parts,slowWork,words} from '../engine/anagram-story';
import {colors} from '../engine/scenes';

const pairs:Words[]=[words,['kasur','rusak'],['aab','abb'],['alam','ala'],['ala','alam'],['rat','car'],['a','a'],['a','b'],['anagram','nagaram'],['aaaaaaa','aaaaaaa']];
const sort=(w:string)=>[...w].sort().join('');

describe('Valid Anagram',()=>{
  it('kedua cara sepakat dengan membandingkan huruf yang diurutkan',()=>{
    for(const pair of pairs)for(const method of ['brute','count'] as const){
      const end=traceAnagram(pair,method).at(-1)!;
      expect(end.kind==='return'&&end.answer,`${method} ${pair}`).toBe(sort(pair[0])===sort(pair[1]));
    }
  });
  it('angka yang dikutip sama dengan jalannya kode',()=>{
    expect([bruteWork,countWork,looks]).toEqual([10,8,[2,1,4,3]]);
    expect([slowWork(1000),fastWork(1000)]).toEqual([500500,2000]);
    for(const pair of pairs.filter(([s,t])=>sort(s)===sort(t))){
      expect(traceAnagram(pair,'brute').at(-1)!.work).toBe(slowWork(pair[0].length));
      expect(traceAnagram(pair,'count').at(-1)!.work).toBe(fastWork(pair[0].length));
      expect(traceAnagram(pair,'count').at(-1)!.stock.every(([,left])=>left===0)).toBe(true);
    }
  });
  it('kode di layar sama dengan Go referensi',()=>{
    const go=readFileSync('algorithms/valid-anagram/solution.go','utf8').replace(/\r/g,'').replace(/\t/g,'    ');
    for(const code of Object.values(codes))expect(go).toContain(code.slice(1).join('\n'));
  });
  it('bagian urut dan lengkap, baris yang disorot ada',()=>{
    const order=frames.map(f=>f.part);
    expect(order).toEqual([...order].sort((a,b)=>a-b));
    expect(new Set(order).size).toBe(parts.length);
    for(const f of frames)if(f.code)expect(codes[f.code.of][f.code.line-1]).toBeTruthy();
  });
  it('tiap adegan punya id unik, posisi berupa angka, dan tumpukan setinggi stoknya',()=>{
    for(const f of [...frames,...pairs.flatMap(p=>[...bruteFrames(p),...countFrames(p)])]){
      const s=anagramScene(f);
      expect(s.it.length,f.title).toBeGreaterThan(0);
      expect(new Set(s.it.map(i=>i.id)).size,f.title).toBe(s.it.length);
      for(const i of s.it)expect([...i.p,...i.s].every(Number.isFinite),f.title).toBe(true);
      if(f.stock)expect(s.it.filter(i=>/^c._/.test(i.id))).toHaveLength(f.stock.reduce((sum,[,left])=>sum+left,0));
    }
  });
  it('mode tebak tidak membocorkan hasil',()=>{
    for(const f of [...bruteFrames(),...countFrames()].filter(f=>f.check)){
      const s=anagramScene(f,true);
      // Yang sudah dicoret sebelumnya memang harus kelihatan, supaya tebakannya adil.
      const crossed=!f.check!.answer&&f.used!.includes(f.t!), letter=s.it.find(i=>i.id==='t'+f.t)!;
      expect([letter.c,letter.o]).toEqual(crossed?[colors.green,.5]:[colors.yellow,undefined]);
      expect(s.lb.some(l=>l.t==='true'||l.t==='false')).toBe(false);
    }
  });
  it('input peserta dibatasi',()=>{
    expect(readWords(' Alam ','LAMA')).toEqual(['alam','lama']);
    for(const [s,t] of [['','a'],['a',''],['a b','ab'],['a1','1a'],['abcdefgh','a']])expect(()=>readWords(s,t)).toThrow();
  });
});
