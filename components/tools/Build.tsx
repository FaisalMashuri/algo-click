'use client';
import {useState} from 'react';
import {judge,readInput} from '../../engine/experiments';
import {mapCode,trace} from '../../engine/trace';
import {choice,no,rack,target,yes} from '../../content/two-sum/shared';
import {StepView,Rich} from '../Ask';
import {VisualView} from '../Story';

export function OrderLab(){
  const [order,setOrder]=useState<'check-first'|'insert-first'>('insert-first');
  const [raw,setRaw]=useState('35, 20, 90, 65, 50'),[goal,setGoal]=useState('100');
  const [run,setRun]=useState<{text:string;broken:boolean}|null>(null);
  function go(){
    try{
      const {numbers,target}=readInput(raw,goal), r=judge(numbers,target,order);
      setRun({broken:!r.correct,text:`Jawaban kode: ${r.result?`[${r.result.join(', ')}]`:'tidak ada'}. ${r.correct?'Benar untuk rak ini.':'SALAH. Kamu menemukan contoh penyangkalnya.'}`});
    }catch(e){setRun({broken:false,text:e instanceof Error?e.message:'Input tidak valid.'})}
  }
  return <section className="toy">
    <div className="segmented">{(['insert-first','check-first'] as const).map(o=><button key={o} aria-pressed={order===o} onClick={()=>{setOrder(o);setRun(null)}}>{o==='insert-first'?'Catat dulu':'Cek dulu'}</button>)}</div>
    <div className="walk-controls"><label>Rak <input value={raw} onChange={e=>{setRaw(e.target.value);setRun(null)}}/></label><label>Target <input value={goal} onChange={e=>{setGoal(e.target.value);setRun(null)}}/></label></div>
    <div className="lab-actions"><button className="solid" onClick={go}>Jalankan</button></div>
    <p role="status" className={run?.broken?'trap':''}>{run?.text??'Ubah rak atau targetnya sampai ada urutan yang salah.'}</p>
  </section>;
}

const build:[line:number[],need:string,why:string,question:ReturnType<typeof choice>][]=[
  [[1,2,11],'tambah dan cari berdasarkan harga','`map[int]int`: kunci harga, isi nomor rak. Mulai kosong karena belum ada yang dilihat.',choice('Di mana menyimpan yang sudah dilihat?',[no('Array harga','Mencarinya harus menyisir lagi.'),yes('Map harga → nomor rak','Cari berdasarkan harga, dapat nomornya.'),no('Satu variabel','Hanya ingat satu barang.')])],
  [[3,9],'harga beserta nomor rak','`range` memberi `i` (nomor rak) dan `num` (harga) sekaligus.',choice('Berapa kali rak perlu disusuri?',[yes('Sekali','Catatan menggantikan putaran dalam.'),no('Dua kali per barang','Itu brute force lagi.')])],
  [[4],'angka yang dicari','Dipisah jadi variabel supaya alasannya terlihat.',choice('Saat memegang `num`, apa yang dicari?',[no('num − target','Tandanya terbalik.'),yes('target − num','num + yang dicari = target.'),no('num','Itu mencari kembarannya.')])],
  [[5,7],'ada atau tidak, dan di rak mana','`ok` perlu: kunci yang tidak ada menghasilkan 0, padahal rak 0 itu jawaban sah.',choice('Kenapa tidak cukup membaca `seen[complement]` saja?',[yes('Rak 0 dan “tidak ada” sama-sama menghasilkan 0','Karena itu dipakai bentuk `j, ok`.'),no('Karena Go tidak bisa membaca map','Bisa, hanya hasilnya ambigu.')])],
  [[6],'dua nomor rak','`j` lebih dulu karena ia rak yang lebih awal.',choice('Urutan jawaban yang rapi?',[yes('{j, i}','Rak lama, lalu rak sekarang.'),no('{complement, num}','Itu harga, bukan nomor rak.')])],
  [[8],'mencatat','Dicatat setelah dicek, supaya tidak berpasangan dengan diri sendiri.',choice('Kalau complement belum ada?',[no('Berhenti, jawab tidak ada','Pasangannya mungkin ada di depan.'),yes('Catat barang ini, lanjut','Barang di depan bisa mencarinya.')])],
  [[10],'akhir tanpa hasil','Di soal asli baris ini tidak tercapai; di eksperimen kita ia berarti “tidak ada”.',choice('Kalau rak habis?',[yes('return nil','Tanda tidak ada pasangan.'),no('return []int{0, 0}','Itu mengklaim rak 0 dipakai dua kali.')])],
];

export function LiveCode(){
  const [at,setAt]=useState(0),[answered,setAnswered]=useState(false);
  const written=build.slice(0,answered?at+1:at), shown=new Set(written.flatMap(b=>b[0])), fresh=answered?build[at][0]:[];
  const last=at===build.length-1;
  return <section className="derive">
    <div className="code">{mapCode.map((line,i)=><div key={i} className={'code-line '+(fresh.includes(i+1)?'code-active':'')}><span>{String(i+1).padStart(2,'0')}</span><code>{shown.has(i+1)?line:''}</code></div>)}</div>
    <p className="total">Baris {at+1} dari {build.length} · kebutuhan: <b>{build[at][1]}</b></p>
    <StepView key={at} step={build[at][3]} onDone={()=>setAnswered(true)}/>
    {answered&&<p className="reveal"><Rich text={build[at][2]}/></p>}
    <div className="lab-actions">
      {answered&&!last&&<button className="solid" onClick={()=>{setAt(at+1);setAnswered(false)}}>Kebutuhan berikutnya →</button>}
      {at>0&&<button onClick={()=>{setAt(0);setAnswered(false)}}>Mulai dari awal</button>}
    </div>
  </section>;
}

// Setiap LOOKUP ditebak dulu: ketemu, atau catat.
export function Tracer(){
  const [raw,setRaw]=useState(rack.join(', ')),[goal,setGoal]=useState(String(target));
  const [input,setInput]=useState({numbers:rack,target}),[index,setIndex]=useState(0),[error,setError]=useState(''),[note,setNote]=useState('');
  const steps=trace(input.numbers,input.target,'map'), step=steps[index], done=index===steps.length-1;
  const run=steps.slice(0,index+1), inserts=run.filter(s=>s.operation==='INSERT').length;
  const asking=step.operation==='LOOKUP';
  function start(){try{setInput(readInput(raw,goal));setIndex(0);setError('');setNote('')}catch(e){setError(e instanceof Error?e.message:'Input tidak valid.')}}
  function predict(found:boolean){
    const actual=steps[index+1].operation==='RETURN';
    setNote(found===actual?'Tebakanmu tepat.':'Meleset. Lihat lagi isi catatannya.');setIndex(index+1);
  }
  return <section className="derive">
    <div className="walk-controls"><label>Rak <input value={raw} onChange={e=>setRaw(e.target.value)}/></label><label>Target <input value={goal} onChange={e=>setGoal(e.target.value)}/></label><button className="solid" onClick={start}>Pakai input ini</button></div>
    {error&&<p role="alert" className="trap">{error}</p>}
    <VisualView visual={{numbers:input.numbers,pointers:step.i===null?{}:{i:step.i},...(step.result?{good:step.result}:{active:step.i===null?[]:[step.i]})}}/>
    <div className="walk-detail">
      <div className="code">{mapCode.map((line,i)=><div key={i} className={'code-line '+(step.line===i+1?'code-active':'')}><span>{String(i+1).padStart(2,'0')}</span><code>{line}</code></div>)}</div>
      <div>
        <table className="lab-table"><tbody><tr><th>harga</th><th>rak</th></tr>{step.entries.length?step.entries.map(([k,v])=><tr key={k}><td>{k}</td><td>{v}</td></tr>):<tr><td colSpan={2}>catatan kosong</td></tr>}</tbody></table>
        <p className="total">complement <b>{step.complement??'–'}</b><br/>lookup <b>{step.checks}</b> · insert <b>{inserts}</b></p>
      </div>
    </div>
    <p role="status">{step.explanation} {note}</p>
    <div className="lab-actions">
      <button disabled={!index} onClick={()=>{setIndex(index-1);setNote('')}}>← Mundur</button>
      {asking?<><button className="solid" onClick={()=>predict(true)}>Tebak: ketemu</button><button className="solid" onClick={()=>predict(false)}>Tebak: catat</button></>
        :<button className="solid" disabled={done} onClick={()=>{setIndex(index+1);setNote('')}}>Langkah berikutnya →</button>}
    </div>
  </section>;
}

export function CostSlider(){
  const [n,setN]=useState(5),[worst,setWorst]=useState(false);
  const costs=Array.from({length:n},(_,i)=>worst?i:1), total=costs.reduce((a,b)=>a+b,0);
  return <section className="toy">
    <div className="segmented"><button aria-pressed={!worst} onClick={()=>setWorst(false)}>Kunci tersebar</button><button aria-pressed={worst} onClick={()=>setWorst(true)}>Semua tabrakan</button></div>
    <label>Jumlah barang <b>{n}</b> <input type="range" min={3} max={12} value={n} onChange={e=>setN(Number(e.target.value))}/></label>
    <div className="cost-bars" role="img" aria-label={`Biaya lookup tiap putaran: ${costs.join(', ')}`}>{costs.map((c,i)=><div key={i}><i style={{height:c*14+3}}/><small>i={i}</small></div>)}</div>
    <p role="status">{worst?`Lookup ke-i membandingkan i isi: ${costs.join(' + ')} = ${total} = n(n−1)/2. Jadi O(n²).`:`Tiap lookup sekitar 1 langkah: total ${total}, tumbuh seperti n. Rata-rata O(n).`}</p>
  </section>;
}
