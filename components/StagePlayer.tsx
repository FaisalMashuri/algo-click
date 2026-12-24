'use client';
// Rangka pelajaran bergambar, dipakai semua pelajaran: header, tab bagian, panggung 3D, langkah, dan panel penjelasan.
import {useEffect,useMemo,useRef,useState} from 'react';
import type {Scene} from '../engine/scenes';
import {AppHeader,type Crumb} from './ui';
import {Rich} from './Ask';
import Stage from './Stage';

// Posisi ditulis di URL (#alur/<nomor>) tanpa memenuhi riwayat browser.
export const setStepHash=(index:number)=>history.replaceState(null,'',`#alur/${index+1}`);
export function useStepHash(count:number,onRead:(index:number)=>void){
  const callback=useRef(onRead);callback.current=onRead;
  useEffect(()=>{
    const read=()=>{const k=Number(location.hash.split('/')[1]);callback.current(Number.isInteger(k)&&k>=1&&k<=count?k-1:0)};
    read();window.addEventListener('hashchange',read);return ()=>window.removeEventListener('hashchange',read);
  },[count]);
}

export function Explain({text,calc,box}:{text:string;calc?:string[];box?:{kind:string;text:string}}){
  return <>
    <p><Rich text={text}/></p>
    {calc&&<ul className="calc">{calc.map((row,i)=><li key={row} style={{animationDelay:`${.1+i*.15}s`}}>{row}</li>)}</ul>}
    {box&&<p className="note-box"><small>{box.kind}</small><Rich text={box.text}/></p>}
  </>;
}

// Teks asli soal tetap di layar; penjelasan bahasa Indonesia terbuka per kalimat.
export type ProblemPart={label:string;lines:string[];active:boolean;explained?:{title:string;text:string;box?:{text:string}}};
export function ProblemCard({title,source,intro,parts}:{title:string;source?:{label:string;href:string};intro?:string;parts:ProblemPart[]}){
  return <div className="problem">
    <p className="problem-title"><b>{title}</b>{source&&<a href={source.href} target="_blank" rel="noreferrer">{source.label}</a>}</p>
    {intro&&<p className="explain"><Rich text={intro}/></p>}
    {parts.map(part=><section key={part.label} className={part.active?'active':''}>
      <small>{part.label}</small>
      <p lang="en" className="english">{part.lines.map(line=><span key={line}>{line}</span>)}</p>
      {part.explained&&<div className="explain"><b>{part.explained.title}</b><p><Rich text={part.explained.text}/></p>{part.explained.box&&<p className="note-box"><Rich text={part.explained.box.text}/></p>}</div>}
    </section>)}
  </div>;
}

type Props={
  crumbs:Crumb[];title:string;
  tabs:{name:string;active:boolean;onSelect:()=>void}[];
  caption:string;scene:Scene;legend:React.ReactNode;
  // index dipakai untuk menandai perpindahan langkah; dots adalah langkah di bagian yang sedang dibuka
  index:number;dots:{count:number;current:number;onSelect:(i:number)=>void};
  words:number;blocked?:boolean;
  onBack?:()=>void;onNext?:()=>void;onRestart:()=>void;
  playing:boolean;onPlaying:(playing:boolean)=>void;
  children:React.ReactNode;
};

export default function StagePlayer({crumbs,title,tabs,caption,scene,legend,index,dots,words,blocked=false,onBack,onNext,onRestart,playing,onPlaying,children}:Props){
  const [still,setStill]=useState(false),[reduced,setReduced]=useState(false),[replay,setReplay]=useState(0);
  const side=useRef<HTMLElement>(null);
  // Jeda putar otomatis ditetapkan di sini, bukan dipilih peserta: 1–2 detik menurut panjang teks.
  const duration=Math.min(2000,Math.max(1000,words*35));
  // Salinan baru membuat panggung menyusun ulang adegan untuk tombol "Ulangi animasi".
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const shown=useMemo(()=>({...scene}),[scene,replay]);
  const next=useRef(onNext);next.current=onNext;

  useEffect(()=>{
    const media=matchMedia('(prefers-reduced-motion: reduce)');
    setStill(media.matches);setReduced(media.matches);
  },[]);
  const canNext=!!onNext;
  useEffect(()=>{
    if(!playing||blocked)return;
    if(!canNext){onPlaying(false);return}
    const timer=setTimeout(()=>next.current?.(),duration);
    return ()=>clearTimeout(timer);
  },[playing,blocked,canNext,index,duration,onPlaying]);
  useEffect(()=>{
    function key(e:KeyboardEvent){
      if(e.altKey||e.ctrlKey||e.metaKey||(e.target instanceof Element&&e.target.closest('input,select,textarea')))return;
      const action=e.key==='ArrowRight'?(blocked?undefined:onNext):e.key==='ArrowLeft'?onBack:undefined;
      if(action){e.preventDefault();onPlaying(false);action()}
    }
    window.addEventListener('keydown',key);return ()=>window.removeEventListener('keydown',key);
  });
  useEffect(()=>{
    // Geser hanya panel samping, supaya halaman di HP tidak ikut melompat.
    const panel=side.current, newest=panel?.querySelector<HTMLElement>('.problem section.active, .scene-words article:last-child');
    if(!panel||panel.scrollHeight<=panel.clientHeight)return;
    const top=newest?newest.getBoundingClientRect().top-panel.getBoundingClientRect().top+panel.scrollTop-8:0;
    panel.scrollTo({top,behavior:still?'auto':'smooth'});
  },[index,still]);
  const stop=(action?:()=>void)=>()=>{onPlaying(false);action?.()};

  return <div className="walkthrough">
    <AppHeader crumbs={crumbs} title={title}/>
    <div className="walk-head">
      <nav className="part-nav" aria-label="Bagian alur">{tabs.map(tab=><button key={tab.name} aria-current={tab.active?'step':undefined} onClick={stop(tab.onSelect)}>{tab.name}</button>)}</nav>
    </div>
    <div className="walk-body">
      <main className="walk-main">
        <p className="caption" key={caption}>{caption}</p>
        <Stage scene={shown} still={still} label={`Panggung 3D: ${caption}`}/>
        <div className="legend">{legend}{reduced&&<button onClick={()=>setStill(!still)}>{still?'Nyalakan animasi':'Matikan animasi'}</button>}</div>
        <div className="play-bar">{playing&&!blocked&&<i key={index} style={{animationDuration:duration+'ms'}}/>}</div>
        <div className="rail" aria-label={`Langkah ${dots.current+1} dari ${dots.count}`}>{Array.from({length:dots.count},(_,i)=><button key={i} aria-label={`Langkah ${i+1}`} aria-current={i===dots.current?'step':undefined} className={i<dots.current?'done':''} onClick={stop(()=>dots.onSelect(i))}>{i+1}</button>)}</div>
        <div className="walk-controls-bar">
          <button disabled={!onBack} onClick={stop(onBack)}>← Mundur</button>
          <button className="go" disabled={!onNext||blocked} onClick={stop(onNext)}>{onNext?'Lanjut →':'Selesai'}</button>
          <button onClick={()=>{if(!onNext)onRestart();onPlaying(!playing)}}>{playing?'⏸ Jeda':'▶ Putar otomatis'}</button>
          <button onClick={()=>setReplay(replay+1)}>↺ Ulangi animasi</button>
        </div>
      </main>
      <aside className="walk-side" ref={side}>{children}</aside>
    </div>
  </div>;
}
