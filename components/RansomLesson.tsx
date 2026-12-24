'use client';
import {useMemo,useState} from 'react';
import Link from 'next/link';
import {readWords,type Method} from '../engine/anagram';
import {codes,type Pair} from '../engine/ransom';
import {bruteFrames,countFrames,frames,pair as lessonPair,parts,type RansomFrame} from '../engine/ransom-story';
import {ransomScene} from '../engine/ransom-scene';
import {choice,no,yes} from '../content/two-sum/shared';
import {Ask} from './Ask';
import StagePlayer,{Explain,ProblemCard,setStepHash,useStepHash} from './StagePlayer';

// Teks asli soal (LeetCode #383) ditampilkan apa adanya; penjelasan bahasa Indonesia menyusul per kalimat.
const statement:{mark:NonNullable<RansomFrame['mark']>;label:string;lines:string[]}[]=[
  {mark:'given',label:'Diberikan',lines:['Given two strings ransomNote and magazine,']},
  {mark:'yes',label:'Dicari',lines:['return true if ransomNote can be constructed by using the letters from magazine and false otherwise.']},
  {mark:'rules',label:'Aturan',lines:['Each letter in magazine can only be used once in ransomNote.']},
  {mark:'example',label:'Contoh',lines:['Input: ransomNote = "aa", magazine = "aab"','Output: true']},
];

const check=[choice('Urutannya terbalik: stok dihitung dari surat, lalu dikurangi huruf majalah. Apa jawabannya untuk surat "aku" dan majalah "kuaci"?',[
  no('true, sama saja','Jalankan majalahnya: k, u, a masih ada stoknya. Lalu huruf berikutnya apa?'),
  yes('false, padahal seharusnya true','Huruf c dari majalah tidak ada di surat, jadi stoknya nol dan kode menjawab false. Huruf sisa dianggap kesalahan, padahal boleh.'),
  no('Tergantung urutan huruf majalahnya','Diacak bagaimana pun, majalahnya tetap punya huruf yang tidak dibutuhkan surat.')])];

type Own={pair:Pair;method:Method};
const presets:[name:string,pair:Pair][]=[
  ['Surat pelajaran',lessonPair],['Banyak sisa',['aku','kuaci']],['Kurang satu huruf',['aa','ab']],['u cuma satu',['kuku','kakatua']],['Surat lebih panjang',['alam','ala']],
];

export default function RansomLesson(){
  const [at,setAt]=useState(0),[playing,setPlaying]=useState(false);
  const [own,setOwn]=useState<Own|null>(null),[guess,setGuess]=useState(false),[answers,setAnswers]=useState<Record<number,boolean>>({});
  const [textNote,setTextNote]=useState(lessonPair[0]),[textMagazine,setTextMagazine]=useState(lessonPair[1]),[method,setMethod]=useState<Method>('count'),[error,setError]=useState('');

  const list=useMemo(()=>own?(own.method==='brute'?bruteFrames:countFrames)(own.pair,parts.length):frames,[own]);
  const last=list.length-1, index=Math.min(at,last), frame=list[index];
  const pending=!!own&&guess&&!!frame.check&&answers[index]===undefined;
  const scene=useMemo(()=>ransomScene(frame,pending),[frame,pending]);
  useStepHash(frames.length,k=>{setOwn(null);setAt(k)});
  function go(k:number){const next=Math.max(0,Math.min(last,k));setAt(next);if(!own)setStepHash(next)}

  function run(pair:Pair,how:Method){
    setOwn({pair,method:how});setMethod(how);setTextNote(pair[0]);setTextMagazine(pair[1]);
    setAnswers({});setError('');setAt(0);setPlaying(false);
  }
  function submit(e:React.FormEvent){
    e.preventDefault();
    try{run(readWords(textNote,textMagazine),method)}catch(problem){setError(problem instanceof Error?problem.message:'Kata belum bisa dibaca.')}
  }
  function openPart(i:number){setOwn(null);setAnswers({});setPlaying(false);const k=frames.findIndex(f=>f.part===i);setAt(k);setStepHash(k)}

  const inPart=own?list:list.filter(f=>f.part===frame.part), step=inPart.indexOf(frame);
  const running=!!own||frame.part===1||frame.part===4;
  const stack=running?[frame]:inPart.slice(0,step+1).filter(f=>f.view!=='statement');
  return <StagePlayer
    crumbs={[{label:'Roadmap',href:'/learn'},{label:'Searching & Hashing',href:'/learn/03-searching-hashing'}]} title="Ransom Note"
    tabs={[...parts.map((name,i)=>({name:`${i+1}. ${name}`,active:!own&&i===frame.part,onSelect:()=>openPart(i)})),{name:'✎ Pakai katamu',active:!!own,onSelect:()=>run(lessonPair,method)}]}
    caption={pending?frame.check!.hidden:frame.title} scene={scene} index={index} blocked={pending}
    words={(frame.title+' '+frame.text+' '+(frame.calc?.join(' ')??'')).split(/\s+/).length}
    legend={<><span><i className="now"/>sedang dicek</span><span><i className="hit"/>terpakai</span><span><i className="pointer"/>penunjuk</span></>}
    dots={{count:inPart.length,current:step,onSelect:i=>go(list.indexOf(inPart[i]))}}
    onBack={index?()=>go(index-1):undefined} onNext={index<last?()=>go(index+1):undefined} onRestart={()=>go(0)}
    playing={playing} onPlaying={setPlaying}>
    {own&&<form className="own-form" onSubmit={submit}>
      <label>Surat, ransomNote (1–7 huruf)<input value={textNote} onChange={e=>setTextNote(e.target.value)} autoComplete="off" autoCapitalize="none" spellCheck={false}/></label>
      <label>Majalah, magazine<input value={textMagazine} onChange={e=>setTextMagazine(e.target.value)} autoComplete="off" autoCapitalize="none" spellCheck={false}/></label>
      <div role="group" aria-label="Cara">{([['brute','Cari satu-satu'],['count','Hitung stok']] as const).map(([id,name])=><button type="button" key={id} aria-pressed={own.method===id} onClick={()=>run(own.pair,id)}>{name}</button>)}</div>
      <button className="go">Jalankan</button>
      {error&&<p role="alert">{error}</p>}
      <div className="presets">{presets.map(([name,pair])=><button type="button" key={name} onClick={()=>run(pair,method)}>{name}</button>)}</div>
      <label className="guess-toggle"><input type="checkbox" checked={guess} onChange={e=>{setGuess(e.target.checked);setAnswers({})}}/>Tebak dulu sebelum hasil dibuka</label>
    </form>}
    <p className="narration-count">{own?'Katamu':parts[frame.part]} · langkah {step+1} dari {inPart.length}</p>
    <div className="scene-words" aria-live="polite">
      {frame.view==='statement'?<ProblemCard title="383. Ransom Note" source={{label:'soal asli di LeetCode ↗',href:'https://leetcode.com/problems/ransom-note/'}} intro={frame.mark?undefined:frame.text}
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
    {!own&&index===last&&<><Ask steps={check} onComplete={()=>setPlaying(false)}/><Link className="button" href="/learn/search-lookup/intersection-of-two-arrays">Lanjut ke Intersection of Two Arrays →</Link></>}
  </StagePlayer>;
}
