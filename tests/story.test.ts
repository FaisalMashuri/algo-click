import {describe,expect,it} from 'vitest';
import {bruteChecks,frames,goal,mapInserts,mapLookups,parts,shelf} from '../engine/story';
import {validPairs} from '../engine/experiments';
import {mapCode,bruteCode} from '../engine/trace';

describe('alur bergambar',()=>{
  it('urut: bedah soal dulu, analogi sesudahnya, tanpa bagian yang kosong',()=>{
    expect(frames.map(f=>f.part)).toEqual([...frames.map(f=>f.part)].sort((a,b)=>a-b));
    expect(new Set(frames.map(f=>f.part)).size).toBe(parts.length);
    expect(frames[0].view).toBe('statement');
    expect(frames.findIndex(f=>f.view==='shelf')).toBeGreaterThan(frames.findIndex(f=>f.mark==='asked'));
  });
  it('angka di gambar sama dengan jalannya kode',()=>{
    expect(validPairs(shelf,goal)).toEqual([[2,4]]);
    expect([bruteChecks,mapLookups,mapInserts]).toEqual([9,5,4]);
    const brute=frames.filter(f=>f.part===1&&f.result);
    expect(brute).toHaveLength(1);
    expect(brute[0].held).toEqual([2,4]);
    const solved=frames.filter(f=>f.part===5).at(-1)!;
    expect(solved.held).toEqual([2,4]);
    expect(solved.notes).toEqual([[90,0],[20,1],[35,2],[50,3]]);
  });
  it('catatan hanya berisi rak yang sudah dilewati',()=>{
    for(const f of frames.filter(f=>f.part===5&&!f.result))for(const [,at] of f.notes!)expect(at).toBeLessThanOrEqual(f.held![0]);
  });
  it('baris kode yang disorot selalu ada',()=>{
    for(const f of frames)if(f.code)expect((f.code.of==='map'?mapCode:bruteCode)[f.code.line-1]).toBeTruthy();
  });
});
