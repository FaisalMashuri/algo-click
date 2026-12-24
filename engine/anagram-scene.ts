// Menerjemahkan bingkai Valid Anagram menjadi benda di panggung 3D.
import {box,colors,growth,versus,X,type Item,type Label,type Scene,type Vec} from './scenes';
import {bruteWork,countWork,fastWork,looks,slowWork,words,type AnagramFrame} from './anagram-story';
import type {Stock,Words} from './anagram';

const {white,red,pale,yellow,green}=colors;
export const cubeSize:Vec=[1.15,1.15,1.15], front=2.6;
const size=cubeSize, back=-4;

export const row=(id:string,word:string|number[],z:number,color:(i:number)=>Partial<Item>&{c:string}):Item[]=>
  Array.from<string|number>(word).map((v,i)=>{const {c,...extra}=color(i);return box(id+i,[X(i,word.length),0,z],size,c,{v,d:i*.06,...extra})});
// Nama baris di kiri kata yang paling panjang.
const names=([s,t]:Words):Label[]=>{const x=X(0,Math.max(s.length,t.length))-1.6;return [{t:'s',p:[x,.5,0],plain:true},{t:'t',p:[x,.5,front],plain:true}]};

// Tumpukan stok di belakang kata asalnya; held = posisi huruf yang sedang dipindahkan ke tumpukan.
export function stockPiles(source:string,stock:Stock,held?:number):{it:Item[];lb:Label[]}{
  const letters=[...new Set(source)], count=letters.length, it:Item[]=[];
  const lb:Label[]=[{t:'stok huruf',p:[X(0,count)-2,.3,back],plain:true}];
  letters.forEach((l,k)=>{
    const x=X(k,count), left=stock.find(([v])=>v===l)?.[1]??0;
    it.push(box('p'+l,[x,0,back],[1.4,.14,1.3],pale));
    const from:Vec=[X(held??source.indexOf(l),source.length),2,0];
    for(let h=0;h<left;h++)it.push(box(`c${l}_${h}`,[x,.14+h*.75,back],[1,.7,1],yellow,{v:l,from}));
    lb.push({t:`${l}: ${left}`,p:[x,0,back+1.2],plain:true});
  });
  return {it,lb};
}

function statement(mark:AnagramFrame['mark']):Scene{
  const pair:Words=mark==='no'?['rat','car']:['anagram','nagaram'], [s,t]=pair;
  const fits=mark==='yes'||mark==='example';
  const paint=(alone:string)=>(word:string)=>(i:number)=>({c:fits?green:mark==='given'?yellow:mark==='no'&&word[i]===alone?red:white});
  const lb=names(pair);
  if(fits)lb.push({t:mark==='example'?'a×3, n, g, r, m → true':'huruf sama, urutan beda',p:[0,2.4,0]});
  if(mark==='no')lb.push({t:'t dan c tidak punya pasangan → false',p:[0,2.4,0]});
  return {it:[...row('s',s,0,paint('t')(s)),...row('t',t,front,paint('c')(t))],lb};
}

function pairScene(frame:AnagramFrame,hidden:boolean):Scene{
  const pair=frame.words??words, [s,t]=pair, moved=frame.moved??0, used=frame.used??[], stock=frame.stock;
  const holding={c:frame.answer===false?red:yellow,hop:true};
  // Huruf yang sudah dicoret sebelumnya tetap pudar; yang baru dicoret belum boleh kelihatan hijau saat menebak.
  const before=(i:number)=>used.includes(i)&&!(i===frame.t&&frame.check?.answer!==false);
  const it:Item[]=[
    ...row('s',s,0,i=>i===frame.s?holding:i<moved?(frame.answer&&!stock?{c:green}:{c:pale,o:.5}):{c:white}),
    ...row('t',t,front,i=>before(i)?{c:green,o:frame.answer?1:.5}:i===frame.t&&(hidden||!used.includes(i))?holding:used.includes(i)?{c:green}:{c:white}),
  ];
  const lb=names(pair);
  if(stock){
    const piles=stockPiles(s,stock,frame.s);it.push(...piles.it);lb.push(...piles.lb);
  }
  const top=(i:number,word:string,z:number):Vec=>[X(i,word.length),1.55,z];
  const a=frame.s!==undefined?top(frame.s,s,0):undefined, b=frame.t!==undefined?top(frame.t,t,front):undefined;
  const at=b??a;
  if(frame.note&&at)lb.push({t:frame.note,p:[at[0],2.7,at[2]]});
  if(frame.answer!==undefined&&!hidden)lb.push({t:String(frame.answer),p:at?[at[0],2.7,at[2]]:stock?[0,0,front+1.5]:[0,2.7,0]});
  const bl=a&&b?{path:[a,b],hop:1}:at?{path:[at,at],hop:.8}:undefined;
  return {it,lb,bl};
}

// Tumpukan "huruf dilihat" per huruf s; tidy mengurutkannya jadi tangga dengan id yang sama.
function lookScene(tidy:boolean):Scene{
  const n=looks.length, order=looks.map((count,i)=>({count,i}));
  if(tidy)order.sort((a,b)=>a.count-b.count);
  const it:Item[]=[], lb:Label[]=[];
  order.forEach(({count,i},slot)=>{
    const x=X(slot,n);
    it.push(box('s'+i,[x,0,2],size,yellow,{v:words[0][i]}));
    for(let k=0;k<count;k++)it.push(box(`l${i}_${k}`,[x,k*.5,0],[1.15,.44,1.15],red,{d:k*.12+slot*.05}));
    lb.push({t:`${count}×`,p:[x,count*.5+.5,0]});
  });
  return {it,lb};
}

function sorted():Scene{
  const it=words.flatMap((word,r)=>{
    const z=r*front, order=[...word].map((v,i)=>({v,i})).sort((a,b)=>a.v.localeCompare(b.v)||a.i-b.i);
    return order.map(({v,i},slot)=>box('st'[r]+i,[X(slot,word.length),0,z],size,green,{v,from:[X(i,word.length),2.6,z],d:slot*.12}));
  });
  return {it,lb:[...names(words),{t:'jadi sama persis',p:[0,2.4,0]}]};
}

export function anagramScene(frame:AnagramFrame,hidden=false):Scene{
  if(frame.view==='statement')return statement(frame.mark);
  if(frame.view==='looks')return lookScene(!!frame.tidy);
  if(frame.view==='growth')return growth(!!frame.both,'huruf',{slow:slowWork,fast:fastWork,fastLabel:'langkah'});
  if(frame.view==='versus')return versus(bruteWork,countWork,'langkah stok',['cocokkan satu-satu','hitung stok']);
  if(frame.view==='sorted')return sorted();
  return pairScene(frame,hidden);
}
