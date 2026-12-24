'use client';
import {useMemo,useState} from 'react';
import Link from 'next/link';
import {readNumbers} from '../engine/duplicate';
import {codes,type Lists,type Method} from '../engine/intersection';
import {bruteFrames,frames,lists,mapFrames,parts,type IntersectionFrame} from '../engine/intersection-story';
import {intersectionScene} from '../engine/intersection-scene';
import {choice,no,yes} from '../content/two-sum/shared';
import {Ask} from './Ask';
import StagePlayer,{Explain,ProblemCard,setStepHash,useStepHash} from './StagePlayer';

// Teks asli soal (LeetCode #349) ditampilkan apa adanya; penjelasan bahasa Indonesia menyusul per kalimat.
const statement:{mark:NonNullable<IntersectionFrame['mark']>;label:string;lines:string[]}[]=[
  {mark:'given',label:'Diberikan',lines:['Given two integer arrays nums1 and nums2,']},
  {mark:'yes',label:'Dicari',lines:['return an array of their intersection.']},
  {mark:'rules',label:'Aturan',lines:['Each element in the result must be unique and you may return the result in any order.']},
  {mark:'example',label:'Contoh',lines:['Input: nums1 = [1,2,2,1], nums2 = [2,2]','Output: [2]']},
];

const check=[choice('Baris `seen[num] = false` dihapus. Apa hasilnya untuk nums1 = [1,2,2,1] dan nums2 = [2,2]?',[
  no('[2], sama saja','Setelah angka 2 pertama masuk hasil, apa isi seen[2] saat angka 2 kedua datang?'),
  yes('[2, 2]','seen[2] tetap true, jadi angka 2 kedua ikut masuk. Baris itulah yang menjaga hasil tetap unik.'),
  no('[1, 2]','Angka 1 tidak pernah muncul di nums2, jadi tidak pernah ditanyakan.'),
  no('Kosong','Tandanya tetap true, jadi angka 2 tetap ditemukan.')])];

type Own={pair:Lists;method:Method};
const presets:[name:string,pair:Lists][]=[
  ['Daftar pelajaran',lists],['Contoh LeetCode 2',[[4,9,5],[9,4,9,8,4]]],['Tidak ada yang sama',[[1,2],[3,4]]],['Kembar semua',[[5,5],[5,5,5]]],['Panjang beda',[[6],[2,4,6,8]]],
];

export default function IntersectionLesson(){
  const [at,setAt]=useState(0),[playing,setPlaying]=useState(false);
  const [own,setOwn]=useState<Own|null>(null),[guess,setGuess]=useState(false),[answers,setAnswers]=useState<Record<number,boolean>>({});
  const [text1,setText1]=useState(lists[0].join(', ')),[text2,setText2]=useState(lists[1].join(', ')),[method,setMethod]=useState<Method>('map'),[error,setError]=useState('');

  const list=useMemo(()=>own?(own.method==='brute'?bruteFrames:mapFrames)(own.pair,parts.length):frames,[own]);
  const last=list.length-1, index=Math.min(at,last), frame=list[index];
  const pending=!!own&&guess&&!!frame.check&&answers[index]===undefined;
  const scene=useMemo(()=>intersectionScene(frame,pending),[frame,pending]);
  useStepHash(frames.length,k=>{setOwn(null);setAt(k)});
  function go(k:number){const next=Math.max(0,Math.min(last,k));setAt(next);if(!own)setStepHash(next)}

  function run(pair:Lists,how:Method){
    setOwn({pair,method:how});setMethod(how);setText1(pair[0].join(', '));setText2(pair[1].join(', '));
    setAnswers({});setError('');setAt(0);setPlaying(false);
  }
  function submit(e:React.FormEvent){
    e.preventDefault();
    try{run([readNumbers(text1,'Isi dulu daftar Sabtu.'),readNumbers(text2,'Isi dulu daftar Minggu.')],method)}catch(problem){setError(problem instanceof Error?problem.message:'Angka belum bisa dibaca.')}
  }
  function openPart(i:number){setOwn(null);setAnswers({});setPlaying(false);const k=frames.findIndex(f=>f.part===i);setAt(k);setStepHash(k)}

  const inPart=own?list:list.filter(f=>f.part===frame.part), step=inPart.indexOf(frame);
  const running=!!own||frame.part===1||frame.part===4;
  const stack=running?[frame]:inPart.slice(0,step+1).filter(f=>f.view!=='statement');
  return <StagePlayer
    crumbs={[{label:'Roadmap',href:'/learn'},{label:'Searching & Hashing',href:'/learn/03-searching-hashing'}]} title="Intersection of Two Arrays"
    tabs={[...parts.map((name,i)=>({name:`${i+1}. ${name}`,active:!own&&i===frame.part,onSelect:()=>openPart(i)})),{name:'✎ Pakai angkamu',active:!!own,onSelect:()=>run(lists,method)}]}
    caption={pending?frame.check!.hidden:frame.title} scene={scene} index={index} blocked={pending}
    words={(frame.title+' '+frame.text+' '+(frame.calc?.join(' ')??'')).split(/\s+/).length}
    legend={<><span><i className="now"/>sedang dicek</span><span><i className="hit"/>ada di keduanya</span><span><i className="pointer"/>penunjuk</span></>}
    dots={{count:inPart.length,current:step,onSelect:i=>go(list.indexOf(inPart[i]))}}
    onBack={index?()=>go(index-1):undefined} onNext={index<last?()=>go(index+1):undefined} onRestart={()=>go(0)}
    playing={playing} onPlaying={setPlaying}>
    {own&&<form className="own-form" onSubmit={submit}>
      <label>Sabtu, nums1 (1–8 angka, pisahkan koma)<input value={text1} onChange={e=>setText1(e.target.value)} autoComplete="off"/></label>
      <label>Minggu, nums2<input value={text2} onChange={e=>setText2(e.target.value)} autoComplete="off"/></label>
      <div role="group" aria-label="Cara">{([['brute','Bandingkan semua'],['map','Pakai catatan']] as const).map(([id,name])=><button type="button" key={id} aria-pressed={own.method===id} onClick={()=>run(own.pair,id)}>{name}</button>)}</div>
      <button className="go">Jalankan</button>
      {error&&<p role="alert">{error}</p>}
      <div className="presets">{presets.map(([name,pair])=><button type="button" key={name} onClick={()=>run(pair,method)}>{name}</button>)}</div>
      <label className="guess-toggle"><input type="checkbox" checked={guess} onChange={e=>{setGuess(e.target.checked);setAnswers({})}}/>Tebak dulu sebelum hasil dibuka</label>
    </form>}
    <p className="narration-count">{own?'Angkamu':parts[frame.part]} · langkah {step+1} dari {inPart.length}</p>
    <div className="scene-words" aria-live="polite">
      {frame.view==='statement'?<ProblemCard title="349. Intersection of Two Arrays" source={{label:'soal asli di LeetCode ↗',href:'https://leetcode.com/problems/intersection-of-two-arrays/'}} intro={frame.mark?undefined:frame.text}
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
    {!own&&index===last&&<><Ask steps={check} onComplete={()=>setPlaying(false)}/><Link className="button" href="/learn/03-searching-hashing">Lihat soal berikutnya di modul ini →</Link></>}
  </StagePlayer>;
}
