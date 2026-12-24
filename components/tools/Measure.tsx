'use client';
import {useState} from 'react';
import {bruteCode,trace} from '../../engine/trace';
import {rack,target} from '../../content/two-sum/shared';
import {VisualView} from '../Story';

const compare=(numbers:number[],goal:number)=>trace(numbers,goal,'brute').filter(s=>s.operation==='COMPARE');

// Tukar posisi barang, tebak jumlah pemeriksaan, baru jalankan.
export function Arrange(){
  const [numbers,setNumbers]=useState(rack),[held,setHeld]=useState<number|null>(null);
  const [guess,setGuess]=useState(''),[ran,setRan]=useState(false),[records,setRecords]=useState<number[]>([]);
  const checks=compare(numbers,target), count=checks.length, hit=checks.at(-1)!;
  function pick(at:number){
    if(held===null){setHeld(at);return}
    const next=[...numbers];[next[held],next[at]]=[next[at],next[held]];
    setNumbers(next);setHeld(null);setRan(false);setGuess('');
  }
  return <section className="toy">
    <p>Klik dua barang untuk menukarnya. Target <b>{target}</b></p>
    <VisualView onPick={pick} visual={{numbers,...(ran?{good:[hit.i!,hit.j!]}:{active:held===null?[]:[held]})}}/>
    <form className="answer-input" onSubmit={e=>{e.preventDefault();setRan(true);setRecords(r=>r.includes(count)?r:[...r,count])}}>
      <label>Tebakanmu, berapa pemeriksaan? <input type="number" min={1} max={10} value={guess} onChange={e=>{setGuess(e.target.value);setRan(false)}}/></label>
      <button className="solid" disabled={!guess}>Jalankan</button>
    </form>
    <p role="status">{ran?`${count} pemeriksaan. Tebakanmu ${guess}${Number(guess)===count?', tepat!':'.'}`:'Tebak dulu.'}</p>
    <p className="chips">Target tantangan: {[1,10].map(n=><i key={n}>{records.includes(n)?'✓':'?'} {n===1?'paling beruntung':'paling sial'}</i>)}</p>
  </section>;
}

// Waktu nyata di browser: JavaScript, bukan Go. Sengaja ditampilkan beberapa kali.
export function Stopwatch(){
  const [n,setN]=useState(2000),[runs,setRuns]=useState<{n:number;ms:number}[]>([]);
  function measure(){
    const numbers=Array.from({length:n},(_,i)=>i), out:{n:number;ms:number}[]=[];
    for(let r=0;r<3;r++){
      const start=performance.now();
      let found=0;
      for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(numbers[i]+numbers[j]===-1)found++;
      out.push({n,ms:performance.now()-start+found});
    }
    setRuns(old=>[...old,...out].slice(-9));
  }
  return <section className="toy">
    <label>Jumlah barang <select value={n} onChange={e=>setN(Number(e.target.value))}>{[1000,2000,5000,10000].map(v=><option key={v} value={v}>{v.toLocaleString('id-ID')}</option>)}</select></label>
    <p>Pemeriksaan: <b>{(n*(n-1)/2).toLocaleString('id-ID')}</b> (selalu sama)</p>
    <div className="lab-actions"><button className="solid" onClick={measure}>Ukur 3 kali</button></div>
    {runs.length>0&&<table className="lab-table"><tbody><tr><th>Barang</th><th>Waktu (ms)</th></tr>{runs.map((r,i)=><tr key={i}><td>{r.n.toLocaleString('id-ID')}</td><td>{r.ms.toFixed(1)}</td></tr>)}</tbody></table>}
    <p>Diukur sebagai JavaScript di browsermu, bukan Go. Angkanya bisa berbeda tiap kali dan tiap perangkat; ketelitian jam browser juga terbatas.</p>
  </section>;
}

const sizes=[5,6,7];
// Kode, penghitung, dan matriks segitiga bergerak bersama. Harga 1..n dengan target di luar jangkauan = kasus terburuk.
export function Derive(){
  const [n,setN]=useState(5),[early,setEarly]=useState(false),[index,setIndex]=useState(0),[guess,setGuess]=useState('');
  const numbers=Array.from({length:n},(_,i)=>i+1);
  const steps=trace(numbers,early?3:100,'brute'), step=steps[index], done=index===steps.length-1;
  const seen=steps.slice(0,index+1).filter(s=>s.operation==='COMPARE');
  const rows=numbers.slice(0,-1).map((_,i)=>seen.filter(s=>s.i===i).length);
  const nextRow=steps.slice(index+1).find(s=>s.operation==='COMPARE')?.i;
  // Di awal tiap putaran luar, peserta menebak isinya dulu.
  const asking=!early&&!done&&nextRow!==undefined&&nextRow!==null&&rows[nextRow]===0;
  const reset=()=>{setIndex(0);setGuess('')};
  return <section className="derive">
    <div className="walk-controls">
      <label>Jumlah barang <select value={n} onChange={e=>{setN(Number(e.target.value));reset()}}>{sizes.map(v=><option key={v}>{v}</option>)}</select></label>
      <div className="segmented"><button aria-pressed={!early} onClick={()=>{setEarly(false);reset()}}>Paling sial</button><button aria-pressed={early} onClick={()=>{setEarly(true);reset()}}>Paling beruntung</button></div>
    </div>
    <div className="walk-detail">
      <div className="code">{bruteCode.map((line,i)=><div key={i} className={'code-line '+(step.line===i+1?'code-active':'')}><span>{String(i+1).padStart(2,'0')}</span><code>{line}</code></div>)}</div>
      <div>
        <div className="stairs" role="img" aria-label={`Kotak pemeriksaan: ${seen.length} sudah dijalankan`}>
          {numbers.slice(0,-1).map((_,i)=><div key={i} className="stair-row"><small>i={i}</small>{numbers.slice(i+1).map((_,k)=><span key={k} className={k<rows[i]?'box on':'box'}/>)}<small>{rows[i]||''}</small></div>)}
        </div>
        <p className="total">i = <b>{step.i??'–'}</b> · j = <b>{step.j??'–'}</b> · pemeriksaan <b>{seen.length}</b></p>
      </div>
    </div>
    <p role="status">{done?(early?'Pemeriksaan pertama langsung pas: fungsi berhenti (early return). 1 pemeriksaan, berapa pun barangnya.':`Selesai: ${rows.join(' + ')} = ${seen.length}.`):step.explanation}</p>
    {asking?<form className="answer-input" onSubmit={e=>{e.preventDefault();if(Number(guess)===n-1-nextRow){setIndex(index+1);setGuess('')}}}>
      <label>Putaran i = {nextRow}: berapa pemeriksaan? <input type="number" value={guess} onChange={e=>setGuess(e.target.value)}/></label>
      <button className="solid">Jalankan</button>
      {guess!==''&&Number(guess)!==n-1-nextRow&&<small>j berjalan dari {nextRow+1} sampai {n-1}.</small>}
    </form>:<div className="lab-actions"><button disabled={!index} onClick={()=>setIndex(index-1)}>← Mundur</button><button className="solid" disabled={done} onClick={()=>setIndex(index+1)}>Langkah berikutnya →</button><button onClick={reset}>Ulangi</button></div>}
  </section>;
}

export function Staircase(){
  const [n,setN]=useState(5),[mirrored,setMirrored]=useState(false);
  const half=n*(n-1)/2;
  return <section className="toy">
    <label>Jumlah barang: <b>{n}</b> <input type="range" min={3} max={9} value={n} onChange={e=>setN(Number(e.target.value))}/></label>
    <div className="stairs" role="img" aria-label={`Tangga ${n-1} baris berisi ${half} kotak${mirrored?', ditambah salinannya':''}`}>
      {Array.from({length:n-1},(_,i)=><div key={i} className="stair-row">
        <small>i={i}</small>
        {Array.from({length:n-1-i},(_,j)=><i key={j} style={{animationDelay:`${(i+j)*40}ms`}}/>)}
        {mirrored&&Array.from({length:i+1},(_,j)=><i key={'m'+j} className="ghost" style={{animationDelay:`${(i+j)*60}ms`}}/>)}
        <small>{mirrored?n:n-1-i}</small>
      </div>)}
    </div>
    <p role="status">{mirrored
      ?`${n-1} baris × ${n} kotak = ${n*(n-1)}. Tangga aslinya setengahnya: ${half}.`
      :`${Array.from({length:n-1},(_,i)=>n-1-i).join(' + ')} = ${half} pemeriksaan.`}</p>
    <div className="lab-actions"><button className="solid" aria-pressed={mirrored} onClick={()=>setMirrored(!mirrored)}>{mirrored?'Lepas salinannya':'Tempel salinan terbalik'}</button></div>
  </section>;
}
