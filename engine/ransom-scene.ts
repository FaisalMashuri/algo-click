// Menerjemahkan bingkai Ransom Note menjadi benda di panggung 3D. Majalah di belakang, surat di depan.
import {box,colors,growth,versus,X,type Item,type Label,type Scene,type Vec} from './scenes';
import {cubeSize,front,row,stockPiles} from './anagram-scene';
import {fastWork,slowWork} from './anagram-story';
import type {Pair} from './ransom';
import {bruteWork,countWork,looks,pair,type RansomFrame} from './ransom-story';

const {white,red,pale,yellow,green}=colors;
const names=([note,magazine]:Pair):Label[]=>{const x=X(0,Math.max(note.length,magazine.length))-2;return [{t:'majalah',p:[x,.5,0],plain:true},{t:'surat',p:[x,.5,front],plain:true}]};

function statement(mark:RansomFrame['mark']):Scene{
  const words:Pair=mark==='rules'?['aa','ab']:['aa','aab'], [note,magazine]=words, fits=mark==='example';
  const lb=names(words);
  if(fits)lb.push({t:'a cukup, b sisa → true',p:[0,2.4,0]});
  if(mark==='rules')lb.push({t:'a cuma satu → false',p:[0,2.4,0]});
  if(mark==='yes')lb.push({t:'majalah menyediakan, surat memakai',p:[0,2.4,0]});
  return {lb,it:[
    ...row('m',magazine,0,i=>({c:mark==='given'?yellow:magazine[i]==='a'&&(fits||mark==='rules')?green:white})),
    ...row('n',note,front,i=>({c:mark==='given'?yellow:fits||mark==='rules'&&i===0?green:mark==='rules'?red:white}))]};
}

function desk(frame:RansomFrame,hidden:boolean):Scene{
  const words=frame.pair??pair, [note,magazine]=words, {i:held,j,stock}=frame;
  const used=frame.used??[], placed=frame.placed??0, cut=frame.cut??0;
  const holding={c:frame.answer===false?red:yellow,hop:true};
  // Huruf yang sudah digunting sebelumnya tetap pudar; yang baru cocok belum boleh hijau saat menebak.
  const before=(k:number)=>used.includes(k)&&!(k===j&&frame.check?.answer!==false);
  const it:Item[]=[
    ...row('m',magazine,0,k=>before(k)?{c:green,o:.5}:k===j&&(hidden||!used.includes(k))?holding:used.includes(k)?{c:green}:k<cut?{c:pale,o:.5}:{c:white}),
    ...row('n',note,front,k=>k<placed?{c:green}:k===held?holding:{c:white}),
  ];
  const lb=names(words);
  if(stock){const piles=stockPiles(magazine,stock,j);it.push(...piles.it);lb.push(...piles.lb)}
  const top=(k:number,word:string,z:number):Vec=>[X(k,word.length),1.55,z];
  const a=held!==undefined?top(held,note,front):undefined, b=j!==undefined?top(j,magazine,0):undefined, at=a??b;
  if(frame.note&&at)lb.push({t:frame.note,p:[at[0],2.7,at[2]]});
  if(frame.answer!==undefined)lb.push({t:String(frame.answer),p:at?[at[0],2.7,at[2]]:[0,0,front+1.5]});
  const bl=a&&b?{path:[a,b],hop:1}:at?{path:[at,at],hop:.8}:undefined;
  return {it,lb,bl};
}

function lookScene():Scene{
  const n=looks.length, it:Item[]=[], lb:Label[]=[];
  looks.forEach((count,i)=>{
    const x=X(i,n);
    it.push(box('n'+i,[x,0,2],cubeSize,yellow,{v:pair[0][i]}));
    for(let k=0;k<count;k++)it.push(box(`l${i}_${k}`,[x,k*.5,0],[1.15,.44,1.15],red,{d:k*.12+i*.05}));
    lb.push({t:`${count}×`,p:[x,count*.5+.5,0]});
  });
  return {it,lb};
}

export function ransomScene(frame:RansomFrame,hidden=false):Scene{
  if(frame.view==='statement')return statement(frame.mark);
  if(frame.view==='looks')return lookScene();
  if(frame.view==='growth')return growth(!!frame.both,'huruf',{slow:slowWork,fast:fastWork,fastLabel:'langkah'});
  if(frame.view==='versus')return versus(bruteWork,countWork,'langkah stok',['cari satu-satu','hitung stok']);
  return desk(frame,hidden);
}
