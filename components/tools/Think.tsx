'use client';
import {useState} from 'react';
import {rack,target} from '../../content/two-sum/shared';

type Cell=[number,number];
const key=(i:number,j:number)=>i+','+j;

// Cari manual di kotak 5×5, coret yang percuma, lalu lihat urutan dua perulangannya.
export function PairGrid(){
  const [phase,setPhase]=useState<'search'|'prune'|'walk'>('search');
  const [tried,setTried]=useState<Cell[]>([]),[crossed,setCrossed]=useState<string[]>([]);
  const [message,setMessage]=useState('Klik satu kotak untuk memeriksa satu pasangan.'),[at,setAt]=useState(0);
  const order=rack.flatMap((_,i)=>rack.map((_,j):Cell=>[i,j]).filter(([a,b])=>b>a));
  const now=phase==='walk'?order[at]:null;

  function click(i:number,j:number){
    if(phase==='search'){
      setTried(t=>[...t,[i,j]]);
      const sum=rack[i]+rack[j];
      setMessage(i===j?`Rak ${i} dipakai dua kali. Tidak sah.`:sum===target?`Ketemu: rak ${i} dan ${j}. Kamu butuh ${tried.length+1} klik. Sekarang rapikan caranya.`:`${rack[i]} + ${rack[j]} = ${sum}. Belum pas.`);
      if(i!==j&&sum===target)setPhase('prune');
    } else if(phase==='prune'){
      const next=crossed.includes(key(i,j))?crossed.filter(c=>c!==key(i,j)):[...crossed,key(i,j)];
      setCrossed(next);
      const useless=rack.length*(rack.length+1)/2, wrong=next.filter(c=>{const [a,b]=c.split(',').map(Number);return b>a}).length;
      setMessage(wrong?'Ada kotak yang kamu coret padahal pasangannya belum diperiksa di tempat lain.':next.length===useless?'Tepat: diagonal (barang sama dua kali) dan separuh bawah (pasangan terbalik). Tersisa 10.':`Dicoret ${next.length} dari ${useless} kotak yang percuma.`);
    }
  }
  const pruned=crossed.length===15&&crossed.every(c=>{const [a,b]=c.split(',').map(Number);return b<=a});

  return <section className="toy">
    <p><b>{phase==='search'?'1. Cari pasangan berjumlah 100.':phase==='prune'?'2. Coret semua kotak yang tidak perlu diperiksa.':'3. Lihat urutannya.'}</b></p>
    <div className="table-scroll"><table className="pick-grid"><caption>Baris: barang yang dipegang. Kolom: pasangannya.</caption><tbody>
      <tr><td/>{rack.map((v,j)=><th key={j} scope="col">{v}<small>rak {j}</small></th>)}</tr>
      {rack.map((a,i)=><tr key={i} className={now?.[0]===i?'row-now':''}><th scope="row">{a}<small>rak {i}</small></th>{rack.map((b,j)=>{
        const seen=tried.some(([x,y])=>x===i&&y===j), off=phase!=='search'&&crossed.includes(key(i,j));
        return <td key={j}><button disabled={phase==='walk'} aria-label={`rak ${i} dengan rak ${j}`} aria-pressed={off}
          className={off?'off':now&&now[0]===i&&now[1]===j?'now':phase==='search'&&seen?'seen':''} onClick={()=>click(i,j)}>
          {phase==='search'?(seen?a+b:'?'):a+b}</button></td>;
      })}</tr>)}
    </tbody></table></div>
    <p role="status">{now?`Perulangan luar memegang i = ${now[0]}; perulangan dalam ada di j = ${now[1]}.`:message}</p>
    <div className="lab-actions">
      {phase==='prune'&&pruned&&<button className="solid" onClick={()=>setPhase('walk')}>Lihat urutan pemeriksaannya →</button>}
      {phase==='walk'&&<><button disabled={!at} onClick={()=>setAt(at-1)}>← Mundur</button><button className="solid" disabled={at===order.length-1} onClick={()=>setAt(at+1)}>Pasangan berikutnya →</button></>}
    </div>
    {phase!=='walk'&&tried.length>0&&<p className="chips">Urutan klikmu: {tried.map(([i,j],k)=><i key={k}>{i}+{j}</i>)}</p>}
  </section>;
}
