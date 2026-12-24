'use client';
import {Fragment,useState} from 'react';
import type {Block,Step} from '../engine/learning';
import {sameAnswer} from '../engine/experiments';
import {VisualView} from './Story';

export function Rich({text}:{text:string}){
  return <>{text.split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*\s][^*]*\*)/).map((part,i)=>
    part.startsWith('**')?<strong key={i}>{part.slice(2,-2)}</strong>
    :part.startsWith('`')?<code key={i}>{part.slice(1,-1)}</code>
    :part.startsWith('*')&&part.length>2?<em key={i}>{part.slice(1,-1)}</em>
    :<Fragment key={i}>{part}</Fragment>)}</>;
}
export function Blocks({blocks}:{blocks:Block[]}){
  return <>{blocks.map((b,i)=>typeof b==='string'?<p key={i}><Rich text={b}/></p>
    :'code' in b?<pre key={i} className="snippet"><code>{b.code.join('\n')}</code></pre>
    :<div key={i} className="table-scroll"><table className="lab-table prose"><tbody>{b.table.map((row,r)=><tr key={r}>{row.map((cell,c)=>r===0?<th key={c} scope="col">{cell}</th>:<td key={c}>{cell}</td>)}</tr>)}</tbody></table></div>)}</>;
}

// Urutan tampil kartu: dibalik lalu digeser satu, supaya tidak pernah sama dengan jawabannya.
const scramble=(n:number)=>{const back=Array.from({length:n},(_,i)=>n-1-i);return n>2?[...back.slice(1),back[0]]:back};

export function StepView({step,onDone}:{step:Step;onDone:()=>void}){
  const [solved,setSolved]=useState(false),[message,setMessage]=useState('');
  const [choice,setChoice]=useState<number|null>(null),[typed,setTyped]=useState('');
  const [placed,setPlaced]=useState<number[]>([]),[ticked,setTicked]=useState<number[]>([]);
  function finish(text:string){setMessage(text);if(!solved){setSolved(true);onDone()}}
  function pick(i:number){
    if(step.kind!=='choice'||solved)return;
    setChoice(i);
    const o=step.options[i];
    if(o.correct)finish('Tepat. '+o.feedback);else setMessage('Belum. '+o.feedback);
  }
  function place(card:number){
    if(step.kind!=='order'||solved)return;
    const next=[...placed,card];
    setPlaced(next);setMessage('');
    if(next.length<step.cards.length)return;
    if(next.every((c,i)=>c===i))finish('Tepat. '+step.right);else setMessage('Belum. '+step.wrong);
  }
  return <div className="step">
    <h2><Rich text={step.prompt}/></h2>
    {step.visual&&<VisualView visual={step.visual}/>}
    {step.kind==='choice'&&<div className="answer-options">{step.options.map((o,i)=><button key={o.label} disabled={solved&&choice!==i} aria-pressed={choice===i} className={choice===i?(o.correct?'chosen right':'chosen wrong'):''} onClick={()=>pick(i)}>{o.label}</button>)}</div>}
    {step.kind==='number'&&<form className="answer-input" onSubmit={e=>{e.preventDefault();if(sameAnswer(typed,step.answers))finish('Tepat. '+step.right);else setMessage('Belum. '+step.wrong)}}>
      <input aria-label="Jawabanmu" inputMode="text" value={typed} disabled={solved} placeholder="jawabanmu" onChange={e=>setTyped(e.target.value)}/>
      <button className="solid" disabled={solved||!typed.trim()}>Periksa</button>
    </form>}
    {step.kind==='order'&&<>
      <ol className="order-answer">{placed.map(c=><li key={c}><Rich text={step.cards[c]}/></li>)}</ol>
      <div className="answer-options">{scramble(step.cards.length).filter(c=>!placed.includes(c)).map(c=><button key={c} onClick={()=>place(c)}><Rich text={step.cards[c]}/></button>)}</div>
      {!solved&&placed.length>0&&<button className="quiet" onClick={()=>{setPlaced([]);setMessage('')}}>Susun ulang</button>}
    </>}
    {step.kind==='write'&&<>
      <label className="field">Tulisanmu<textarea value={typed} disabled={solved} onChange={e=>setTyped(e.target.value)}/></label>
      {typed.trim().length<40?<p>Tulis dulu minimal satu dua kalimat, baru daftar periksanya terbuka.</p>
        :<fieldset className="checklist"><legend>Bandingkan dengan daftar ini</legend>{step.checklist.map((item,i)=><label key={item}><input type="checkbox" checked={ticked.includes(i)} disabled={solved} onChange={()=>{
          const next=ticked.includes(i)?ticked.filter(t=>t!==i):[...ticked,i];
          setTicked(next);
          if(next.length===step.checklist.length)finish('Semua butir sudah kamu cek sendiri.');
        }}/>{item}</label>)}</fieldset>}
    </>}
    {solved&&step.kind==='choice'&&<div className="burst" aria-hidden="true">{Array.from({length:14},(_,i)=><i key={i} style={{'--a':`${i*26}deg`} as React.CSSProperties}/>)}</div>}
    <p role="status">{message}</p>
  </div>;
}

export function Ask({steps,hints=[],reveal=[],onComplete}:{steps:Step[];hints?:string[];reveal?:Block[];onComplete:()=>void}){
  const [done,setDone]=useState(0),[opened,setOpened]=useState(0);
  const finished=done===steps.length;
  return <section className="ask">
    {steps.slice(0,done+1).map((step,i)=><StepView key={i} step={step} onDone={()=>{setDone(i+1);if(i+1===steps.length)onComplete()}}/>)}
    {hints.length>0&&!finished&&<div className="hints">
      {hints.slice(0,opened).map((h,i)=><p key={i} className="trap"><b>Petunjuk {i+1}.</b> <Rich text={h}/></p>)}
      {opened<hints.length&&<button className="quiet" onClick={()=>setOpened(opened+1)}>Minta petunjuk ({opened}/{hints.length})</button>}
    </div>}
    {finished&&reveal.length>0&&<div className="reveal"><Blocks blocks={reveal}/></div>}
  </section>;
}
