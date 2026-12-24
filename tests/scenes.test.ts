import {describe,expect,it} from 'vitest';
import {bruteFrames,frames,mapFrames} from '../engine/story';
import {colors,sceneFor} from '../engine/scenes';

describe('adegan 3D',()=>{
  it('setiap langkah punya isi, dengan id unik dan posisi yang berupa angka',()=>{
    for(const f of frames){
      const s=sceneFor(f);
      expect(s.it.length,f.title).toBeGreaterThan(0);
      expect(new Set(s.it.map(i=>i.id)).size,f.title).toBe(s.it.length);
      for(const i of s.it)expect([...i.p,...i.s].every(Number.isFinite)).toBe(true);
    }
  });
  it('yang menyala kuning atau hijau adalah barang yang sedang dipegang',()=>{
    for(const f of frames.filter(f=>f.held&&f.view==='shelf')){
      const lit=sceneFor(f).it.filter(i=>/^a\d/.test(i.id)&&(i.c===colors.yellow||i.c===colors.green)).map(i=>Number(i.id.slice(1)));
      expect(lit.sort()).toEqual([...f.held!].sort());
    }
  });
  it('mode tebak tidak membocorkan jumlah maupun warna hasil',()=>{
    for(const f of bruteFrames([3,2,4],6).filter(f=>f.check)){
      const s=sceneFor(f,{numbers:[3,2,4],target:6,hidden:true});
      expect(s.lb.some(l=>l.t.endsWith('= ?'))).toBe(true);
      expect(s.it.some(i=>i.c===colors.green)).toBe(false);
    }
  });
  it('angka sendiri: hasil, tanpa pasangan, dan tidak memakai satu barang dua kali',()=>{
    expect(bruteFrames([50,50],100).at(-1)!.held).toEqual([0,1]);
    expect(mapFrames([50,50],100).at(-1)!.held).toEqual([0,1]);
    expect(bruteFrames([50,20,90],100).at(-1)!.title).toBe('Tidak ada pasangan');
    expect(mapFrames([50,20,90],100).at(-1)!.title).toBe('Tidak ada pasangan');
  });
});
