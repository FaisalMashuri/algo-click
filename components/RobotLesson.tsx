'use client';
import {useMemo,useState} from 'react';
import Link from 'next/link';
import {commandNames,levels,shortest,type Command} from '../engine/robot';
import {frames,parts,runFrames} from '../engine/robot-story';
import {robotScene} from '../engine/robot-scene';
import {choice,no,yes} from '../content/two-sum/shared';
import {Ask} from './Ask';
import StagePlayer,{Explain,ProblemCard,setStepHash,useStepHash} from './StagePlayer';

const statement=[
  {mark:'given',label:'Diberikan',lines:['A robot stands on a grid, facing east.','It understands only three instructions: MOVE, TURN_LEFT and TURN_RIGHT.','Some cells are blocked by walls.']},
  {mark:'asked',label:'Diminta',lines:['Write a sequence of instructions that brings the robot to the flag.']},
  {mark:'rules',label:'Aturan',lines:['The robot stops if it is told to move into a wall or off the grid.']},
] as const;

const check=[choice('Robot menghadap utara lalu menerima TURN_RIGHT. Apa yang terjadi?',[
  no('Pindah satu petak ke timur','TURN hanya memutar badan. Untuk pindah perlu MOVE.'),
  yes('Menghadap timur, tetap di petak yang sama','Satu instruksi, satu arti yang pasti.'),
  no('Menghadap barat','Dari utara, kanan adalah timur.'),
  no('Tergantung tujuan robotnya','Robot tidak tahu tujuanmu. Arti instruksinya selalu sama.')])];

const PRACTICE='5. Giliranmu', MAX=30;
type Practice={level:number;program:Command[];ran:boolean};

export default function RobotLesson(){
  const [at,setAt]=useState(0),[playing,setPlaying]=useState(false),[practice,setPractice]=useState<Practice|null>(null),[solved,setSolved]=useState(false);
  const level=practice?levels[practice.level]:null;
  const list=useMemo(()=>{
    if(!practice)return frames;
    const all=runFrames(levels[practice.level],practice.program,0);
    return practice.ran?all:all.slice(0,1);
  },[practice]);
  const last=list.length-1, index=Math.min(at,last), frame=list[index];
  const turned=solved&&frame.part===4&&!practice;
  const state=useMemo(()=>turned?{...frame.state,dir:1 as const}:frame.state,[frame,turned]);
  const scene=useMemo(()=>robotScene(frame.level,state,{bad:frame.bad&&!!practice||frame.bad&&frame.part===1,visited:practice||frame.part===2?list.filter(f=>f.part===frame.part).slice(0,list.filter(f=>f.part===frame.part).indexOf(frame)).map(f=>f.state):[]}),[frame,state,list,practice]);
  const checkAt=frames.length-1;

  useStepHash(frames.length,k=>{setPractice(null);setAt(k)});
  function go(k:number){const next=Math.max(0,Math.min(last,k));setAt(next);if(!practice)setStepHash(next)}
  function openPart(i:number){setPractice(null);setPlaying(false);const k=frames.findIndex(f=>f.part===i);setAt(k);setStepHash(k)}
  function openPractice(n=practice?.level??0){setPractice({level:n,program:[],ran:false});setAt(0);setPlaying(false)}
  function edit(program:Command[]){if(practice){setPractice({...practice,program,ran:false});setAt(0);setPlaying(false)}}
  function execute(){if(practice?.program.length){setPractice({...practice,ran:true});setAt(0);setPlaying(true)}}

  const inPart=practice?list:list.filter(f=>f.part===frame.part), step=inPart.indexOf(frame);
  const walking=!!practice||frame.part===2;
  const stack=walking?[frame]:inPart.slice(0,step+1).filter(f=>f.part!==0);
  // Sesudah "Ukur" urutannya ke latihan dulu, baru cek.
  const toPractice=!practice&&index===checkAt-1;
  const onNext=toPractice?()=>openPractice(0):index<last?()=>go(index+1):undefined;
  const program=practice?practice.program:frame.program;
  const finished=!!practice&&practice.ran&&index===last;
  const best=level?shortest(level)!.length:0;

  const tabs=[...parts.slice(0,4).map((name,i)=>({name:`${i+1}. ${name}`,active:!practice&&frame.part===i,onSelect:()=>openPart(i)})),
    {name:PRACTICE,active:!!practice,onSelect:()=>openPractice()},
    {name:`6. ${parts[4]}`,active:!practice&&frame.part===4,onSelect:()=>openPart(4)}];

  return <StagePlayer crumbs={[{label:'Roadmap',href:'/learn'},{label:'Computational Thinking',href:'/learn/00-computational-thinking'}]} title="Robot on a Grid"
    tabs={tabs} caption={practice&&!practice.ran?`Level ${practice.level+1}: ${level!.name}`:frame.title} scene={scene} index={index}
    words={(frame.title+' '+frame.text).split(/\s+/).length}
    legend={<><span><i className="now"/>robot (hitam = hidung)</span><span><i className="hit"/>bendera</span><span><i className="wall"/>dinding</span></>}
    dots={{count:inPart.length,current:step,onSelect:i=>go(list.indexOf(inPart[i]))}}
    onBack={index?()=>go(index-1):undefined} onNext={onNext} onRestart={()=>go(0)} playing={playing} onPlaying={setPlaying}>
    {practice&&<div className="own-form">
      <div role="group" aria-label="Level">{levels.map((l,i)=><button key={l.name} aria-pressed={practice.level===i} onClick={()=>openPractice(i)}>{i+1}. {l.name}</button>)}</div>
      <div role="group" aria-label="Tambah instruksi">{(Object.keys(commandNames) as Command[]).map(c=><button key={c} className="command" disabled={practice.program.length>=MAX} onClick={()=>edit([...practice.program,c])}>{commandNames[c]}<small>{c}</small></button>)}</div>
      <div><button disabled={!practice.program.length} onClick={()=>edit(practice.program.slice(0,-1))}>Hapus terakhir</button><button disabled={!practice.program.length} onClick={()=>edit([])}>Kosongkan</button><button className="go" disabled={!practice.program.length} onClick={execute}>Jalankan</button></div>
    </div>}
    <p className="narration-count">{practice?'Giliranmu':parts[frame.part]} · langkah {step+1} dari {inPart.length}</p>
    <div className="scene-words" aria-live="polite">
      {!practice&&frame.part===0?<ProblemCard title="NV-0001 · Robot on a Grid" intro={frame.mark?undefined:frame.text}
        parts={statement.map(part=>{const first=frames.findIndex(f=>f.mark===part.mark);return {label:part.label,lines:[...part.lines],active:frame.mark===part.mark,explained:index>=first?frames[first]:undefined}})}/>
      :practice&&!practice.ran?<p>Susun instruksi dengan tombol di atas, lalu tekan <strong>Jalankan</strong>. Kalau gagal, lihat di baris mana robot berhenti, perbaiki, dan coba lagi.</p>
      :stack.map(f=><article key={(practice?'p-':'')+list.indexOf(f)} className={f===frame?'':'earlier'}>
        {stack.length>1&&<h2>{f.title}</h2>}<Explain text={f.text} calc={f.calc} box={f.box}/>
      </article>)}
      {finished&&frame.line!==undefined&&!frame.bad&&<p className="verdict">{practice.program.length>frame.line?'Instruksi sesudah tiba tidak dijalankan. ':''}{frame.line===best?`Ini sudah yang terpendek: ${best} instruksi.`:`Kamu pakai ${frame.line}; yang terpendek ${best}. Coba hemat lagi.`}</p>}
    </div>
    {program&&<ol className="program" aria-label="Daftar instruksi">{program.map((row,i)=><li key={i} className={frame.line===i+1&&(!practice||practice.ran)?frame.bad?'bad':'hi':''}>{row}</li>)}{!program.length&&<li className="empty">belum ada instruksi</li>}</ol>}
    {finished&&!frame.bad&&<button className="go" onClick={()=>practice.level<levels.length-1?openPractice(practice.level+1):openPart(4)}>{practice.level<levels.length-1?'Level berikutnya →':'Lanjut ke cek →'}</button>}
    {!practice&&index===checkAt&&<><Ask steps={check} onComplete={()=>setSolved(true)}/><Link className="button" href="/learn/00-computational-thinking">Kembali ke Module 00 →</Link></>}
  </StagePlayer>;
}
