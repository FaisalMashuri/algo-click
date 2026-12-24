'use client';
import {useEffect,useState,useMemo} from 'react';
import Link from 'next/link';
import {Menu,Maximize} from 'lucide-react';
import type {Lesson as LessonDefinition,Tool} from '../engine/learning';
import {itinerary,pillars,resolveLink} from '../engine/learning';
import {restore,type Progress} from '../engine/progress';
import {Ask,Blocks,Rich} from './Ask';
import {Scale} from './Scale';
import {PairGrid} from './tools/Think';
import {Arrange,Stopwatch,Derive,Staircase} from './tools/Measure';
import {MemoryModel,Containers,HashLab,Growth} from './tools/Data';
import {OrderLab,LiveCode,Tracer,CostSlider} from './tools/Build';

const tools:Record<Tool,()=>React.ReactNode>={
  scale:()=><Scale numbers={[35,20,90,65,50]} target={100}/>,
  'pair-grid':()=><PairGrid/>,arrange:()=><Arrange/>,stopwatch:()=><Stopwatch/>,derive:()=><Derive/>,staircase:()=><Staircase/>,
  memory:()=><MemoryModel/>,containers:()=><Containers/>,hash:()=><HashLab/>,growth:()=><Growth/>,
  order:()=><OrderLab/>,'live-code':()=><LiveCode/>,trace:()=><Tracer/>,cost:()=><CostSlider/>,
};

export default function Lesson({lesson,pathTitle}:{lesson:LessonDefinition;pathTitle:string}){
  const steps=useMemo(()=>itinerary(lesson),[lesson]);
  const storage='nv-learning-v3/'+lesson.id;
  const [progress,setProgress]=useState<Progress|null>(null);
  const [open,setOpen]=useState<string|null>(null),[drawer,setDrawer]=useState(false);
  useEffect(()=>{
    const two=lesson.id==='two-sum';
    const saved=restore(lesson,localStorage.getItem(storage),two?localStorage.getItem('nv-learning-v2/two-sum'):null,two?localStorage.getItem('nv-progress'):null);
    function navigate(){
      if(location.hash.startsWith('#alur'))return;
      const item=steps[resolveLink(lesson,location.hash.slice(1)||saved.cursor)];
      setProgress(p=>({...p??saved,cursor:item.key}));
      setOpen(item.stage.pillar);setDrawer(false);
    }
    navigate();window.addEventListener('hashchange',navigate);
    return ()=>window.removeEventListener('hashchange',navigate);
  },[lesson,storage,steps]);
  useEffect(()=>{if(progress)localStorage.setItem(storage,JSON.stringify(progress))},[progress,storage]);
  const index=progress?resolveLink(lesson,progress.cursor):0;
  const canBack=index>0, canNext=index<steps.length-1;
  function back(){if(canBack)location.hash=steps[index-1].key}
  function next(){if(canNext)location.hash=steps[index+1].key}
  useEffect(()=>{
    function key(e:KeyboardEvent){
      if(e.key==='Escape'){setDrawer(false);return}
      if(drawer || e.altKey || e.ctrlKey || e.metaKey || (e.target instanceof Element && e.target.closest('input,select,textarea,[contenteditable=true]')))return;
      if(e.key==='ArrowRight'){e.preventDefault();next()}
      if(e.key==='ArrowLeft'){e.preventDefault();back()}
    }
    window.addEventListener('keydown',key);return ()=>window.removeEventListener('keydown',key);
  });
  if(!progress)return <main aria-busy="true">Membuka {lesson.title}…</main>;
  const {stage,chapter,scene}=steps[index];
  const here=chapter.scenes.indexOf(scene), evidence=here===chapter.scenes.length-1;
  const finished=progress.completed.includes(chapter.id);
  const keyOf=(sceneId:string)=>[stage.pillar,chapter.id,sceneId].join('/');
  function complete(){if(evidence)setProgress(p=>p&&({...p,completed:[...new Set([...p.completed,chapter.id])]}))}
  return <div className="learning-shell"><header className="lesson-bar"><button className="chapter-toggle" aria-expanded={drawer} aria-controls="stage-nav" onClick={()=>setDrawer(!drawer)} aria-label="Daftar tahap"><Menu/></button><nav aria-label="Lokasi"><Link href="/" className="ref-mark">∅</Link><Link href="/learn" className="module-link">{pathTitle}</Link><strong>/ {lesson.title}</strong></nav><a className="practice-link" href="#alur/1">← Alur bergambar</a><span className="chapter-counter">{progress.completed.length} / {lesson.stages.reduce((n,s)=>n+s.chapters.length,0)} bab selesai</span><button aria-label="Layar penuh" onClick={()=>{if(document.fullscreenElement)void document.exitFullscreen();else void document.documentElement.requestFullscreen?.().catch(()=>undefined)}}><Maximize/></button></header>
  <div className="learning-body"><nav id="stage-nav" aria-label="Tahap pembelajaran" className={'stage-nav '+(drawer?'expanded':'')}>{lesson.stages.map((s,i)=>{
    const [title,subtitle]=pillars[s.pillar], count=s.chapters.filter(c=>progress.completed.includes(c.id)).length;
    return <section key={s.pillar}><button aria-expanded={open===s.pillar} onClick={()=>setOpen(open===s.pillar?null:s.pillar)}><small>{String(i+1).padStart(2,'0')} · {count===s.chapters.length?'✓ Selesai':count+'/'+s.chapters.length}</small><strong>{title}</strong><span>{subtitle} {open===s.pillar?'▴':'▾'}</span></button>{open===s.pillar&&s.chapters.map(c=><a key={c.id} href={'#'+[s.pillar,c.id,c.scenes[0].id].join('/')} onClick={()=>setDrawer(false)} aria-current={c.id===chapter.id?'page':undefined}>{progress.completed.includes(c.id)?'✓ ':''}{c.title}</a>)}</section>
  })}</nav>
  <main className="learning-page" key={chapter.id+'/'+scene.id}><p className="pillar-label">{pillars[stage.pillar][0]}</p><h1>{chapter.title}</h1><p className="learning-objective">{chapter.objective}</p>
  <div className="stage-card">
    {scene.intro&&<Blocks blocks={scene.intro}/>}
    {scene.method==='read'?null:scene.method==='tool'?tools[scene.tool]()
      :<Ask steps={scene.steps} hints={scene.hints} reveal={scene.reveal} onComplete={complete}/>}
    {evidence&&finished&&chapter.bridge&&<p className="bridge"><b>Lanjut karena:</b> <Rich text={chapter.bridge}/></p>}
  </div>
  <ol className="timeline" aria-label="Adegan di bab ini">{chapter.scenes.map((sc,i)=><li key={sc.id} className={i<here?'done':''}><button aria-current={i===here?'step':undefined} onClick={()=>{location.hash=keyOf(sc.id)}}><i>{i+1}</i><span>{sc.title}</span></button></li>)}</ol>
  </main>
  <aside className="narration">
    <p className="narration-count">ADEGAN {here+1} / {chapter.scenes.length}</p>
    <h2>{scene.title}</h2>
    <p className="narration-text" aria-live="polite"><Rich text={scene.say}/></p>
    <div className="narration-actions">
      <button disabled={!canBack} onClick={back}>← Kembali</button>
      {canNext?<button className="primary" onClick={next}>Lanjut →</button>:<Link className="primary" href="/learn">Ke library →</Link>}
    </div>
  </aside></div></div>
}
