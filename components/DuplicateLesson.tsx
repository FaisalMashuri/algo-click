'use client';
import {useMemo,useState} from 'react';
import Link from 'next/link';
import {codes,readNumbers,type Method} from '../engine/duplicate';
import {bruteFrames,frames,parts,queue,setFrames,type DupFrame} from '../engine/duplicate-story';
import {duplicateScene} from '../engine/duplicate-scene';
import {choice,no,yes} from '../content/two-sum/shared';
import {Ask} from './Ask';
import StagePlayer,{Explain,ProblemCard,setStepHash,useStepHash} from './StagePlayer';

// Teks asli soal (LeetCode #217) ditampilkan apa adanya; penjelasan bahasa Indonesia menyusul per kalimat.
const statement:{mark:NonNullable<DupFrame['mark']>;label:string;lines:string[]}[]=[
  {mark:'given',label:'Diberikan',lines:['Given an integer array nums,']},
  {mark:'yes',label:'Dicari',lines:['return true if any value appears at least twice in the array,']},
  {mark:'no',label:'Kalau tidak',lines:['and return false if every element is distinct.']},
  {mark:'example',label:'Contoh',lines:['Input: nums = [1,2,3,1]','Output: true','Explanation: The element 1 occurs at the indices 0 and 3.']},
];

const check=[choice('Penjaga baru membalik urutannya: nomor dicatat dulu, baru dicek. Apa yang terjadi?',[
  no('Hasilnya sama saja','Coba dengan satu orang saja di antrean: dicatat, lalu dicek. Apa yang ditemukan?'),
  yes('Selalu true, walau semua tiket berbeda','Tiket pertama langsung menemukan dirinya sendiri di catatan. Karena itu cek harus lebih dulu.'),
  no('Selalu false','Yang dicek justru baru saja ditulis, jadi pasti ditemukan.'),
  no('Benar, tapi lebih lambat','Jumlah kerjanya mirip. Yang rusak adalah jawabannya.')])];

type Own={numbers:number[];method:Method};
const presets:[name:string,numbers:number[]][]=[
  ['Antrean pelajaran',queue],['Kembar di depan',[7,7,3,9]],['Semua berbeda',[41,18,27,35,52]],['Satu orang',[7]],['Minus bukan kembaran',[-5,5,0]],
];

export default function DuplicateLesson(){
  const [at,setAt]=useState(0),[playing,setPlaying]=useState(false);
  const [own,setOwn]=useState<Own|null>(null),[guess,setGuess]=useState(false),[answers,setAnswers]=useState<Record<number,boolean>>({});
  const [text,setText]=useState(queue.join(', ')),[method,setMethod]=useState<Method>('set'),[error,setError]=useState('');

  const list=useMemo(()=>own?(own.method==='brute'?bruteFrames:setFrames)(own.numbers,parts.length):frames,[own]);
  const last=list.length-1, index=Math.min(at,last), frame=list[index];
  const pending=!!own&&guess&&!!frame.check&&answers[index]===undefined;
  const scene=useMemo(()=>duplicateScene(frame,{numbers:own?.numbers,hidden:pending}),[frame,own,pending]);
  useStepHash(frames.length,k=>{setOwn(null);setAt(k)});
  function go(k:number){const next=Math.max(0,Math.min(last,k));setAt(next);if(!own)setStepHash(next)}

  function run(numbers:number[],how:Method){
    setOwn({numbers,method:how});setMethod(how);setText(numbers.join(', '));
    setAnswers({});setError('');setAt(0);setPlaying(false);
  }
  function submit(e:React.FormEvent){
    e.preventDefault();
    try{run(readNumbers(text),method)}catch(problem){setError(problem instanceof Error?problem.message:'Angka belum bisa dibaca.')}
  }
  function openPart(i:number){setOwn(null);setAnswers({});setPlaying(false);const k=frames.findIndex(f=>f.part===i);setAt(k);setStepHash(k)}

  const inPart=own?list:list.filter(f=>f.part===frame.part), step=inPart.indexOf(frame);
  const running=!!own||frame.part===1||frame.part===4;
  const stack=running?[frame]:inPart.slice(0,step+1).filter(f=>f.view!=='statement');
  return <StagePlayer
    crumbs={[{label:'Roadmap',href:'/learn'},{label:'Searching & Hashing',href:'/learn/03-searching-hashing'}]} title="Contains Duplicate"
    tabs={[...parts.map((name,i)=>({name:`${i+1}. ${name}`,active:!own&&i===frame.part,onSelect:()=>openPart(i)})),{name:'✎ Pakai angkamu',active:!!own,onSelect:()=>run(queue,method)}]}
    caption={pending?frame.check!.hidden:frame.title} scene={scene} index={index} blocked={pending}
    words={(frame.title+' '+frame.text+' '+(frame.calc?.join(' ')??'')).split(/\s+/).length}
    legend={<><span><i className="now"/>sedang dicek</span><span><i className="hit"/>kembar</span><span><i className="pointer"/>penunjuk</span></>}
    dots={{count:inPart.length,current:step,onSelect:i=>go(list.indexOf(inPart[i]))}}
    onBack={index?()=>go(index-1):undefined} onNext={index<last?()=>go(index+1):undefined} onRestart={()=>go(0)}
    playing={playing} onPlaying={setPlaying}>
    {own&&<form className="own-form" onSubmit={submit}>
      <label>Nomor tiket (1–8, pisahkan koma)<input value={text} onChange={e=>setText(e.target.value)} autoComplete="off"/></label>
      <div role="group" aria-label="Cara">{([['brute','Bandingkan semua'],['set','Pakai catatan']] as const).map(([id,name])=><button type="button" key={id} aria-pressed={own.method===id} onClick={()=>run(own.numbers,id)}>{name}</button>)}</div>
      <button className="go">Jalankan</button>
      {error&&<p role="alert">{error}</p>}
      <div className="presets">{presets.map(([name,numbers])=><button type="button" key={name} onClick={()=>run(numbers,method)}>{name}</button>)}</div>
      <label className="guess-toggle"><input type="checkbox" checked={guess} onChange={e=>{setGuess(e.target.checked);setAnswers({})}}/>Tebak dulu sebelum hasil dibuka</label>
    </form>}
    <p className="narration-count">{own?'Angkamu':parts[frame.part]} · langkah {step+1} dari {inPart.length}</p>
    <div className="scene-words" aria-live="polite">
      {frame.view==='statement'?<ProblemCard title="217. Contains Duplicate" source={{label:'soal asli di LeetCode ↗',href:'https://leetcode.com/problems/contains-duplicate/'}} intro={frame.mark?undefined:frame.text}
        parts={statement.map(part=>{const first=frames.findIndex(f=>f.mark===part.mark);return {label:part.label,lines:part.lines,active:frame.mark===part.mark,explained:index>=first?frames[first]:undefined}})}/>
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
    {frame.code&&<pre className="walk-code" tabIndex={0} aria-label="Kode Go">{codes[frame.code.of].map((row,i)=><span key={i} className={frame.code!.line===i+1?'hi':''}>{row}</span>)}</pre>}
    {!own&&index===last&&<><Ask steps={check} onComplete={()=>setPlaying(false)}/><Link className="button" href="/learn/search-lookup/two-sum">Lanjut ke Two Sum →</Link></>}
  </StagePlayer>;
}
