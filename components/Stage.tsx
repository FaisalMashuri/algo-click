'use client';
import {useEffect,useRef,useState} from 'react';
import type {Scene} from '../engine/scenes';

export default function Stage({scene,still,label}:{scene:Scene;still:boolean;label:string}){
  const host=useRef<HTMLDivElement>(null),labels=useRef<HTMLDivElement>(null);
  const engine=useRef<{set:(s:Scene,still:boolean)=>void;dispose:()=>void}|null>(null);
  const [status,setStatus]=useState<'loading'|'ready'|'failed'>('loading');
  useEffect(()=>{
    let cancelled=false;
    // three.js dimuat belakangan supaya teks pelajaran tampil lebih dulu.
    Promise.all([import('./stage3d'),document.fonts.load('700 100px Lexend').catch(()=>[])]).then(([m])=>{
      if(cancelled||!host.current||!labels.current)return;
      engine.current=m.createStage(host.current,labels.current);setStatus('ready');
    }).catch(()=>{if(!cancelled)setStatus('failed')});
    return ()=>{cancelled=true;engine.current?.dispose();engine.current=null};
  },[]);
  useEffect(()=>{engine.current?.set(scene,still)},[scene,still,status]);
  return <div className="stage3d" ref={host} role="img" aria-label={label}>
    {status!=='ready'&&<p className="stage-note">{status==='loading'?'Menyiapkan panggung 3D…':'Browser ini tidak bisa menampilkan 3D. Penjelasan di samping tetap bisa dibaca.'}</p>}
    <div className="stage-labels" ref={labels} aria-hidden="true"/>
  </div>;
}
