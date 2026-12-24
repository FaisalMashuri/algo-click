'use client';
import {useMemo,useState} from 'react';
import Link from 'next/link';
import {codes,readWords,type Method,type Words} from '../engine/anagram';
import {bruteFrames,countFrames,frames,parts,words,type AnagramFrame} from '../engine/anagram-story';
import {anagramScene} from '../engine/anagram-scene';
import {choice,no,yes} from '../content/two-sum/shared';
import {Ask} from './Ask';
import StagePlayer,{Explain,ProblemCard,setStepHash,useStepHash} from './StagePlayer';

// Teks asli soal (LeetCode #242) ditampilkan apa adanya; penjelasan bahasa Indonesia menyusul per kalimat.
const statement:{mark:NonNullable<AnagramFrame['mark']>;label:string;lines:string[]}[]=[
  {mark:'given',label:'Diberikan',lines:['Given two strings s and t,']},
  {mark:'yes',label:'Dicari',lines:['return true if t is an anagram of s,']},
  {mark:'no',label:'Kalau tidak',lines:['and false otherwise.']},
  {mark:'rules',label:'Batasan',lines:['s and t consist of lowercase English letters.']},
  {mark:'example',label:'Contoh',lines:['Input: s = "anagram", t = "nagaram"','Output: true']},
];

const check=[choice('Cek panjang di awal dihapus. Apa jawaban kodenya untuk s = "alam" dan t = "ala"?',[
  no('false, stoknya akan ketahuan sisa','Kodenya hanya mengecek stok yang kurang. Siapa yang mengecek stok yang tersisa?'),
  yes('true, padahal salah','Butuh a, l, a: semuanya ada stok. Huruf m tersisa dan tidak ada yang mengeceknya. Itu sebabnya panjang dicek lebih dulu.'),
  no('Program error','Tidak ada yang rusak: tiap huruf t punya stok. Coba jalankan satu per satu.')])];

type Own={pair:Words;method:Method};
const presets:[name:string,pair:Words][]=[
  ['Kata pelajaran',words],['Kasur rusak',['kasur','rusak']],['Huruf sama, jumlah beda',['aab','abb']],['Panjang beda',['alam','ala']],['rat dan car',['rat','car']],
];

export default function AnagramLesson(){
  const [at,setAt]=useState(0),[playing,setPlaying]=useState(false);
  const [own,setOwn]=useState<Own|null>(null),[guess,setGuess]=useState(false),[answers,setAnswers]=useState<Record<number,boolean>>({});
  const [textS,setTextS]=useState(words[0]),[textT,setTextT]=useState(words[1]),[method,setMethod]=useState<Method>('count'),[error,setError]=useState('');

  const list=useMemo(()=>own?(own.method==='brute'?bruteFrames:countFrames)(own.pair,parts.length):frames,[own]);
  const last=list.length-1, index=Math.min(at,last), frame=list[index];
  const pending=!!own&&guess&&!!frame.check&&answers[index]===undefined;
  const scene=useMemo(()=>anagramScene(frame,pending),[frame,pending]);
  useStepHash(frames.length,k=>{setOwn(null);setAt(k)});
  function go(k:number){const next=Math.max(0,Math.min(last,k));setAt(next);if(!own)setStepHash(next)}

  function run(pair:Words,how:Method){
    setOwn({pair,method:how});setMethod(how);setTextS(pair[0]);setTextT(pair[1]);
    setAnswers({});setError('');setAt(0);setPlaying(false);
  }
  function submit(e:React.FormEvent){
    e.preventDefault();
    try{run(readWords(textS,textT),method)}catch(problem){setError(problem instanceof Error?problem.message:'Kata belum bisa dibaca.')}
  }
  function openPart(i:number){setOwn(null);setAnswers({});setPlaying(false);const k=frames.findIndex(f=>f.part===i);setAt(k);setStepHash(k)}

  const inPart=own?list:list.filter(f=>f.part===frame.part), step=inPart.indexOf(frame);
  const running=!!own||frame.part===1||frame.part===4;
  const stack=running?[frame]:inPart.slice(0,step+1).filter(f=>f.view!=='statement');
  return <StagePlayer
    crumbs={[{label:'Roadmap',href:'/learn'},{label:'Searching & Hashing',href:'/learn/03-searching-hashing'}]} title="Valid Anagram"
    tabs={[...parts.map((name,i)=>({name:`${i+1}. ${name}`,active:!own&&i===frame.part,onSelect:()=>openPart(i)})),{name:'✎ Pakai katamu',active:!!own,onSelect:()=>run(words,method)}]}
    caption={pending?frame.check!.hidden:frame.title} scene={scene} index={index} blocked={pending}
    words={(frame.title+' '+frame.text+' '+(frame.calc?.join(' ')??'')).split(/\s+/).length}
    legend={<><span><i className="now"/>sedang dicek</span><span><i className="hit"/>dapat pasangan</span><span><i className="pointer"/>penunjuk</span></>}
    dots={{count:inPart.length,current:step,onSelect:i=>go(list.indexOf(inPart[i]))}}
    onBack={index?()=>go(index-1):undefined} onNext={index<last?()=>go(index+1):undefined} onRestart={()=>go(0)}
    playing={playing} onPlaying={setPlaying}>
    {own&&<form className="own-form" onSubmit={submit}>
      <label>Kata pertama, s (1–7 huruf)<input value={textS} onChange={e=>setTextS(e.target.value)} autoComplete="off" autoCapitalize="none" spellCheck={false}/></label>
      <label>Kata kedua, t<input value={textT} onChange={e=>setTextT(e.target.value)} autoComplete="off" autoCapitalize="none" spellCheck={false}/></label>
      <div role="group" aria-label="Cara">{([['brute','Cocokkan satu-satu'],['count','Hitung stok']] as const).map(([id,name])=><button type="button" key={id} aria-pressed={own.method===id} onClick={()=>run(own.pair,id)}>{name}</button>)}</div>
      <button className="go">Jalankan</button>
      {error&&<p role="alert">{error}</p>}
      <div className="presets">{presets.map(([name,pair])=><button type="button" key={name} onClick={()=>run(pair,method)}>{name}</button>)}</div>
      <label className="guess-toggle"><input type="checkbox" checked={guess} onChange={e=>{setGuess(e.target.checked);setAnswers({})}}/>Tebak dulu sebelum hasil dibuka</label>
    </form>}
    <p className="narration-count">{own?'Katamu':parts[frame.part]} · langkah {step+1} dari {inPart.length}</p>
    <div className="scene-words" aria-live="polite">
      {frame.view==='statement'?<ProblemCard title="242. Valid Anagram" source={{label:'soal asli di LeetCode ↗',href:'https://leetcode.com/problems/valid-anagram/'}} intro={frame.mark?undefined:frame.text}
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
    {!own&&index===last&&<><Ask steps={check} onComplete={()=>setPlaying(false)}/><Link className="button" href="/learn/search-lookup/ransom-note">Lanjut ke Ransom Note →</Link></>}
  </StagePlayer>;
}
