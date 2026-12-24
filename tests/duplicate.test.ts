import {readFileSync} from 'node:fs';
import {describe,expect,it} from 'vitest';
import {codes,readNumbers,traceDuplicate} from '../engine/duplicate';
import {bruteChecks,bruteFrames,distinct,frames,parts,queue,setFrames,setLookups} from '../engine/duplicate-story';
import {duplicateScene} from '../engine/duplicate-scene';
import {colors} from '../engine/scenes';

const inputs=[queue,distinct,[7],[7,7],[-5,5,0],[0,0],[1,2,3,1],[3,1,1,3]];

describe('Contains Duplicate',()=>{
  it('kedua cara menjawab sama dengan definisi soal',()=>{
    for(const numbers of inputs)for(const method of ['brute','set'] as const){
      const end=traceDuplicate(numbers,method).at(-1)!;
      expect(end.kind==='return'&&end.answer,`${method} ${numbers}`).toBe(new Set(numbers).size<numbers.length);
    }
  });
  it('angka yang dikutip sama dengan jalannya kode',()=>{
    expect([bruteChecks,setLookups]).toEqual([7,5]);
    expect(traceDuplicate(distinct,'brute').at(-1)!.checks).toBe(10);
    expect(new Set(distinct).size).toBe(distinct.length);
    expect([41%7,27%7]).toEqual([6,6]);
  });
  it('kode di layar sama dengan Go referensi',()=>{
    const go=readFileSync('algorithms/contains-duplicate/solution.go','utf8').replace(/\r/g,'').replace(/\t/g,'    ');
    for(const code of Object.values(codes))expect(go).toContain(code.slice(1).join('\n'));
  });
  it('bagian urut dan lengkap, baris yang disorot ada',()=>{
    const order=frames.map(f=>f.part);
    expect(order).toEqual([...order].sort((a,b)=>a-b));
    expect(new Set(order).size).toBe(parts.length);
    for(const f of frames)if(f.code)expect(codes[f.code.of][f.code.line-1]).toBeTruthy();
  });
  it('tiap adegan punya id unik dan posisi berupa angka',()=>{
    const runs=inputs.flatMap(numbers=>[...bruteFrames(numbers),...setFrames(numbers)].map(f=>({f,numbers})));
    for(const {f,numbers} of [...frames.map(f=>({f,numbers:queue})),...runs]){
      const s=duplicateScene(f,{numbers});
      expect(s.it.length,f.title).toBeGreaterThan(0);
      expect(new Set(s.it.map(i=>i.id)).size,f.title).toBe(s.it.length);
      for(const i of s.it)expect([...i.p,...i.s].every(Number.isFinite),f.title).toBe(true);
    }
  });
  it('mode tebak tidak membocorkan hasil',()=>{
    for(const f of [...bruteFrames(),...setFrames()].filter(f=>f.check)){
      const s=duplicateScene(f,{hidden:true});
      expect(s.it.some(i=>i.c===colors.green)).toBe(false);
      expect(s.lb.some(l=>/^(sama!|beda|true|false)$/.test(l.t))).toBe(false);
    }
  });
  it('label catatan mengikuti langkahnya: bertanya saat cek, mencatat saat belum ada',()=>{
    const labels=setFrames([5,5]).map(f=>duplicateScene(f,{numbers:[5,5]}).lb.map(l=>l.t));
    expect(labels[0]).toContain('5 pernah lewat?');
    expect(labels[1]).toContain('catat 5');
    expect(labels[2]).toContain('5 pernah lewat?');
    expect(labels[3]).toContain('true');
  });
  it('input peserta dibatasi',()=>{
    expect(readNumbers(' 7 ')).toEqual([7]);
    for(const bad of ['','a','1,,2','1,2,3,4,5,6,7,8,9','1000'])expect(()=>readNumbers(bad)).toThrow();
  });
});
