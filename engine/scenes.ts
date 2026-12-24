// Menerjemahkan satu bingkai alur menjadi daftar benda di panggung 3D. Murni data, tanpa three.js.
import {goal,shelf,type Frame} from './story';

export type Vec=[number,number,number];
export type Item={id:string;p:Vec;s:Vec;c:string;v?:string|number;o?:number;d?:number;hop?:boolean;from?:Vec};
export type Label={t:string;p:Vec;plain?:boolean};
export type Scene={it:Item[];lb:Label[];bl?:{path:Vec[];hop?:number}};

export const colors={white:'#ffffff',red:'#ff5a5f',plum:'#a8476a',pale:'#ffdbe3',yellow:'#ffd166',green:'#62d394'};
const {white,red,plum,pale,yellow,green}=colors;

export const box=(id:string,p:Vec,s:Vec,c:string,extra:Partial<Item>={}):Item=>({id,p,s,c,...extra});
export const X=(i:number,n:number,gap=1.7)=>(i-(n-1)/2)*gap;
export const cube=(i:number,n:number,value:number,c:string,extra:Partial<Item>={})=>box('a'+i,[X(i,n),0,0],[1.15,1.15,1.15],c,{v:value,d:i*.06,...extra});
export const under=(i:number,n:number,t:string):Label=>({t,p:[X(i,n),0,1.15],plain:true});

function statement(mark:Frame['mark']):Scene{
  const nums=[2,7,11,15], n=nums.length, hit=mark==='example';
  const it=nums.map((v,i)=>cube(i,n,v,hit&&i<2?green:mark==='given'?yellow:mark==='asked'&&i<2?yellow:white,{hop:mark==='rules'&&i===0}));
  it.push(box('target',[0,0,-2.6],[2.4,.4,1.3],mark==='given'||hit?yellow:pale,{v:9}));
  const lb:Label[]=nums.map((_,i)=>under(i,n,'indeks '+i));
  lb.push({t:'target',p:[2.3,.3,-2.6],plain:true});
  if(mark==='asked')lb.push({t:'yang diminta: indeksnya',p:[X(.5,n),2.2,0]});
  if(mark==='rules')lb.push({t:'tidak boleh dipakai dua kali',p:[X(0,n),2.2,0]});
  if(hit)lb.push({t:'2 + 7 = 9 → [0, 1]',p:[X(.5,n),2.2,0]});
  return {it,lb};
}

function shop(frame:Frame,numbers:number[],target:number,hidden:boolean):Scene{
  const n=numbers.length, held=frame.held??[], done=frame.result&&!hidden;
  const it=numbers.map((v,i)=>cube(i,n,v,held.includes(i)?(done?green:yellow):white,{hop:held.includes(i)}));
  const side=X(n-1,n)+2.7;
  it.push(box('voucher',[side,0,0],[2.2,.4,1.3],red,{v:target}));
  const lb:Label[]=numbers.map((_,i)=>under(i,n,n>6?String(i):'rak '+i));
  lb.push({t:'voucher',p:[side,0,1.15],plain:true});
  const top=(i:number):Vec=>[X(i,n),1.55,0];
  if(frame.showSum&&held.length===2){
    const sum=numbers[held[0]]+numbers[held[1]];
    lb.push({t:`${numbers[held[0]]} + ${numbers[held[1]]} = ${hidden?'?':sum}`,p:[(X(held[0],n)+X(held[1],n))/2,3,0]});
  }
  if(frame.seeking!==undefined&&!done)lb.push({t:`cari ${frame.seeking}`,p:[X(held[0],n),2.7,0]});
  if(frame.notes){
    const z=3.6;
    numbers.forEach((_,i)=>it.push(box('p'+i,[X(i,n),0,z],[1.4,.14,1.3],pale)));
    frame.notes.forEach(([price,at],slot)=>{
      const found=done&&price===frame.seeking;
      it.push(box('n'+price,[X(slot,n),.14,z],[1,1,1],found?green:white,{v:price,from:[X(at,n),2,0],hop:found}));
      lb.push({t:'rak '+at,p:[X(slot,n),0,z+1.1],plain:true});
    });
    lb.push({t:'buku catatan: harga → rak',p:[0,0,z+2.2]});
  }
  const bl=held.length===2?{path:[top(held[0]),top(held[1])],hop:1.4}:held.length===1?{path:[top(held[0]),top(held[0])],hop:.8}:undefined;
  return {it,lb,bl};
}

// between: pemisah dua angka di tiap petak; '\n' menumpuknya jadi dua baris.
export function stairs(rows:number,mirrored:boolean,values=shelf,between='+'):Scene{
  const n=values.length, it:Item[]=[], gx=1.55, gz=1.25;
  for(let i=0;i<n-1;i++)for(let j=0;j<n;j++){
    const at:Vec=[X(j,n,gx),0,(i-(n-2)/2)*gz], size:Vec=[gx*.86,.4,gz*.86];
    if(j>i)it.push(box(`t${i}_${j}`,at,size,i<rows?red:pale,{v:i<rows?`${values[i]}${between}${values[j]}`:undefined,o:i<rows?1:.55,d:(i*n+j)*.04}));
    else if(mirrored)it.push(box(`m${i}_${j}`,at,size,plum,{from:[at[0]-6,3,at[2]+1],d:.4+(i*n+j)*.08}));
  }
  const lb:Label[]=values.slice(0,n-1).map((price,i)=>({t:`${price}: ${n-1-i} cek`,p:[X(0,n,gx)-2.1,.2,(i-(n-2)/2)*gz],plain:true}));
  if(mirrored)lb.push({t:`${n} kolom`,p:[0,0,3.4]},{t:`${n-1} baris`,p:[X(n-1,n,gx)+2,0,0]});
  return {it,lb};
}

function reads(counts:number[]):Scene{
  const n=shelf.length, it=shelf.map((v,i)=>cube(i,n,v,yellow));
  counts.forEach((count,i)=>{for(let k=0;k<count;k++)it.push(box(`r${i}_${k}`,[X(i,n),k*.42,1.9],[1,.36,1],red,{d:k*.16+i*.05}))});
  const lb:Label[]=counts.map((c,i)=>({t:c?`${c}× dibaca`:'–',p:[X(i,n),0,3.3],plain:true}));
  return {it,lb};
}

// slow dan fast: jumlah kerja kedua cara untuk n benda.
export function growth(both:boolean,unit='barang',{slow=(n:number)=>n*(n-1)/2,fast=(n:number)=>n,fastLabel='cek catatan'}={}):Scene{
  const rows=[10,100,1000].map(n=>[n,slow(n)]), it:Item[]=[], lb:Label[]=[];
  // Tinggi sebanding dengan jumlah kerja; yang sangat kecil diberi tebal minimum supaya tetap terlihat.
  const height=(work:number)=>Math.max(.08,work/slow(1000)*6.5);
  rows.forEach(([n,pairs],k)=>{
    const x=(k-1)*4.2;
    it.push(box('g'+k,[x-(both?.75:0),0,0],[1.3,height(pairs),1.3],red,{d:k*.35}));
    lb.push({t:pairs.toLocaleString('id-ID')+' cek',p:[x-(both?.75:0),height(pairs)+.5,0]},{t:`${n.toLocaleString('id-ID')} ${unit}`,p:[x,0,1.6],plain:true});
    if(both){it.push(box('h'+k,[x+.75,0,0],[1.3,height(fast(n)),1.3],green,{d:k*.35+.2}));lb.push({t:fast(n).toLocaleString('id-ID')+' '+fastLabel,p:[x+1.1,.8,1.1],plain:true})}
  });
  return {it,lb};
}

export function drawers(values=shelf):Scene{
  const count=7, it:Item[]=[], lb:Label[]=[], height=Array<number>(count).fill(0);
  for(let d=0;d<count;d++){
    it.push(box('d'+d,[X(d,count,1.5),0,0],[1.3,.18,1.3],pale,{d:d*.05}));
    lb.push({t:'laci '+d,p:[X(d,count,1.5),0,1.25],plain:true});
  }
  values.forEach((price,i)=>{
    const d=price%count;
    it.push(box('k'+i,[X(d,count,1.5),.18+height[d]++*1.05,0],[1,1,1],white,{v:price,from:[X(i,values.length),4,2.5],d:.4+i*.45}));
  });
  return {it,lb};
}

export function versus(checks:number,lookups:number,fastLabel='cek catatan',names=['coba semua','pakai catatan']):Scene{
  const it:Item[]=[];
  for(let k=0;k<checks;k++)it.push(box('b'+k,[-3,k*.48,0],[1.8,.42,1.8],red,{d:k*.12}));
  for(let k=0;k<lookups;k++)it.push(box('m'+k,[3,k*.48,0],[1.8,.42,1.8],green,{d:k*.12}));
  return {it,lb:[{t:`${checks} pemeriksaan`,p:[-3,checks*.48+.5,0]},{t:`${lookups} ${fastLabel}`,p:[3,lookups*.48+.5,0]},{t:names[0],p:[-3,0,1.8],plain:true},{t:names[1],p:[3,0,1.8],plain:true}]};
}

export function sceneFor(frame:Frame,{numbers=shelf,target=goal,hidden=false,checks=9,lookups=5}={}):Scene{
  if(frame.view==='statement')return statement(frame.mark);
  if(frame.view==='stairs')return stairs(frame.rows??0,!!frame.mirrored);
  if(frame.view==='reads')return reads(frame.reads??[]);
  if(frame.view==='growth')return growth(frame.part===7);
  if(frame.view==='drawers')return drawers();
  if(frame.view==='versus')return versus(checks,lookups);
  return shop(frame,numbers,target,hidden);
}
