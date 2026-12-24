import {describe,expect,it} from 'vitest';
import {apply,levels,mainLevel,run,shortest,startState,type Command} from '../engine/robot';
import {bestProgram,frames,walkProgram} from '../engine/robot-story';
import {robotScene} from '../engine/robot-scene';

const M:Command='MOVE',L:Command='TURN_LEFT',R:Command='TURN_RIGHT';

describe('robot di papan',()=>{
  it('belok memutar tanpa pindah, maju pindah satu petak',()=>{
    const s=startState(mainLevel);
    expect(apply(mainLevel,s,L).state).toEqual({x:0,y:0,dir:0});
    expect(apply(mainLevel,s,R).state).toEqual({x:0,y:0,dir:2});
    expect(apply(mainLevel,s,M).state).toEqual({x:1,y:0,dir:1});
  });
  it('gagal: dinding, keluar papan, dan instruksi habis',()=>{
    expect(run(mainLevel,[M,M,L])).toMatchObject({outcome:'wall',trace:{length:3}});
    expect(run(mainLevel,[R,M]).outcome).toBe('edge');
    expect(run(mainLevel,[M]).outcome).toBe('short');
    expect(run(mainLevel,[]).outcome).toBe('short');
  });
  it('program di cerita sampai; yang terpendek 11',()=>{
    expect(run(mainLevel,walkProgram)).toMatchObject({outcome:'goal',trace:{length:13}});
    expect(bestProgram).toHaveLength(11);
    for(const level of levels)expect(run(level,shortest(level)!).outcome).toBe('goal');
    expect(levels.map(l=>shortest(l)!.length)).toEqual([3,5,11]);
  });
  it('setiap bingkai punya adegan dengan id unik, urut per bagian',()=>{
    expect(frames.map(f=>f.part)).toEqual(frames.map(f=>f.part).sort((a,b)=>a-b));
    for(const f of frames){
      const scene=robotScene(f.level,f.state);
      expect(new Set(scene.it.map(i=>i.id)).size).toBe(scene.it.length);
    }
  });
});
