import {describe,expect,it} from 'vitest';
import {lesson} from '../content/lesson';
import {bucketOf,insert,judge,lookup,readInput,sameAnswer,validPairs,type Table} from '../engine/experiments';
import {aliases,itinerary,pillars,resolveLink} from '../engine/learning';
import {restore} from '../engine/progress';
import {trace} from '../engine/trace';

const rack=[35,20,90,65,50];
const chapters=lesson.stages.flatMap(s=>s.chapters);
const at=(chapter:string)=>itinerary(lesson).find(s=>s.chapter.id===chapter)!;

describe('susunan pelajaran',()=>{
  it('punya enam tahap, 18 bab, dan setiap tautan bisa dibuka',()=>{
    expect(lesson.stages.map(s=>s.pillar)).toEqual(Object.keys(pillars));
    expect(lesson.stages.map(s=>s.chapters.length)).toEqual([3,3,2,3,3,4]);
    expect(new Set(chapters.map(c=>c.id)).size).toBe(18);
    const steps=itinerary(lesson);
    expect(new Set(steps.map(s=>s.key)).size).toBe(steps.length);
    steps.forEach((s,i)=>expect(resolveLink(lesson,s.key)).toBe(i));
  });
  it('menjelaskan soalnya sebelum cerita voucher',()=>{
    const first=itinerary(lesson)[0].scene;
    expect(first.method).toBe('read');
    expect(JSON.stringify(first.intro)).toMatch(/Two Sum.*posisi.*voucher/);
  });
  it('menutup setiap bab dengan bukti paham yang bisa diselesaikan',()=>{
    for(const c of chapters){
      expect(c.scenes.at(-1)!.method,c.id).toBe('ask');
      for(const s of c.scenes)if(s.method==='ask'){
        expect(s.steps.length,c.id).toBeGreaterThan(0);
        for(const step of s.steps){
          if(step.kind==='choice'){
            expect(step.options.filter(o=>o.correct),step.prompt).toHaveLength(1);
            step.options.forEach(o=>expect(o.feedback).toBeTruthy());
          }
          if(step.kind==='order')expect(new Set(step.cards).size).toBe(step.cards.length);
        }
      }
    }
  });
  it('tidak membocorkan nama pola di judul, tujuan, dan narasi tahap 6',()=>{
    const visible=lesson.stages[5].chapters.flatMap(c=>[c.title,c.objective,...c.scenes.flatMap(s=>[s.title,s.say,...(s.intro??[])])]).join(' ');
    expect(visible).not.toMatch(/hash|map|prefix|complement|two pointer|brute/i);
  });
});

describe('angka yang dipakai di materi',()=>{
  it('rak utama punya tepat satu pasangan, ketemu di pemeriksaan ketiga',()=>{
    expect(validPairs(rack,100)).toEqual([[0,3]]);
    expect(trace(rack,100,'brute').at(-1)!.checks).toBe(3);
  });
  it('kasus terburuk mengikuti n(n-1)/2',()=>{
    for(const n of [5,6,7,20])expect(trace(Array.from({length:n},(_,i)=>i),-1,'brute').at(-1)!.checks).toBe(n*(n-1)/2);
  });
  it('urutan operasi: catat dulu gagal pada contoh penyangkal, cek dulu tidak',()=>{
    expect(judge(rack,100,'insert-first')).toEqual({result:[0,3],correct:true});
    expect(judge([50,20,90],100,'insert-first')).toEqual({result:[0,0],correct:false});
    expect(judge([50,20,90],100,'check-first')).toEqual({result:null,correct:true});
  });
  it('harga kembar',()=>{
    expect(judge([3,3],6,'check-first').result).toEqual([0,1]);
    expect(judge([20,20,80],100,'check-first').result).toEqual([1,2]);
    expect(judge([50,10,50],100,'check-first').result).toEqual([0,2]);
  });
  it('pasangan jawaban di tahap 6',()=>{
    expect(validPairs([20,35,50,65,90],100)).toEqual([[1,3]]);
    expect(validPairs([5,10,25,40],35)).toEqual([[1,2]]);
    const triples=rack.flatMap((a,i)=>rack.flatMap((b,j)=>rack.flatMap((c,k)=>i<j&&j<k&&a+b+c===150?[[i,j,k]]:[])));
    expect(triples).toEqual([[0,3,4]]);
  });
});

describe('simulasi laci',()=>{
  const fill=(rule:'mod'|'div5'|'zero',keys:number[],capacity:number)=>keys.reduce<Table>((t,k)=>insert(t,rule,k),{keys:[],capacity,moves:0});
  it('menghitung perbandingan seperti di materi',()=>{
    expect(lookup(fill('mod',rack,10),'mod',65).compared).toBe(2);
    expect(lookup(fill('mod',rack,10),'mod',80).compared).toBe(3);
    expect(lookup(fill('div5',rack,10),'div5',65).compared).toBe(1);
    expect(lookup(fill('div5',rack,10),'div5',80).compared).toBe(0);
    expect(lookup(fill('zero',rack,10),'zero',80).compared).toBe(5);
  });
  it('resize menggandakan laci dan menghitung pemindahan',()=>{
    const t=fill('mod',Array.from({length:17},(_,i)=>i),4);
    expect([t.capacity,t.moves,t.keys.length]).toEqual([32,28,17]);
    expect(insert(t,'mod',3)).toBe(t);
  });
  it('kunci negatif tetap masuk laci yang sah',()=>{
    expect(bucketOf('mod',-7,4)).toBe(1);
    expect(bucketOf('div5',-7,4)).toBe(2);
  });
});

describe('input dan jawaban',()=>{
  it('menolak input di luar batas',()=>{
    expect(()=>readInput('1','2')).toThrow();
    expect(()=>readInput('1,1000','2')).toThrow();
    expect(()=>readInput('1,x','2')).toThrow();
    expect(readInput('-999, 999','0').numbers).toEqual([-999,999]);
  });
  it('menerima penulisan jawaban yang wajar',()=>{
    expect(sameAnswer('[0, 3]',['0,3'])).toBe(true);
    expect(sameAnswer('500.000',['500000'])).toBe(true);
    expect(sameAnswer('30',['0,3'])).toBe(false);
  });
});

describe('progres lama',()=>{
  it('mengarahkan setiap bab susunan lama ke bab yang ada, tanpa memberi status selesai',()=>{
    for(const [old,next] of Object.entries(aliases)){
      expect(chapters.map(c=>c.id),old).toContain(next);
      expect(itinerary(lesson)[resolveLink(lesson,'data/'+old+'/check')].chapter.id).toBe(next);
    }
    const p=restore(lesson,null,JSON.stringify({cursor:'choose/map/check',completed:['observe'],notes:{transfer:'x'}}),null);
    expect(p).toEqual({cursor:at('laci').key,completed:[],notes:{}});
  });
  it('membawa indeks versi paling awal ke bab yang sepadan',()=>{
    const p=restore(lesson,null,null,'5');
    expect(p.cursor).toBe(at('pilih-wadah').key);
    expect(p.completed).toEqual([]);
  });
  it('memulihkan progres sekarang dan membuang entri yang tidak dikenal',()=>{
    const p=restore(lesson,JSON.stringify({cursor:at('laci').key,completed:['minta','hilang','minta'],notes:{login:'catatan',lain:5}}),null,'0');
    expect(p).toEqual({cursor:at('laci').key,completed:['minta'],notes:{login:'catatan'}});
    expect(restore(lesson,'{rusak',null,null).cursor).toBe(at('minta').key);
  });
});
