// Logika murni untuk eksperimen di pelajaran, dipisah dari tampilan supaya bisa dites.
import {parseInput,trace} from './trace';

export type HashRule='mod'|'div5'|'zero';
export const hashRules:Record<HashRule,string>={mod:'harga mod laci',div5:'(harga ÷ 5) mod laci',zero:'semua ke laci 0'};
export function bucketOf(rule:HashRule,key:number,capacity:number){
  const h=rule==='zero'?0:rule==='div5'?Math.floor(key/5):key;
  return ((h%capacity)+capacity)%capacity;
}
export type Table={keys:number[]; capacity:number; moves:number};
export const chain=(t:Table,rule:HashRule,bucket:number)=>t.keys.filter(k=>bucketOf(rule,k,t.capacity)===bucket);
export function lookup(t:Table,rule:HashRule,key:number){
  const bucket=bucketOf(rule,key,t.capacity), keys=chain(t,rule,bucket), at=keys.indexOf(key);
  return {bucket,found:at>=0,compared:at>=0?at+1:keys.length};
}
// Aturan simulasi: gandakan laci sebelum isi melebihi jumlah laci. Bukan aturan runtime Go.
export function insert(t:Table,rule:HashRule,key:number):Table{
  if(lookup(t,rule,key).found)return t;
  const grow=t.keys.length+1>t.capacity;
  return {keys:[...t.keys,key],capacity:grow?t.capacity*2:t.capacity,moves:grow?t.moves+t.keys.length:t.moves};
}

export function validPairs(numbers:number[],target:number){
  const pairs:[number,number][]=[];
  numbers.forEach((a,i)=>numbers.forEach((b,j)=>{if(i<j&&a+b===target)pairs.push([i,j])}));
  return pairs;
}
export function judge(numbers:number[],target:number,order:'check-first'|'insert-first'){
  const result=trace(numbers,target,'map',order==='check-first'?'correct':'insert-first').at(-1)!.result;
  const pairs=validPairs(numbers,target);
  return {result,correct:result?pairs.some(p=>p[0]===result[0]&&p[1]===result[1]):pairs.length===0};
}

// Batas kecil supaya trace masih bisa diikuti dengan mata.
export function readInput(raw:string,target:string){
  const input=parseInput(raw,target);
  if(input.numbers.length<2||input.numbers.length>12)throw new Error('Isi 2 sampai 12 angka.');
  if([...input.numbers,input.target].some(n=>Math.abs(n)>999))throw new Error('Pakai angka antara −999 dan 999.');
  return input;
}

export const sameAnswer=(typed:string,answers:string[])=>{
  const clean=(s:string)=>s.replace(/[\s[\].]/g,'').toLowerCase();
  return answers.some(a=>clean(a)===clean(typed));
};
