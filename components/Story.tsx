'use client';
import type {CSSProperties} from 'react';
import type {Visual} from '../engine/learning';

export function VisualView({visual,onPick}:{visual:Visual;onPick?:(i:number)=>void}){
  if('pairs' in visual){
    const {pairs,show,note}=visual;
    const visible=(i:number,j:number)=>show==='all'||(show==='no-diagonal'?i!==j:i<j);
    return <figure className="story-visual">
      <table className="story-grid"><caption>Baris: kartu pertama. Kolom: kartu kedua.</caption><tbody>
        <tr><td/>{pairs.map((v,j)=><th key={j} scope="col">{v}</th>)}</tr>
        {pairs.map((a,i)=><tr key={i}><th scope="row">{a}</th>{pairs.map((b,j)=><td key={j} className={visible(i,j)?'on':'off'} aria-label={visible(i,j)?undefined:`${a}+${b} dibuang`} style={{animationDelay:`${(i+j)*60}ms`,transitionDelay:`${(i+j)*60}ms`}}>{a}+{b}</td>)}</tr>)}
      </tbody></table>
      {note&&<output>{note}</output>}
    </figure>;
  }
  const {numbers,active=[],good=[],pointers={},note}=visual;
  const n=numbers.length;
  return <figure className="story-visual">
    <div className="story-tiles" style={{'--n':n} as CSSProperties}>
      <svg className="pair-link" viewBox={`0 0 ${n*100} 50`} preserveAspectRatio="none" aria-hidden="true">
        {good.length===2&&<path key={good.join()} pathLength={1} vectorEffect="non-scaling-stroke" d={`M${good[0]*100+50},50 Q${(good[0]+good[1])*50+50},-30 ${good[1]*100+50},50`}/>}
      </svg>
      <div className="pointer-track">{Object.entries(pointers).map(([name,at])=><b key={name.startsWith('posisi')?'posisi':name} style={{left:`${(at+.5)*100/n}%`}}>{name}</b>)}</div>
      {numbers.map((value,i)=><div className="deal" key={i} style={{animationDelay:`${i*70}ms`}}>
        {onPick
          ?<button className={'num-card '+(good.includes(i)?'good':active.includes(i)?'active':'')} aria-label={`${value}, posisi ${i}`} onClick={()=>onPick(i)}>{value}</button>
          :<span className={'num-card '+(good.includes(i)?'good':active.includes(i)?'active':'')}>{value}</span>}
        <small>{i}</small>
      </div>)}
    </div>
    {note&&<output key={note}>{note}</output>}
  </figure>;
}
