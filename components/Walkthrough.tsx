'use client';
import {useMemo,useState} from 'react';
import Link from 'next/link';
import {bruteChecks,bruteFrames,frames,goal,mapFrames,mapLookups,parts,shelf,type Frame} from '../engine/story';
import {sceneFor} from '../engine/scenes';
import {readInput} from '../engine/experiments';
import {bruteCode,mapCode} from '../engine/trace';
import {choice,no,yes} from '../content/two-sum/shared';
import {Ask} from './Ask';
import StagePlayer,{Explain,ProblemCard,setStepHash,useStepHash} from './StagePlayer';

// Teks asli soal (LeetCode #1) ditampilkan apa adanya; penjelasan bahasa Indonesia menyusul per kalimat.
const statement:{mark:NonNullable<Frame['mark']>;label:string;lines:string[]}[]=[
  {mark:'given',label:'Diberikan',lines:['Given an array of integers nums and an integer target,']},
  {mark:'asked',label:'Dicari',lines:['return indices of the two numbers such that they add up to target.']},
  {mark:'rules',label:'Aturan',lines:['You may assume that each input would have exactly one solution, and you may not use the same element twice.','You can return the answer in any order.']},
  {mark:'example',label:'Contoh',lines:['Input: nums = [2,7,11,15], target = 9','Output: [0,1]','Explanation: Because nums[0] + nums[1] == 9, we return [0, 1].']},
];

function Problem({index}:{index:number}){
  const current=frames[index];
  return <ProblemCard title="1. Two Sum" source={{label:'soal asli di LeetCode ↗',href:'https://leetcode.com/problems/two-sum/'}} intro={current.mark?undefined:current.text}
    parts={statement.map(part=>{const at=frames.findIndex(f=>f.mark===part.mark);return {label:part.label,lines:part.lines,active:current.mark===part.mark,explained:index>=at?frames[at]:undefined}})}/>;
}

const check=[choice('Voucher 100, kamu memegang barang 35. Apa yang kamu tanyakan ke catatan?',[
  no('“Barang mana yang paling mahal?”','Harga termahal tidak menentukan pasangannya.'),
  yes('“65 pernah lewat? Di rak mana?”','100 − 35 = 65. Satu pertanyaan, tanpa menyisir rak.'),
  no('“35 pernah lewat?”','Itu mencari kembarannya, bukan pasangannya.')])];

type Own={numbers:number[];target:number;method:'brute'|'map'};
const presets:[name:string,numbers:number[],target:number][]=[
  ['Rak pelajaran',shelf,goal],['Harga kembar',[50,50],100],['Barang tunggal tak boleh dua kali',[50,20,90],100],['Tanpa pasangan',[10,20,40,50],100],
];

export default function Walkthrough(){
  const [at,setAt]=useState(0),[playing,setPlaying]=useState(false);
  const [own,setOwn]=useState<Own|null>(null),[guess,setGuess]=useState(false),[answers,setAnswers]=useState<Record<number,boolean>>({});
  const [numbersText,setNumbersText]=useState(shelf.join(', ')),[targetText,setTargetText]=useState(String(goal)),[method,setMethod]=useState<Own['method']>('brute'),[error,setError]=useState('');

  const list=useMemo(()=>own?(own.method==='brute'?bruteFrames(own.numbers,own.target,parts.length):mapFrames(own.numbers,own.target,parts.length)):frames,[own]);
  const last=list.length-1, index=Math.min(at,last), frame=list[index];
  const pending=!!own&&guess&&!!frame.check&&answers[index]===undefined;
  const title=pending?frame.check!.hidden:frame.title;
  const scene=useMemo(()=>sceneFor(frame,{numbers:own?.numbers,target:own?.target,hidden:pending,checks:bruteChecks,lookups:mapLookups}),
    [frame,own,pending]);
  useStepHash(frames.length,k=>{setOwn(null);setAt(k)});
  function go(k:number){const next=Math.max(0,Math.min(last,k));setAt(next);if(!own)setStepHash(next)}

  function run(numbers:number[],target:number,how:Own['method']){
    setOwn({numbers,target,method:how});setMethod(how);setNumbersText(numbers.join(', '));setTargetText(String(target));
    setAnswers({});setError('');setAt(0);setPlaying(false);
  }
  function submit(e:React.FormEvent){
    e.preventDefault();
    try{
      const input=readInput(numbersText,targetText);
      if(input.numbers.length>8)throw new Error('Maksimal 8 angka supaya muat di panggung.');
      run(input.numbers,input.target,method);
    }catch(problem){setError(problem instanceof Error?problem.message:'Angka belum bisa dibaca.')}
  }
  function openPart(i:number){setOwn(null);setAnswers({});setPlaying(false);const k=frames.findIndex(f=>f.part===i);setAt(k);setStepHash(k)}

  const inPart=own?list:list.filter(f=>f.part===frame.part), step=inPart.indexOf(frame);
  const code=frame.code?.of==='map'?mapCode:bruteCode;
  const running=!!own||frame.part===1||frame.part===5;
  const stack=running?[frame]:inPart.slice(0,step+1).filter(f=>f.view!=='statement');
  return <StagePlayer
    crumbs={[{label:'Roadmap',href:'/learn'},{label:'Searching & Hashing',href:'/learn/03-searching-hashing'}]} title="Two Sum dan kompleksitasnya"
    tabs={[...parts.map((name,i)=>({name:`${i+1}. ${name}`,active:!own&&i===frame.part,onSelect:()=>openPart(i)})),{name:'✎ Pakai angkamu',active:!!own,onSelect:()=>run(shelf,goal,method)}]}
    caption={title} scene={scene} index={index} blocked={pending}
    words={(frame.title+' '+frame.text+' '+(frame.calc?.join(' ')??'')).split(/\s+/).length}
    legend={<><span><i className="now"/>sedang dicek</span><span><i className="hit"/>cocok</span><span><i className="pointer"/>penunjuk</span></>}
    dots={{count:inPart.length,current:step,onSelect:i=>go(list.indexOf(inPart[i]))}}
    onBack={index?()=>go(index-1):undefined} onNext={index<last?()=>go(index+1):undefined} onRestart={()=>go(0)}
    playing={playing} onPlaying={setPlaying}>
        {own&&<form className="own-form" onSubmit={submit}>
          <label>Harga barang (2–8, pisahkan koma)<input value={numbersText} onChange={e=>setNumbersText(e.target.value)} autoComplete="off"/></label>
          <label>Voucher<input value={targetText} onChange={e=>setTargetText(e.target.value)} autoComplete="off"/></label>
          <div role="group" aria-label="Cara">{([['brute','Coba semua'],['map','Pakai catatan']] as const).map(([id,name])=><button type="button" key={id} aria-pressed={own.method===id} onClick={()=>run(own.numbers,own.target,id)}>{name}</button>)}</div>
          <button className="go">Jalankan</button>
          {error&&<p role="alert">{error}</p>}
          <div className="presets">{presets.map(([name,numbers,target])=><button type="button" key={name} onClick={()=>run(numbers,target,method)}>{name}</button>)}</div>
          <label className="guess-toggle"><input type="checkbox" checked={guess} onChange={e=>{setGuess(e.target.checked);setAnswers({})}}/>Tebak dulu sebelum hasil dibuka</label>
        </form>}
        <p className="narration-count">{own?'Angkamu':parts[frame.part]} · langkah {step+1} dari {inPart.length}</p>
        <div className="scene-words" aria-live="polite">
          {frame.view==='statement'&&!own?<Problem index={index}/>
          :pending?<div className="guess"><h2>{frame.check!.question}</h2><button onClick={()=>setAnswers({...answers,[index]:true})}>Ya</button><button onClick={()=>setAnswers({...answers,[index]:false})}>Tidak</button></div>
          :<>
            {own&&guess&&frame.check&&<p className="verdict">{answers[index]===frame.check.answer?'Tebakanmu benar.':'Tebakanmu meleset.'}</p>}
            {stack.map(f=><article key={(own?'own-':'')+list.indexOf(f)} className={f===frame?'':'earlier'}>
              {stack.length>1&&<h2>{f.title}</h2>}
              <Explain text={f.text} calc={f.calc} box={f.box}/>
            </article>)}
          </>}
        </div>
        {frame.counter&&<p className="hud">{frame.counter.map(c=><span key={c.label}>{c.label}<b key={c.value}>{c.value}</b></span>)}</p>}
        {frame.code&&<pre className="walk-code" tabIndex={0} aria-label="Kode Go">{code.map((row,i)=><span key={i} className={frame.code!.line===i+1?'hi':''}>{row}</span>)}</pre>}
        {!own&&index===last&&<><Ask steps={check} onComplete={()=>setPlaying(false)}/><Link className="button" href="/learn/03-searching-hashing">Lihat soal berikutnya di modul ini →</Link></>}
  </StagePlayer>;
}
