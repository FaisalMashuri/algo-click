// Memeriksa implementasi dan contoh pada input kecil; bukan bukti kompleksitas program sembarang.
import {describe,expect,it} from 'vitest';
import {labs,misconceptions,twoSumCases,bruteTwoSum,hashTwoSum} from '../content/labs';
import {parse,parseExpr} from '../engine/complexity/lang';
import {run,count} from '../engine/complexity/run';
import {analyze} from '../engine/complexity/analyze';

const formula=(source:string,n:number)=>run(parse('r = '+source+'\nif r == 0\n  work()'),{n}).steps[0].vars.r;
const measured=(code:string,inputs:Parameters<typeof run>[1],category:Parameters<typeof count>[1][number])=>count(run(parse(code),inputs),[category]).total;

describe('complexity labs',()=>{
  it('covers the 22 required patterns with unique ids',()=>{
    expect(new Set(labs.map(l=>l.id)).size).toBe(labs.length);
    expect(labs.length).toBe(22);
    expect(misconceptions.length).toBe(10);
  });
  for(const lab of labs)it(`${lab.id}: exact formula matches executed counts`,()=>{
    for(const scenario of lab.scenarios)for(const n of lab.sizes){
      const inputs=scenario.setup?.(n)??{n};
      expect(measured(lab.code,inputs,lab.measure),`${scenario.id} n=${n}`).toBe(formula(scenario.exact,n));
    }
    expect(()=>run(parse(lab.practice.code),{n:lab.practice.n,m:5})).not.toThrow();
  });
  it('runs every misconception program',()=>{
    for(const m of misconceptions)for(const p of m.programs)for(const n of m.sizes??[4,8,16])
      expect(()=>run(parse(p.code),p.inputs?.(n)??{n})).not.toThrow();
  });
});

describe('interpreter',()=>{
  it('stops early and tracks two sum memory',()=>{
    const inputs=twoSumCases.worst.setup(8);
    expect(measured(bruteTwoSum,inputs,'compare')).toBe(28);
    const hash=run(parse(hashTwoSum),inputs);
    expect(Math.max(...hash.steps.map(s=>s.mem.entries))).toBe(7);
  });
  it('separates total calls from stack depth and releases frames',()=>{
    const trace=run(parse('func f(k)\n  work()\n  if k > 1\n    f(k-1)\n    f(k-1)\nf(n)'),{n:5});
    expect(trace.calls).toHaveLength(31);
    expect(trace.maxDepth).toBe(5);
    expect(trace.steps.at(-1)!.mem.frames).toBeLessThanOrEqual(5);
  });
  it('keeps peak constant when buffers are freed',()=>{
    const code='for i = 1 to n\n  buf = array(4)\n  free buf';
    const small=run(parse(code),{n:2}),big=run(parse(code),{n:50});
    expect(big.peak).toBe(small.peak);
    expect(big.allocated).toBe(200);
  });
  it('rejects unsupported or unsafe input',()=>{
    for(const bad of ['import os','x = constructor()','for i in range(n)\n  work()','  work()\nwork()','if n > 0','x = a.b'])
      expect(()=>run(parse(bad),{n:3}),bad).toThrow();
    expect(()=>run(parse('while 1 == 1\n  work()'),{n:1})).toThrow(/langkah/);
    expect(()=>run(parse('func f(k)\n  f(k)\nf(n)'),{n:1})).toThrow(/Rekursi/);
    expect(()=>parseExpr('1 +')).toThrow();
  });
});

describe('static analysis',()=>{
  const bound=(code:string)=>analyze(parse(code)).bound;
  it('derives upper bounds for supported patterns',()=>{
    expect(bound(bruteTwoSum)).toBe('O(n²)');
    expect(bound(hashTwoSum)).toBe('O(n)');
    expect(bound('for i = 1 to n\n  for k = 1 to 3\n    work()')).toBe('O(n)');
    expect(bound('for i = 1 to n\n  for j = 1 to m\n    work()')).toBe('O(m n)');
    expect(bound('for i = 1 to n\n  work()\nfor j = 1 to m\n  work()')).toBe('O(m + n)');
    expect(bound('x = n\nwhile x > 1\n  x = x / 2')).toBe('O(log n)');
    expect(bound('for i = 1 to n\n  x = 1\n  while x < n\n    x = x * 2')).toBe('O(log n n)');
  });
  it('refuses to guess',()=>{
    for(const code of ['j = 0\nwhile j < n\n  j = j + 1','func f(k)\n  work()\nf(n)','cap = 1\nfor i = 1 to n\n  if i > cap\n    cap = cap * 2\n    for j = 1 to cap\n      work()']){
      const result=analyze(parse(code));
      if(code.startsWith('cap'))expect(result.bound===null||result.bound==='O(n)').toBe(true);
      else expect(result.bound).toBeNull();
    }
  });
});
