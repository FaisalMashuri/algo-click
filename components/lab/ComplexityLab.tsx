'use client';
import {useEffect,useMemo,useState} from 'react';
import Link from 'next/link';
import {AppHeader} from '../ui';
import {motion,MotionConfig} from 'motion/react';
import {bruteTwoSum,hashTwoSum,labs,misconceptions,twoSumCases,type Lab,type Misconception} from '../../content/labs';
import {parse} from '../../engine/complexity/lang';
import {categories,count,run,type Category,type Inputs,type Trace} from '../../engine/complexity/run';
import {analyze} from '../../engine/complexity/analyze';
import {ClassSelect,Code,Controls,Growth,Picture,Tex,usePlayback,Watch} from './Views';

const all=Object.keys(categories) as Category[];
const measureOf=(trace:Trace,category:Category|'peak')=>category==='peak'?trace.peak:count(trace,[category]).total;
const STORE='nv-complexity-v1';

function Workspace({lab,onDone}:{lab:Lab;onDone:()=>void}){
  const predictN=lab.sizes[Math.floor(lab.sizes.length*.6)];
  const [tab,setTab]=useState(0),[guess,setGuess]=useState(''),[predicted,setPredicted]=useState(false);
  const [n,setN]=useState(lab.sizes[Math.min(5,lab.sizes.length-1)]),[scenario,setScenario]=useState(lab.scenarios[0].id);
  const [enabled,setEnabled]=useState<Category[]>([lab.measure]),[line,setLine]=useState<number>();
  const [shown,setShown]=useState(1),[kind,setKind]=useState('');
  const [answer,setAnswer]=useState(''),[cls,setCls]=useState(''),[reason,setReason]=useState(''),[result,setResult]=useState('');
  const program=useMemo(()=>parse(lab.code),[lab]);
  const inputsFor=(size:number,id:string):Inputs=>lab.scenarios.find(s=>s.id===id)?.setup?.(size)??{n:size};
  const trace=useMemo(()=>run(program,inputsFor(n,scenario)),[program,n,scenario]); // eslint-disable-line react-hooks/exhaustive-deps
  const player=usePlayback(trace.steps.length);
  const now=count(trace,enabled,player.at), total=count(trace,enabled);
  const truth=useMemo(()=>count(run(program,inputsFor(predictN,lab.scenarios[0].id)),[lab.measure]).total,[program]); // eslint-disable-line react-hooks/exhaustive-deps
  const series=useMemo(()=>lab.scenarios.map(s=>({label:s.label,points:lab.sizes.map(size=>[size,measureOf(run(program,inputsFor(size,s.id)),lab.measure)] as [number,number])})),[program]); // eslint-disable-line react-hooks/exhaustive-deps
  const statik=useMemo(()=>analyze(program),[program]);
  const practiceCategory:Category=lab.practice.code.includes('work()')?'work':'lookup';
  const current=player.at?trace.steps[player.at-1].line:undefined;
  const input=trace&&(inputsFor(n,scenario) as {a?:number[]}).a;
  const vars=player.at?trace.steps[player.at-1].vars:{};

  function check(){
    const expected=count(run(parse(lab.practice.code),{n:lab.practice.n,m:5}),[practiceCategory]).total;
    const okCount=Number(answer)===expected, okClass=cls===lab.practice.theta;
    if(okCount&&okClass){onDone();setResult(`Benar: ${expected} operasi. ${lab.practice.why} Bandingkan alasanmu dengan penjelasan ini.`)}
    else setResult(!okCount?'Jumlahnya belum tepat. Telusuri berapa kali tiap loop berputar untuk n yang kecil dulu.':'Jumlahnya tepat, tetapi kelasnya belum. Apa yang terjadi kalau n digandakan?');
  }
  const tabs=['1 · Tebak','2 · Jalankan','3 · Turunkan','4 · Latihan'];
  return <>
    <p className="pillar-label">{lab.group}</p><h1>{lab.title}</h1><p>{lab.problem}</p>
    <nav className="lab-tabs" aria-label="Tahap lab">{tabs.map((t,i)=><button key={t} aria-current={tab===i?'step':undefined} disabled={i>0&&!predicted} onClick={()=>setTab(i)}>{t}</button>)}</nav>
    <motion.section key={tab} className="stage-card" initial={{opacity:0,y:14}} animate={{opacity:1,y:0}}>
    {tab===0&&<div className="lab-columns">
      <Code lines={program.lines} counts={{}}/>
      <form onSubmit={e=>{e.preventDefault();setPredicted(true)}}>
        <h2>Sebelum dijalankan: berapa {lab.unit} saat n = {predictN}?</h2>
        <p>Kasus: {lab.scenarios[0].label.toLowerCase()}. Hitung di kepala atau di kertas.</p>
        <input type="number" required aria-label="Tebakan jumlah operasi" value={guess} onChange={e=>{setGuess(e.target.value);setPredicted(false)}}/>
        <button className="solid">Kunci tebakan</button>
        {predicted&&<p role="status">{Number(guess)===truth?'Pas! ':`Kenyataannya ${truth}, tebakanmu ${guess}. `}Lanjut ke “Jalankan” untuk melihat dari mana angkanya.</p>}
      </form>
    </div>}
    {tab===1&&<>
      <div className="lab-settings">
        <label>n = <b>{n}</b><input type="range" min={0} max={lab.sizes.length-1} value={lab.sizes.indexOf(n)} onChange={e=>{setN(lab.sizes[Number(e.target.value)]);player.go(0)}}/></label>
        {lab.scenarios.length>1&&<label>Kasus<select value={scenario} onChange={e=>{setScenario(e.target.value);player.go(0)}}>{lab.scenarios.map(s=><option key={s.id} value={s.id}>{s.label}</option>)}</select></label>}
      </div>
      <fieldset className="cost-model"><legend>Model biaya: operasi mana yang dihitung?</legend>{all.map(c=><label key={c}><input type="checkbox" checked={enabled.includes(c)} onChange={()=>setEnabled(enabled.includes(c)?enabled.filter(x=>x!==c):[...enabled,c])}/>{categories[c]}</label>)}</fieldset>
      <p className="total" role="status"><b>{now.total}</b> dari {total.total} operasi terhitung</p>
      <Controls player={player} length={trace.steps.length}/>
      {input&&input.length<=24&&<div className="lab-array">{input.map((v,i)=><span key={i} className={vars.i===i||vars.j===i?'now':''}><small>{[vars.i===i?'i':'',vars.j===i?'j':''].join(' ')}</small><b>{v}</b><small>{i}</small></span>)}</div>}
      <div className="lab-columns">
        <div><Code lines={program.lines} current={current} counts={now.byLine} selected={line} onSelect={setLine}/>
          <p className="legend">{line?`Baris ${line}: ${now.byLine[line]??0}× sejauh ini, ${total.byLine[line]??0}× sampai selesai.`+(/^\s*(for|while)/.test(program.lines[line-1])?(' Untuk baris loop, angka ini = jumlah '+(/while/.test(program.lines[line-1])?'pengecekan kondisi, satu lebih banyak dari putarannya.':'putaran.')):''):'Klik satu baris untuk melihat frekuensinya.'}</p></div>
        <div className={trace.calls.length?'wide':undefined}><Picture trace={trace} at={player.at} measure={lab.measure}/></div>
      </div>
      <details><summary>Variabel, operasi, dan memori</summary><Watch trace={trace} at={player.at} byCategory={now.byCategory}/><p className="legend">Total alokasi kumulatif sampai selesai: {trace.allocated} sel. Puncak: {trace.peak} sel. Model memori konseptual, bukan layout atau GC Go.</p></details>
    </>}
    {tab===2&&<>
      <p className="legend">Asumsi: {lab.assumptions}</p>
      <ol className="derivation">{lab.derivation.slice(0,shown).map(([tex,why],i)=><motion.li key={i} initial={{opacity:0,x:-24}} animate={{opacity:1,x:0}}><Tex tex={tex}/><p>{why}</p></motion.li>)}</ol>
      {shown<lab.derivation.length
        ?<div className="lab-actions"><button className="solid" onClick={()=>setShown(shown+1)}>Sudah kutebak, buka baris berikutnya</button></div>
        :<><ClassSelect label="Jadi kelas pertumbuhannya?" value={kind} onChange={setKind}/>
          {kind&&<p role="status">{kind===lab.theta?<>Tepat. Memori tambahan: <Tex tex={`\\Theta(${lab.space.theta})`}/>. {lab.space.why}</>:'Belum. Lihat suku yang paling cepat tumbuh di baris terakhir.'}</p>}
          {kind===lab.theta&&<><p className="trap"><b>Jebakan umum:</b> {lab.trap}</p>
            <Growth series={series} current={n}/>
            <details><summary>Apa kata analisis statis otomatis?</summary><p>{statik.bound?`Batas atas berbasis aturan: ${statik.bound}`:'Tidak bisa disimpulkan otomatis. Butuh penalaran manual.'}</p><ul>{[...statik.rules,...statik.manual].map(r=><li key={r}>{r}</li>)}</ul></details></>}
        </>}
      {shown>1&&<button className="quiet" onClick={()=>setShown(shown-1)}>Tutup baris terakhir</button>}
    </>}
    {tab===3&&<div className="lab-columns">
      <Code lines={lab.practice.code.split('\n')} counts={{}}/>
      <form onSubmit={e=>{e.preventDefault();check()}}>
        <h2>Tanpa dijalankan. n = {lab.practice.n}{lab.practice.code.includes(' m')?', m = 5':''}.</h2>
        <label className="field">Berapa {practiceCategory==='work'?'kali work() dijalankan':'lookup terjadi'}?<input type="number" required value={answer} onChange={e=>{setAnswer(e.target.value);setResult('')}}/></label>
        <ClassSelect label="Kelas kasus terburuk untuk n besar" value={cls} onChange={v=>{setCls(v);setResult('')}}/>
        <label className="field">Alasanmu (wajib, tidak dinilai otomatis)<textarea required value={reason} onChange={e=>setReason(e.target.value)}/></label>
        <button className="solid" disabled={!cls||!reason.trim()}>Periksa</button>
        {result&&<p role="status">{result}</p>}
      </form>
    </div>}
    </motion.section>
  </>;
}

const compareSizes=Array.from({length:20},(_,i)=>(i+1)*2);
function Compare(){
  const [n,setN]=useState(10),[id,setId]=useState<keyof typeof twoSumCases>('worst');
  const brute=useMemo(()=>run(parse(bruteTwoSum),twoSumCases[id].setup(n)),[n,id]);
  const hash=useMemo(()=>run(parse(hashTwoSum),twoSumCases[id].setup(n)),[n,id]);
  const player=usePlayback(Math.max(brute.steps.length,hash.steps.length));
  const series=useMemo(()=>[['Brute force: perbandingan',bruteTwoSum,'compare'],['Hash map: lookup + insert',hashTwoSum,'hash']].map(([label,code,mode])=>({label,points:compareSizes.map(size=>{
    const t=run(parse(code),twoSumCases[id].setup(size));
    return [size,count(t,mode==='hash'?['lookup','insert']:['compare']).total] as [number,number];
  })})),[id]);
  const side=(title:string,code:string,trace:Trace,cats:Category[])=>{
    const at=Math.min(player.at,trace.steps.length), c=count(trace,cats,at);
    return <div><h2>{title}</h2><p className="total"><b>{c.total}</b> operasi · puncak memori {trace.peak} sel</p><Code lines={code.split('\n')} current={at&&player.at<=trace.steps.length?trace.steps[at-1].line:undefined} counts={c.byLine}/></div>;
  };
  return <><h1>Two Sum: brute force vs hash map</h1><p>Input sama, dijalankan berdampingan.</p>
    <section className="stage-card">
      <div className="lab-settings"><label>n = <b>{n}</b><input type="range" min={2} max={40} value={n} onChange={e=>{setN(Number(e.target.value));player.go(0)}}/></label>
        <label>Kasus<select value={id} onChange={e=>{setId(e.target.value as typeof id);player.go(0)}}>{Object.entries(twoSumCases).map(([k,v])=><option key={k} value={k}>{v.label}</option>)}</select></label></div>
      <Controls player={player} length={Math.max(brute.steps.length,hash.steps.length)}/>
      <div className="lab-columns">{side('Brute force',bruteTwoSum,brute,['compare'])}{side('Hash map',hashTwoSum,hash,['lookup','insert'])}</div>
      <Growth series={series} current={n}/>
      <p className="trap"><b>Apa yang diganti?</b> Loop dalam, yang menyisir array untuk mencari target − a[i], diganti satu lookup. Harganya: entri map yang tumbuh sampai n − 1. Linear di sini berarti rata-rata/expected, dengan asumsi hashing menyebar key dengan baik.</p>
    </section></>;
}

function Myth({item}:{item:Misconception}){
  const [verdict,setVerdict]=useState<boolean>();
  const sizes=item.sizes??[4,8,16];
  return <article className="myth"><h2>“{item.claim}”</h2>
    <div className="lab-actions">{[true,false].map(v=><button key={String(v)} aria-pressed={verdict===v} onClick={()=>setVerdict(v)}>{v?'Benar':'Salah'}</button>)}</div>
    {verdict!==undefined&&<motion.div initial={{opacity:0,y:8}} animate={{opacity:1,y:0}}>
      <p role="status"><b>{verdict?'Ternyata salah. ':'Betul, itu salah. '}</b>{item.truth}</p>
      <div className="lab-scroll"><table className="lab-table"><thead><tr><th>{item.measure==='peak'?'Puncak memori':categories[item.measure]}</th>{sizes.map(s=><th key={s}>n={s}</th>)}</tr></thead>
        <tbody>{item.programs.map(p=><tr key={p.label}><th scope="row">{p.label}</th>{sizes.map(s=><td key={s}>{measureOf(run(parse(p.code),p.inputs?.(s)??{n:s}),item.measure)}</td>)}</tr>)}</tbody></table></div>
      <div className="lab-columns">{item.programs.map(p=><div key={p.label}><p className="legend">{p.label}</p><Code lines={p.code.split('\n')} counts={{}}/></div>)}</div>
    </motion.div>}
  </article>;
}

function Playground(){
  const [code,setCode]=useState(bruteTwoSum.replace('a[i] + a[j] == target','i + j == n').replace('return j','work()'));
  const [n,setN]=useState(8),[m,setM]=useState(4),[out,setOut]=useState<{trace:Trace;lines:string[];statik:ReturnType<typeof analyze>}|null>(null),[error,setError]=useState('');
  function go(){
    try{
      const program=parse(code);
      if(!(n>=0&&n<=200&&m>=0&&m<=200))throw new Error('n dan m harus 0 sampai 200.');
      const a=Array.from({length:n},(_,i)=>i+1);
      setOut({trace:run(program,{n,m,a,target:-1,x:0}),lines:program.lines,statik:analyze(program)});setError('');
    }catch(e){setOut(null);setError((e as Error).message)}
  }
  const counts=out&&count(out.trace,all);
  return <><h1>Playground pseudocode</h1><p>Tulis, jalankan, lalu buktikan sendiri. Kode diterjemahkan oleh parser terbatas, tidak dieksekusi sebagai JavaScript.</p>
    <section className="stage-card">
      <div className="lab-settings"><label>Contoh<select onChange={e=>{const lab=labs.find(l=>l.id===e.target.value);if(lab){setCode(lab.code);setOut(null)}}}><option value="">pilih…</option>{labs.map(l=><option key={l.id} value={l.id}>{l.title}</option>)}</select></label>
        <label>n<input type="number" min={0} max={200} value={n} onChange={e=>setN(Number(e.target.value))}/></label><label>m<input type="number" min={0} max={200} value={m} onChange={e=>setM(Number(e.target.value))}/></label></div>
      <textarea className="editor" aria-label="Pseudocode" spellCheck={false} rows={12} value={code} onChange={e=>{setCode(e.target.value);setOut(null)}}/>
      <details><summary>Sintaks yang didukung</summary><pre>{`for i = 0 to n-1      (batas inklusif)
while x > 1  /  if kondisi  /  else
x = ekspresi          x = array(n)     x = map()     free x
put seen[key] = nilai     has(seen, key)     work()     return
func f(k)  …  f(k-1)
Operator: + - * / %  == != < <= > >=  and or
Input tersedia: n, m, a (1..n), target (-1), x (0)`}</pre></details>
      <div className="lab-actions"><button className="solid" onClick={go}>Jalankan dan analisis</button></div>
      {error&&<p role="alert" className="trap">{error}</p>}
      {out&&counts&&<div className="lab-columns">
        <div><Code lines={out.lines} counts={counts.byLine}/></div>
        <div><h2>Hitungan pada n = {n}</h2><ul>{all.filter(c=>counts.byCategory[c]).map(c=><li key={c}>{categories[c]}: <b>{counts.byCategory[c]}</b></li>)}<li>Puncak memori tambahan: <b>{out.trace.peak}</b> sel</li><li>Kedalaman stack: <b>{out.trace.maxDepth}</b></li></ul>
          <h2>Batas waktu (aturan statis)</h2><p className="total">{out.statik.bound??'Perlu analisis manual'}</p>
          <ul>{[...out.statik.rules,...out.statik.manual].map(r=><li key={r}>{r}</li>)}</ul>
          <p className="legend">Batas atas, belum tentu ketat. Hitungan eksekusi pada satu n bukan bukti. Analisis memori otomatis belum tersedia: pakai angka puncak di beberapa nilai n sebagai petunjuk, lalu buktikan sendiri.</p></div>
      </div>}
    </section></>;
}

export default function ComplexityLab(){
  const [view,setView]=useState('constant'),[done,setDone]=useState<string[]>([]);
  useEffect(()=>{
    try{const saved=JSON.parse(localStorage.getItem(STORE)??'[]');if(Array.isArray(saved))setDone(saved.filter(x=>typeof x==='string'))}catch{}
    const read=()=>setView(location.hash.slice(1)||'constant');
    read();window.addEventListener('hashchange',read);return ()=>window.removeEventListener('hashchange',read);
  },[]);
  function finish(id:string){
    setDone(d=>{const next=[...new Set([...d,id])];localStorage.setItem(STORE,JSON.stringify(next));return next});
  }
  const lab=labs.find(l=>l.id===view);
  const groups=[...new Set(labs.map(l=>l.group))];
  const extra=[['compare','Two Sum: bandingkan'],['myths','Lab miskonsepsi'],['playground','Playground']];
  return <MotionConfig reducedMotion="user"><div className="learning-shell">
    <AppHeader crumbs={[{label:'Lab Kompleksitas'}]}><span className="chapter-counter">{done.filter(id=>labs.some(l=>l.id===id)).length} / {labs.length} latihan lulus</span> <Link className="button" href="/learn">DSA</Link></AppHeader>
    <div className="learning-body">
      <nav className="lab-nav" aria-label="Daftar lab">
        {extra.map(([id,title])=><a key={id} href={'#'+id} aria-current={view===id?'page':undefined}>{title}</a>)}
        {groups.map(g=><div key={g}><p>{g}</p>{labs.filter(l=>l.group===g).map(l=><a key={l.id} href={'#'+l.id} aria-current={view===l.id?'page':undefined}>{done.includes(l.id)?'✓ ':''}{l.title}</a>)}</div>)}
      </nav>
      <main className="learning-page">
        {lab?<Workspace key={lab.id} lab={lab} onDone={()=>finish(lab.id)}/>
        :view==='compare'?<Compare/>
        :view==='myths'?<><h1>Lab miskonsepsi</h1><p>Putuskan dulu, baru lihat hitungannya.</p><section className="stage-card">{misconceptions.map(m=><Myth key={m.claim} item={m}/>)}</section></>
        :view==='playground'?<Playground/>
        :<p>Lab tidak ditemukan. <a href="#constant">Mulai dari awal</a>.</p>}
      </main>
    </div>
  </div></MotionConfig>;
}
