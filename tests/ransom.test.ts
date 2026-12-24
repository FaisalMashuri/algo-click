import {readFileSync} from 'node:fs';
import {describe,expect,it} from 'vitest';
import {codes,traceRansom,type Pair} from '../engine/ransom';
import {ransomScene} from '../engine/ransom-scene';
import {bruteFrames,bruteWork,countFrames,countWork,frames,looks,pair,parts} from '../engine/ransom-story';
import {colors} from '../engine/scenes';

const pairs:Pair[]=[pair,['aku','kuaci'],['aa','ab'],['aa','aab'],['kuku','kakatua'],['alam','ala'],['a','b'],['a','a'],['aaaaaaa','aaaaaaa']];
const count=(word:string,letter:string)=>word.split(letter).length-1;

describe('Ransom Note',()=>{
  it('kedua cara sepakat dengan definisi: kebutuhan tiap huruf tidak melebihi persediaan',()=>{
    for(const [note,magazine] of pairs)for(const method of ['brute','count'] as const){
      const end=traceRansom([note,magazine],method).at(-1)!;
      expect(end.kind==='return'&&end.answer,`${method} ${note}/${magazine}`).toBe([...note].every(l=>count(note,l)<=count(magazine,l)));
    }
  });
  it('angka yang dikutip sama dengan jalannya kode',()=>{
    expect([bruteWork,countWork,looks]).toEqual([12,11,[1,2,3,6]]);
    expect(countFrames().at(-1)!.text).toContain('a×2, t×1');
  });
  it('kode di layar sama dengan Go referensi',()=>{
    const go=readFileSync('algorithms/ransom-note/solution.go','utf8').replace(/\r/g,'').replace(/\t/g,'    ');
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
      const s=ransomScene(f);
      expect(new Set(s.it.map(i=>i.id)).size,f.title).toBe(s.it.length);
      expect(s.it.length>0&&s.it.every(i=>[...i.p,...i.s].every(Number.isFinite)),f.title).toBe(true);
      if(f.stock)expect(s.it.filter(i=>/^c._/.test(i.id))).toHaveLength(f.stock.reduce((sum,[,left])=>sum+left,0));
    }
  });
  it('mode tebak tidak membocorkan hasil',()=>{
    for(const f of [...bruteFrames(),...countFrames()].filter(f=>f.check)){
      const s=ransomScene(f,true), find=(id:string)=>s.it.find(i=>i.id===id)!;
      expect(find('n'+f.i).c).toBe(colors.yellow);
      if(f.j===undefined)continue;
      const cut=!f.check!.answer&&f.used!.includes(f.j);
      expect(find('m'+f.j).c).toBe(cut?colors.green:colors.yellow);
    }
  });
});
