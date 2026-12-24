// Menerjemahkan bingkai Contains Duplicate menjadi benda di panggung 3D.
import {box,colors,cube,drawers,growth,stairs,under,versus,X,type Item,type Label,type Scene,type Vec} from './scenes';
import {bruteChecks,distinct,queue,setLookups,type DupFrame} from './duplicate-story';

const {white,pale,yellow,green}=colors;

function statement(mark:DupFrame['mark']):Scene{
  const nums=mark==='no'?[1,2,3,4]:[1,2,3,1], n=nums.length, twin=mark==='yes'||mark==='example';
  const it=nums.map((v,i)=>cube(i,n,v,twin&&v===1?green:mark==='given'?yellow:white,{hop:twin&&v===1}));
  const lb:Label[]=nums.map((_,i)=>under(i,n,'indeks '+i));
  if(twin)lb.push({t:'1 muncul dua kali → true',p:[0,2.2,0]});
  if(mark==='no')lb.push({t:'semua berbeda → false',p:[0,2.2,0]});
  return {it,lb};
}

function line(frame:DupFrame,numbers:number[],hidden:boolean):Scene{
  const n=numbers.length, held=frame.held??[], hit=frame.answer===true;
  const it:Item[]=numbers.map((v,i)=>cube(i,n,v,held.includes(i)?(hit?green:yellow):white,{hop:held.includes(i)}));
  const lb:Label[]=numbers.map((_,i)=>under(i,n,n>6?String(i):'indeks '+i));
  const top=(i:number):Vec=>[X(i,n),1.55,0];
  if(held.length===2){
    const [a,b]=held, same=numbers[a]===numbers[b];
    lb.push({t:hidden?'kembar?':hit?'true':same?'sama!':'beda',p:[(X(a,n)+X(b,n))/2,3,0]});
  } else if(held.length===1&&frame.seen)lb.push({t:hit?'true':frame.check?`${numbers[held[0]]} pernah lewat?`:`catat ${numbers[held[0]]}`,p:[X(held[0],n),2.7,0]});
  if(frame.answer===false)lb.push({t:'false',p:[0,2.2,0]});
  if(frame.seen){
    const z=3.6;
    numbers.forEach((_,i)=>it.push(box('p'+i,[X(i,n),0,z],[1.4,.14,1.3],pale)));
    frame.seen.forEach((v,slot)=>{
      const found=hit&&numbers[held[0]]===v;
      it.push(box('n'+v,[X(slot,n),.14,z],[1,1,1],found?green:white,{v,from:[X(numbers.indexOf(v),n),2,0],hop:found}));
    });
    lb.push({t:'catatan: nomor yang sudah lewat',p:[0,0,z+1.5]});
  }
  const bl=held.length===2?{path:[top(held[0]),top(held[1])],hop:1.4}:held.length===1?{path:[top(held[0]),top(held[0])],hop:.8}:undefined;
  return {it,lb,bl};
}

// Kubus memakai id yang sama dengan antrean, jadi terlihat berpindah ke urutannya.
function sorted(numbers:number[]):Scene{
  const n=numbers.length, order=numbers.map((v,i)=>({v,i})).sort((a,b)=>a.v-b.v||a.i-b.i);
  const twin=(slot:number)=>order[slot-1]?.v===order[slot].v||order[slot+1]?.v===order[slot].v;
  const it=order.map(({v,i},slot)=>box('a'+i,[X(slot,n),0,0],[1.15,1.15,1.15],twin(slot)?green:white,{v,from:[X(i,n),2.6,0],d:slot*.12}));
  const slots=order.map((_,slot)=>slot).filter(twin);
  const lb:Label[]=slots.length?[{t:'kembar jadi bersebelahan',p:[(X(slots[0],n)+X(slots[1],n))/2,2.2,0]}]:[];
  return {it,lb:[...lb,{t:'kecil → besar',p:[0,0,1.4],plain:true}]};
}

export function duplicateScene(frame:DupFrame,{numbers=queue,hidden=false}={}):Scene{
  if(frame.view==='statement')return statement(frame.mark);
  if(frame.view==='stairs')return stairs(frame.rows??0,false,distinct,'\n');
  if(frame.view==='growth')return growth(!!frame.both,'tiket');
  if(frame.view==='drawers')return drawers([...new Set(queue)]);
  if(frame.view==='versus')return versus(bruteChecks,setLookups);
  if(frame.view==='sorted')return sorted(queue);
  return line(frame,numbers,hidden);
}
