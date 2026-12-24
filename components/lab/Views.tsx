'use client';
import {useEffect,useState} from 'react';
import katex from 'katex';
import {classes} from '../../content/labs';
import {cells,type Category,type Trace} from '../../engine/complexity/run';

export function Tex({tex}:{tex:string}){
  // Sumber TeX hanya berasal dari konten di repository; KaTeX tetap dijalankan tanpa mode trust.
  return <span dangerouslySetInnerHTML={{__html:katex.renderToString(tex,{throwOnError:false})}}/>;
}

export function usePlayback(length:number){
  const [index,setIndex]=useState(0),[playing,setPlaying]=useState(false),[speed,setSpeed]=useState(350);
  const at=Math.min(index,length);
  useEffect(()=>{
    if(!playing)return;
    if(at>=length){setPlaying(false);return}
    const timer=setTimeout(()=>setIndex(at+1),speed);
    return ()=>clearTimeout(timer);
  },[playing,at,length,speed]);
  const go=(n:number)=>{setPlaying(false);setIndex(Math.max(0,Math.min(length,n)))};
  return {at,playing,speed,setSpeed,go,toggle:()=>{if(at>=length)setIndex(0);setPlaying(!playing)}};
}

export function Controls({player,length}:{player:ReturnType<typeof usePlayback>;length:number}){
  return <div className="lab-player">
    <button onClick={()=>player.go(0)} aria-label="Ulang dari awal">↺</button>
    <button onClick={()=>player.go(player.at-1)} disabled={!player.at} aria-label="Mundur satu langkah">‹</button>
    <button className="play" onClick={player.toggle}>{player.playing?'⏸ Jeda':'▶ Putar'}</button>
    <button onClick={()=>player.go(player.at+1)} disabled={player.at>=length} aria-label="Maju satu langkah">›</button>
    <input type="range" aria-label="Posisi eksekusi" min={0} max={length} value={player.at} onChange={e=>player.go(Number(e.target.value))}/>
    <span>{player.at} / {length}</span>
    <select aria-label="Kecepatan" value={player.speed} onChange={e=>player.setSpeed(Number(e.target.value))}>
      <option value={900}>lambat</option><option value={350}>normal</option><option value={60}>cepat</option>
    </select>
  </div>;
}

export function Code({lines,current,counts,selected,onSelect}:{lines:string[];current?:number;counts:Record<number,number>;selected?:number;onSelect?:(line:number)=>void}){
  return <div className="lab-code">{lines.map((text,i)=><button key={i} type="button" onClick={()=>onSelect?.(i+1)} aria-pressed={selected===i+1} className={current===i+1?'now':counts[i+1]?'ran':''}>
    <span>{i+1}</span><code>{text||' '}</code><b>{counts[i+1]?counts[i+1]+'×':''}</b>
  </button>)}</div>;
}

function Tree({trace,at}:{trace:Trace;at:number}){
  const calls=trace.calls;
  const levels:number[][]=[];
  calls.forEach(c=>(levels[c.depth]??=[]).push(c.id));
  const started=new Set(trace.steps.slice(0,at).map(s=>s.call));
  const now=at?trace.steps[at-1].call:-1;
  const active=new Set<number>();
  for(let c=now;c>=0;c=calls[c].parent)active.add(c);
  const table=<table className="lab-table"><caption>Kerja per level</caption><thead><tr><th>Level</th><th>Panggilan</th><th>Kerja</th></tr></thead>
    <tbody>{levels.map((ids,d)=><tr key={d}><td>{d}</td><td>{ids.length}</td><td>{ids.reduce((s,id)=>s+calls[id].work,0)}</td></tr>)}</tbody></table>;
  if(calls.length>80)return <><p>{calls.length} panggilan: terlalu banyak untuk digambar. Kecilkan n untuk melihat pohonnya.</p>{table}</>;
  const width=Math.max(320,Math.max(...levels.map(l=>l.length))*38);
  const pos=new Map<number,[number,number]>();
  levels.forEach((ids,d)=>ids.forEach((id,i)=>pos.set(id,[(i+.5)*width/ids.length,22+d*54])));
  return <><div className="lab-scroll"><svg viewBox={`0 0 ${width} ${levels.length*54}`} style={{width:'100%',minWidth:Math.min(width,640),maxWidth:width}} role="img" aria-label={`Pohon rekursi, ${calls.length} panggilan, ${levels.length} level`}>
    {calls.map(c=>c.parent>=0&&<line key={'l'+c.id} x1={pos.get(c.parent)![0]} y1={pos.get(c.parent)![1]} x2={pos.get(c.id)![0]} y2={pos.get(c.id)![1]}/>)}
    {calls.map(c=><g key={c.id} transform={`translate(${pos.get(c.id)})`} className={c.id===now?'now':active.has(c.id)?'stack':started.has(c.id)?'ran':''}><circle r={15}/><text dy="4">{c.args[0]}</text></g>)}
  </svg></div><p className="legend">Oranye: berjalan. Kuning: menunggu di stack. Ungu: selesai. Putus-putus: belum dipanggil.</p>{table}</>;
}

export function Picture({trace,at,measure}:{trace:Trace;at:number;measure:Category}){
  if(trace.calls.length)return <Tree trace={trace} at={at}/>;
  const events=trace.steps.map((s,i)=>({s,i})).filter(e=>e.s.ops.includes(measure));
  if(!events.length)return <p>Tidak ada operasi terukur pada input ini.</p>;
  if(events.length>900)return <p>{events.length} operasi: terlalu rapat untuk digambar. Kecilkan n.</p>;
  const last=events.filter(e=>e.i<at).at(-1);
  const state=(i:number)=>last?.i===i?'now':i<at?'ran':'';
  const depth=Math.max(...events.map(e=>e.s.loops.length));
  if(depth===0){
    // Loop while: tinggi batang mengikuti variabel pertama, mis. x yang dibagi dua.
    const values=events.map(e=>Object.values(e.s.vars)[0]??1), top=Math.max(1,...values);
    return <><div className="lab-halving">{events.map((e,k)=><div key={e.i} className={state(e.i)}><i style={{height:4+values[k]/top*110}}/><small>{values[k]}</small></div>)}</div><p className="legend">Satu batang per putaran, tingginya mengikuti nilai variabel.</p></>;
  }
  const xs=events.map(e=>e.s.loops[depth>1?1:0]??0), ys=events.map(e=>depth>1?e.s.loops[0]:0);
  const minX=Math.min(...xs), minY=Math.min(...ys), columns=Math.max(...xs)-minX+1, rows=Math.max(...ys)-minY+1;
  const size=Math.max(6,Math.min(30,420/columns));
  // Beberapa operasi bisa jatuh di sel yang sama (loop tiga tingkat): tampilkan yang terbaru.
  return <><div className="lab-scroll"><svg width={columns*size+40} height={rows*size+24} role="img" aria-label={`Matriks eksekusi, ${events.length} operasi`}>
    {events.map((e,k)=><rect key={e.i} className={state(e.i)} x={32+(xs[k]-minX)*size} y={16+(ys[k]-minY)*size} width={size-2} height={size-2} rx={3}/>)}
    <text x={32} y={11}>{depth>1?'indeks dalam →':'indeks loop →'}</text>
  </svg></div><p className="legend">Tiap kotak satu operasi terukur. Oranye: sekarang. Ungu: sudah. Putus-putus: belum.</p></>;
}

export function Watch({trace,at,byCategory}:{trace:Trace;at:number;byCategory:Partial<Record<Category,number>>}){
  const step=at?trace.steps[at-1]:undefined;
  const mem=step?.mem??{locals:0,arrays:0,entries:0,frames:0};
  const peak=Math.max(0,...trace.steps.slice(0,at).map(s=>cells(s.mem)));
  const rows:[string,string|number][]=[
    ['Variabel',Object.entries(step?.vars??{}).map(([k,v])=>k+'='+v).join('  ')||'—'],
    ['Perbandingan',byCategory.compare??0],['Assignment',byCategory.assign??0],['Lookup',byCategory.lookup??0],['Insert',byCategory.insert??0],['Operasi kerja',byCategory.work??0],['Panggilan',byCategory.call??0],
    ['Kedalaman stack',mem.frames],['Variabel lokal',mem.locals],['Sel array',mem.arrays],['Entri map',mem.entries],
    ['Puncak sejauh ini',peak],
  ];
  return <dl className="lab-watch">{rows.map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>;
}

export function Growth({series,current}:{series:{label:string;points:[number,number][]}[];current?:number}){
  const maxX=Math.max(...series.flatMap(s=>s.points.map(p=>p[0]))), maxY=Math.max(1,...series.flatMap(s=>s.points.map(p=>p[1])));
  const x=(v:number)=>44+v/maxX*440, y=(v:number)=>190-v/maxY*170;
  return <figure className="lab-growth"><svg viewBox="0 0 500 215" role="img" aria-label={'Grafik jumlah operasi: '+series.map(s=>`${s.label} mencapai ${s.points.at(-1)?.[1]} pada n=${maxX}`).join(', ')}>
    <line x1={44} y1={190} x2={490} y2={190}/><line x1={44} y1={12} x2={44} y2={190}/>
    <text x={4} y={24}>{maxY}</text><text x={470} y={208}>n={maxX}</text>
    {current!==undefined&&current<=maxX&&<line className="cursor" x1={x(current)} y1={12} x2={x(current)} y2={190}/>}
    {series.map((s,i)=><polyline key={s.label} className={'s'+i} points={s.points.map(([a,b])=>`${x(a)},${y(b)}`).join(' ')}/>)}
  </svg><figcaption>{series.map((s,i)=><span key={s.label} className={'s'+i}>{s.label}</span>)}<em>Jumlah operasi teoretis, bukan waktu jalan.</em></figcaption></figure>;
}

export function ClassSelect({value,onChange,label}:{value:string;onChange:(v:string)=>void;label:string}){
  return <fieldset className="class-pick"><legend>{label}</legend>{classes.map(c=><button type="button" key={c} aria-pressed={value===c} onClick={()=>onChange(c)}><Tex tex={`\\Theta(${c})`}/></button>)}</fieldset>;
}
