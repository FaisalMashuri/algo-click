'use client';
import {useState} from 'react';
import {chain,hashRules,insert,lookup,type HashRule,type Table} from '../../engine/experiments';
import {rack} from '../../content/two-sum/shared';

export function MemoryModel(){
  const [mode,setMode]=useState<'index'|'value'>('index'),[index,setIndex]=useState(3),[value,setValue]=useState(65),[step,setStep]=useState(0);
  const found=rack.indexOf(value), total=found<0?rack.length:found+1;
  const at=mode==='index'?index:step?step-1:-1;
  return <section className="toy">
    <div className="segmented"><button aria-pressed={mode==='index'} onClick={()=>setMode('index')}>Buka lewat indeks</button><button aria-pressed={mode==='value'} onClick={()=>{setMode('value');setStep(0)}}>Cari lewat nilai</button></div>
    {mode==='index'
      ?<label>Indeks <b>{index}</b> <input type="range" min={0} max={4} value={index} onChange={e=>setIndex(Number(e.target.value))}/></label>
      :<label>Cari harga <select value={value} onChange={e=>{setValue(Number(e.target.value));setStep(0)}}>{[35,65,50,99].map(v=><option key={v}>{v}</option>)}</select></label>}
    <div className="table-scroll"><table className="lab-table"><tbody>
      <tr><th scope="row">Indeks</th>{rack.map((_,i)=><td key={i} className={at===i?'hit':''}>{i}</td>)}</tr>
      <tr><th scope="row">Jarak dari awal</th>{rack.map((_,i)=><td key={i} className={at===i?'hit':''}>{i*8}</td>)}</tr>
      <tr><th scope="row">Alamat</th>{rack.map((_,i)=><td key={i} className={at===i?'hit':''}>{1000+i*8}</td>)}</tr>
      <tr><th scope="row">Isi</th>{rack.map((v,i)=><td key={i} className={at===i?'hit':''}><b>{v}</b></td>)}</tr>
    </tbody></table></div>
    {mode==='index'
      ?<p role="status">1000 + {index} × 8 = <b>{1000+index*8}</b>. Baca: <b>1</b>, tanpa melewati elemen lain.</p>
      :<><p role="status">Perbandingan: <b>{step}</b>. {!step?'Tidak ada alamat yang bisa dihitung dari angka '+value+'.':step===total?(found<0?'Habis: tidak ada.':`Ketemu di indeks ${found}.`):`${rack[step-1]} bukan ${value}.`}</p>
        <div className="lab-actions"><button className="solid" disabled={step===total} onClick={()=>setStep(step+1)}>Periksa berikutnya</button><button onClick={()=>setStep(0)}>Ulangi</button></div></>}
  </section>;
}

// Saat berdiri di rak 3, catatan berisi tiga harga pertama.
export function Containers(){
  const seen=rack.slice(0,3), [wanted,setWanted]=useState(90);
  const at=seen.indexOf(wanted), listCost=at<0?seen.length:at+1, rescan=at<0?0:at+1;
  return <section className="toy">
    <label>Cari di catatan <select value={wanted} onChange={e=>setWanted(Number(e.target.value))}>{[35,20,90,65].map(v=><option key={v}>{v}</option>)}</select></label>
    <p>Sudah dilewati: 35 (rak 0), 20 (rak 1), 90 (rak 2).</p>
    <div className="table-scroll"><table className="lab-table"><tbody>
      <tr><th>Wadah</th><th>Menemukan</th><th>Dapat nomor rak?</th></tr>
      <tr><th scope="row">Daftar</th><td>{listCost} perbandingan</td><td>{at<0?'tidak ada':`ya: ${at}`}</td></tr>
      <tr><th scope="row">Hash set</th><td>1 lookup*</td><td>{at<0?'tidak ada':`tidak; sisir rak lagi: ${rescan} baca`}</td></tr>
      <tr><th scope="row">Hash map</th><td>1 lookup*</td><td>{at<0?'tidak ada':`ya: ${at}`}</td></tr>
    </tbody></table></div>
    <p>*rata-rata. Menambah catatan: daftar O(1) amortized; set dan map rata-rata O(1). Kalau catatan berisi 1.000 harga dan yang dicari tidak ada, daftar perlu 1.000 perbandingan.</p>
  </section>;
}

export function HashLab(){
  const [table,setTable]=useState<Table>({keys:[],capacity:4,moves:0}),[rule,setRule]=useState<HashRule>('mod');
  const [typed,setTyped]=useState('35'),[message,setMessage]=useState('Masukkan harga, lalu cari.'),[last,setLast]=useState<number|null>(null);
  const key=Number(typed), valid=typed.trim()!==''&&Number.isInteger(key)&&Math.abs(key)<=999;
  const full=table.keys.length>=24;
  function add(keys:number[],base:Table){return keys.reduce((t,k)=>insert(t,rule,k),base)}
  function put(){
    const next=insert(table,rule,key), b=lookup(next,rule,key).bucket;
    setLast(b);setTable(next);
    setMessage(next===table?`${key} sudah ada di laci ${b}.`:next.capacity!==table.capacity?`Resize ke ${next.capacity} laci: ${table.keys.length} harga lama dipindah, lalu ${key} masuk laci ${b}.`:`${key} masuk laci ${b}${chain(next,rule,b).length>1?' (collision)':''}.`);
  }
  function find(){
    const r=lookup(table,rule,key);
    setLast(r.bucket);
    setMessage(`Cari ${key}: hitung laci ${r.bucket}, ${r.compared} perbandingan, ${r.found?'ketemu':'tidak ada'}.`);
  }
  return <section className="toy">
    <p>Model konsep dengan rantai per laci. Bukan susunan memori runtime Go.</p>
    <div className="walk-controls">
      <label>Aturan <select value={rule} onChange={e=>{setRule(e.target.value as HashRule);setLast(null);setMessage('Aturan diganti: semua harga dipetakan ulang.')}}>{Object.entries(hashRules).map(([k,label])=><option key={k} value={k}>{label}</option>)}</select></label>
      <label>Harga <input type="number" value={typed} onChange={e=>setTyped(e.target.value)}/></label>
    </div>
    <div className="lab-actions">
      <button className="solid" disabled={!valid||full} onClick={put}>Masukkan</button>
      <button disabled={!valid} onClick={find}>Cari</button>
      <button onClick={()=>{setTable(t=>add(rack,t));setLast(null);setMessage('Isi rak utama dimasukkan.')}}>Isi rak utama</button>
      <button onClick={()=>{setTable({keys:[],capacity:4,moves:0});setLast(null);setMessage('Kosong lagi, 4 laci.')}}>Kosongkan</button>
    </div>
    <ol start={0} className="buckets">{Array.from({length:table.capacity},(_,i)=><li key={i} className={last===i?'now':''}><small>laci {i}</small>{chain(table,rule,i).map(k=><b key={k}>{k}</b>)}</li>)}</ol>
    <p className="total">isi {table.keys.length} · laci {table.capacity} · load factor <b>{(table.keys.length/table.capacity).toFixed(2)}</b> · dipindah karena resize {table.moves}</p>
    <p role="status">{message}</p>
  </section>;
}

export function Growth(){
  const [n,setN]=useState(5);
  return <section className="toy">
    <label>Jumlah barang <b>{n.toLocaleString('id-ID')}</b> <input type="range" min={5} max={1000} step={5} value={n} onChange={e=>setN(Number(e.target.value))}/></label>
    <div className="table-scroll"><table className="lab-table"><tbody>
      <tr><th>Kasus paling sial</th><th>Brute force</th><th>Hash map</th></tr>
      <tr><th scope="row">Kerja</th><td>{(n*(n-1)/2).toLocaleString('id-ID')} pemeriksaan</td><td>{n.toLocaleString('id-ID')} lookup</td></tr>
      <tr><th scope="row">Memori tambahan</th><td>i, j, jumlah</td><td>{(n-1).toLocaleString('id-ID')} entri</td></tr>
    </tbody></table></div>
    <div className="meters" aria-hidden="true"><span>memori brute force</span><i style={{width:'8px'}}/><span>memori hash map</span><i style={{width:`${n/10}%`}}/></div>
    <p>Entri dihitung untuk harga yang semuanya berbeda. Laci kosong di hash map juga memakan tempat.</p>
  </section>;
}
