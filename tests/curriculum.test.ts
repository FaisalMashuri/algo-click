import {readFileSync} from 'node:fs';
import {describe,expect,it} from 'vitest';
import {parseCurriculum,parseMaterials} from '../engine/curriculum';
import {lessonLinks,loadRoadmap,problemModules} from '../content/curriculum';

const read=(name:string)=>readFileSync('docs/draft-materi/'+name,'utf8');
const soal=parseCurriculum(read('Kurikulum-soal.md')), materi=parseMaterials(read('Kurikulum-materi.md'));

describe('roadmap dari dua file kurikulum',()=>{
  it('4 phase, module 00–13 dengan materi, dan module lanjutan 14–23',()=>{
    expect(materi.phases.map(p=>p.number)).toEqual([1,2,3,4]);
    expect(materi.modules.map(m=>m.number)).toEqual(Array.from({length:14},(_,i)=>String(i).padStart(2,'0')));
    expect(materi.later.map(l=>l.number)).toEqual(Array.from({length:10},(_,i)=>String(i+14)));
    for(const m of materi.modules)expect(m.materials.length,m.title).toBeGreaterThan(0);
  });
  it('setiap baris materi dan soal di file ikut terbaca',()=>{
    const count=(text:string,pattern:RegExp)=>text.split('\n').filter(l=>pattern.test(l.trim())).length;
    expect(materi.modules.flatMap(m=>m.materials)).toHaveLength(count(read('Kurikulum-materi.md'),/^\d{2}\.\d{2}\t/));
    expect(soal.modules.flatMap(m=>m.problems)).toHaveLength(count(read('Kurikulum-soal.md'),/^(NV-\d{4}\t|\d+\t#\d+ )/));
  });
  it('setiap kelompok soal masuk tepat satu module materi',()=>{
    expect(Object.values(problemModules).flat().sort()).toEqual(soal.modules.map(m=>m.number).sort());
    expect(Object.keys(problemModules).sort()).toEqual(materi.modules.map(m=>m.number));
  });
  it('pelajaran yang tersedia menunjuk ke kode yang memang ada',()=>{
    const codes=new Set([...materi.modules.flatMap(m=>m.materials),...soal.modules.flatMap(m=>m.problems)].map(x=>x.code));
    for(const code of Object.keys(lessonLinks))expect(codes,code).toContain(code);
    const {modules}=loadRoadmap();
    expect(modules[0].ready).toBe(1);
    expect(modules[3].ready).toBe(5);
    expect(modules[3].problems.map(p=>p.code)).toContain('#1');
  });
});
