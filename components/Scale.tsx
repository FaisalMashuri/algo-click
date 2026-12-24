'use client';
import {useRef,useState,type PointerEvent} from 'react';

// Timbangan: piring kiri berisi dua kartu pilihan, piring kanan berisi target.
export function Scale({numbers,target}:{numbers:number[];target:number}){
  const [picked,setPicked]=useState<number[]>([]);
  const [tried,setTried]=useState<string[]>([]);
  const [warning,setWarning]=useState<{at:number;count:number}|null>(null);
  const [drag,setDrag]=useState<{at:number;x:number;y:number}|null>(null);
  const start=useRef({x:0,y:0});
  const pan=useRef<HTMLDivElement>(null);

  const sum=picked.reduce((total,i)=>total+numbers[i],0);
  const full=picked.length===2, solved=full&&sum===target;
  const tilt=picked.length?Math.max(-28,Math.min(28,(sum-target)*5)):-28;

  function place(at:number){
    if(picked.includes(at)){setWarning(w=>({at,count:(w?.count??0)+1}));return}
    setWarning(null);
    const next=full?[at]:[...picked,at];
    setPicked(next);
    if(next.length===2){
      const key=[...next].sort().join(',');
      setTried(t=>t.includes(key)?t:[...t,key]);
    }
  }
  function down(e:PointerEvent<HTMLButtonElement>,at:number){
    e.currentTarget.setPointerCapture(e.pointerId);
    start.current={x:e.clientX,y:e.clientY};
    setDrag({at,x:0,y:0});
  }
  function move(e:PointerEvent){
    if(drag)setDrag({...drag,x:e.clientX-start.current.x,y:e.clientY-start.current.y});
  }
  function up(e:PointerEvent,at:number){
    const box=pan.current?.getBoundingClientRect();
    const tapped=Math.hypot(e.clientX-start.current.x,e.clientY-start.current.y)<6;
    // Kelonggaran 40px supaya melepas kartu di dekat piring tetap dihitung.
    const dropped=box&&e.clientX>box.left-40&&e.clientX<box.right+40&&e.clientY>box.top-40&&e.clientY<box.bottom+40;
    setDrag(null);
    if(tapped||dropped)place(at);
  }

  const message=warning?`Kartu di posisi ${warning.at} sudah ada di timbangan. Satu kartu hanya bisa di satu tempat.`
    :solved?`Seimbang! ${picked.map(i=>numbers[i]).join(' + ')} = ${target}.`
    :full?`${sum>target?'Terlalu berat':'Terlalu ringan'}: ${sum}, targetnya ${target}. Klik kartu di piring untuk menukarnya.`
    :picked.length?`Kamu memegang ${numbers[picked[0]]}. Kartu mana yang membuatnya seimbang?`
    :'Seret kartu ke piring kiri, atau cukup klik.';

  return <div className="scale-lab">
    <div className={'scale '+(solved?'solved':'')}>
      <div className="scale-beam" style={{rotate:`${-Math.atan2(tilt,170)}rad`}}/>
      <div className="scale-stand"/>
      <div className="scale-pan left" style={{translate:`0 ${tilt}px`}}>
        <div className="scale-load" ref={pan}>{[0,1].map(slot=>{const at=picked[slot];return at===undefined
          ?<span key={'empty'+slot} className="scale-slot">?</span>
          :<button key={at} className="num-card landed" aria-label={`Angkat ${numbers[at]} dari posisi ${at}`} onClick={()=>{setPicked(picked.filter(p=>p!==at));setWarning(null)}}>{numbers[at]}</button>})}</div>
        <output>{picked.length?picked.map(i=>numbers[i]).join(' + ')+(full?' = '+sum:''):'kosong'}</output>
      </div>
      <div className="scale-pan right" style={{translate:`0 ${-tilt}px`}}>
        <div className="scale-load"><span className="scale-weight">{target}</span></div>
        <output>target</output>
      </div>
      {solved&&<div className="burst" aria-hidden="true">{Array.from({length:14},(_,i)=><i key={i} style={{'--a':`${i*26}deg`} as React.CSSProperties}/>)}</div>}
    </div>
    <div className="card-tray">{numbers.map((n,i)=><div key={i} className="deal" style={{animationDelay:`${i*70}ms`}}>
      <button key={warning?.at===i?warning.count:0}
        className={'num-card '+(picked.includes(i)?'used ':'')+(warning?.at===i?'shake ':'')+(drag?.at===i?'dragging':'')}
        style={drag?.at===i?{translate:`${drag.x}px ${drag.y}px`}:undefined}
        aria-label={`${n}, posisi ${i}`} aria-pressed={picked.includes(i)}
        onPointerDown={e=>down(e,i)} onPointerMove={move} onPointerUp={e=>up(e,i)} onPointerCancel={()=>setDrag(null)}
        onClick={e=>{if(e.detail===0)place(i)}}>{n}</button>
      <small>{i}</small>
    </div>)}</div>
    <p role="status">{message} <span className="tried">Pasangan dicoba: {tried.length}</span></p>
  </div>;
}
