import { describe, expect, it } from 'vitest';
import { parseInput, trace } from '../engine/trace';
describe('Two Sum traces', () => {
 for (const method of ['brute','map'] as const) {
  it.each([[[2,7,11,15],9,[0,1]],[[3,3],6,[0,1]],[[-3,4,0],-3,[0,2]],[[3,2,4],6,[1,2]],[[1,2],8,null]] as const)('%s', (nums,target,result) => {
   const steps=trace([...nums],target,method); expect(steps.at(-1)?.result).toEqual(result);
  });
 }
 it('reproduces self-match when insertion comes first',()=>expect(trace([3,2,4],6,'map','insert-first').at(-1)?.result).toEqual([0,0]));
 it('retains immutable snapshots',()=>{const steps=trace([2,7],9,'map');expect(steps[0].entries).toEqual([]);expect(steps.at(-1)?.entries).toEqual([[2,0]])});
 it('rejects malformed and excessive inputs',()=>{expect(()=>parseInput('1,,2','3')).toThrow();expect(()=>parseInput(Array(31).fill('1').join(','),'2')).toThrow()});
});
