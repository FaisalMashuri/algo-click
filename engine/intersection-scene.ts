// Menerjemahkan bingkai Intersection of Two Arrays menjadi benda di panggung 3D.
// Dari belakang ke depan: catatan seen, daftar Sabtu, daftar Minggu, hasil.
import {box,colors,growth,versus,X,type Item,type Label,type Scene,type Vec} from './scenes';
import {cubeSize,front,row} from './anagram-scene';
import type {Lists} from './intersection';
import {apart,bruteWork,fastWork,lists,mapWork,slowWork,type IntersectionFrame} from './intersection-story';

const {white,red,pale,yellow,green}=colors;
const back=-4.6, tray=5.4;
const names=([a,b]:Lists,titles=['Sabtu','Minggu']):Label[]=>titles.map((t,r)=>({t,p:[X(0,Math.max(a.length,b.length))-2,.5,r*front],plain:true}));

function statement(mark:IntersectionFrame['mark']):Scene{
  const pair:Lists=[[1,2,2,1],[2,2]], [a,b]=pair, lit=mark==='yes'||mark==='rules'||mark==='example';
  const paint=(values:number[])=>(i:number)=>({c:mark==='given'?yellow:lit&&values[i]===2?green:white});
  const lb=names(pair,['nums1','nums2']);
  if(lit)lb.push({t:mark==='yes'?'2 ada di keduanya':mark==='rules'?'cukup ditulis sekali':'hasilnya [2]',p:[0,2.4,0]});
  return {it:[...row('a',a,0,paint(a)),...row('b',b,front,paint(b))],lb};
}

function party(frame:IntersectionFrame,hidden:boolean):Scene{
  const pair=frame.lists??lists, [a,b]=pair, {i,j,seen,result}=frame;
  const holding={c:frame.matched&&!hidden?green:yellow,hop:true};
  const it:Item[]=[...row('a',a,0,k=>k===i?holding:{c:white}),...row('b',b,front,k=>k===j?holding:{c:white})];
  const lb=names(pair);
  if(seen){
    const values=[...new Set(a)], n=values.length;
    values.forEach((v,k)=>{
      const x=X(k,n), entry=seen.find(([value])=>value===v);
      it.push(box('p'+v,[x,0,back],[1.4,.14,1.3],pale));
      if(entry)it.push(box('k'+v,[x,.14,back],[1,1,1],entry[1]?yellow:pale,{v,o:entry[1]?1:.5,from:[X(i??a.indexOf(v),a.length),2,0]}));
      lb.push({t:entry?String(entry[1]):'–',p:[x,0,back+1.15],plain:true});
    });
    lb.push({t:'seen',p:[X(0,n)-1.6,.3,back],plain:true});
  }
  // Isi hasil yang baru ditentukan langkah ini tidak pernah muncul di langkah tebakan.
  if(result){
    const slots=Math.max(2,result.length);
    it.push(box('tray',[0,0,tray],[slots*1.5,.14,1.4],pale));
    result.forEach((v,k)=>it.push(box('r'+v,[X(k,slots,1.45),.14,tray],[1,1,1],green,{v,from:[X(j??0,b.length),2,front]})));
    lb.push({t:'hasil',p:[-slots*.75-1,.3,tray],plain:true});
  }
  const top=(k:number,of:number[],z:number):Vec=>[X(k,of.length),1.55,z];
  const p=i!==undefined?top(i,a,0):undefined, q=j!==undefined?top(j,b,front):undefined, at=q??p;
  if(frame.note&&at)lb.push({t:frame.note,p:[at[0],2.7,at[2]]});
  const bl=p&&q?{path:[p,q],hop:1}:at?{path:[at,at],hop:.8}:undefined;
  return {it,lb,bl};
}

function grid(rows:number):Scene{
  const [a,b]=apart, gx=1.55, gz=1.25, z=(r:number)=>(r-(a.length-1)/2)*gz, it:Item[]=[];
  a.forEach((v,r)=>b.forEach((w,c)=>it.push(box(`g${r}_${c}`,[X(c,b.length,gx),0,z(r)],[gx*.86,.4,gz*.86],r<rows?red:pale,{v:r<rows?`${v}\n${w}`:undefined,o:r<rows?1:.55,d:(r*b.length+c)*.04}))));
  return {it,lb:a.map((v,r)=>({t:`${v}: ${b.length} cek`,p:[X(0,b.length,gx)-2.1,.2,z(r)],plain:true}))};
}

function sorted():Scene{
  const it=lists.flatMap((list,r)=>{
    const z=r*front, order=list.map((v,i)=>({v,i})).sort((x,y)=>x.v-y.v||x.i-y.i);
    return order.map(({v,i},slot)=>box('ab'[r]+i,[X(slot,list.length),0,z],cubeSize,lists[1-r].includes(v)?green:white,{v,from:[X(i,list.length),2.6,z],d:slot*.12}));
  });
  return {it,lb:[...names(lists),{t:'kecil → besar',p:[0,2.4,0]}]};
}

export function intersectionScene(frame:IntersectionFrame,hidden=false):Scene{
  if(frame.view==='statement')return statement(frame.mark);
  if(frame.view==='grid')return grid(frame.rows??0);
  if(frame.view==='growth')return growth(!!frame.both,'peserta',{slow:slowWork,fast:fastWork,fastLabel:'langkah'});
  if(frame.view==='versus')return versus(bruteWork,mapWork,'langkah',['bandingkan semua','pakai catatan']);
  if(frame.view==='sorted')return sorted();
  return party(frame,hidden);
}
