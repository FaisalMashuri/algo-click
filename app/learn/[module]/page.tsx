import Link from 'next/link';
import {notFound} from 'next/navigation';
import {AppHeader,Badge,Card} from '../../../components/ui';
import {lessonLinks,loadRoadmap} from '../../../content/curriculum';

export const dynamicParams=false;
export const generateStaticParams=()=>loadRoadmap().modules.map(m=>({module:m.id}));
type Props={params:Promise<{module:string}>};

export async function generateMetadata({params}:Props){
  const {module:id}=await params;
  return {title:`${loadRoadmap().modules.find(m=>m.id===id)?.title??'Module'} — NULL & VOID`};
}

function Item({code,title,note,level}:{code:string;title:string;note?:string;level?:'Easy'|'Medium'|'Hard'}){
  const href=lessonLinks[code];
  return <li><Card href={href}>
    <span className="problem-code">{code}</span>
    <span className="problem-name"><b>{title}</b>{note&&<span>{note}</span>}</span>
    {level&&<Badge tone={level.toLowerCase() as 'easy'|'medium'|'hard'}>{level}</Badge>}
    {href?<Badge tone="ready">Tersedia →</Badge>:<span className="soon">Belum tersedia</span>}
  </Card></li>;
}

// "Fibonacci" di studi kasus sama dengan "Fibonacci Number" di daftar soal.
const match=(title:string,name:string)=>title.toLowerCase().startsWith(name.toLowerCase());

export default async function ModulePage({params}:Props){
  const {module:id}=await params;
  const {phases,modules,family}=loadRoadmap();
  const at=modules.findIndex(m=>m.id===id);
  if(at<0)notFound();
  const current=modules[at], previous=modules[at-1], next=modules[at+1];
  const phase=phases.find(p=>p.number===current.phase)!;
  const related=current.groups.some(g=>g.problems.some(p=>p.code==='#1'));
  const moduleOf=(soal:string)=>modules.find(m=>m.groups.some(g=>g.number===soal))?.title??soal;
  return <><AppHeader crumbs={[{label:'Roadmap',href:'/learn'},{label:'Module '+current.number}]}/><main className="page">
    <p className="page-facts"><Badge>Phase {phase.number} · {phase.title}</Badge></p>
    <h1>{current.title}</h1>
    {current.focus&&<p className="page-intro">{current.focus}</p>}
    {current.aha&&<p className="page-intro aha"><b>Aha moment:</b> {current.aha}</p>}
    <p className="page-facts"><a className="button" href="#materi">{current.materials.length} materi</a><a className="button" href="#soal">{current.problems.length} soal</a></p>

    <section id="materi"><h2>Materi</h2>
      <ol className="problem-list">{current.materials.map(m=><Item key={m.code} code={m.code} title={m.title} note={m.insight}/>)}</ol></section>

    <section id="soal"><h2>Soal</h2>
      {current.groups.map(group=><div key={group.number}>
        <h3 className="group-title">{group.title}</h3>
        {group.focus&&<p className="page-intro">{group.focus}</p>}
        <ol className="problem-list">{group.problems.map(p=><Item key={p.code} code={p.code} title={p.title} note={p.reasoning} level={p.level}/>)}</ol>
      </div>)}</section>

    {current.cases.length>0&&<section><h2>Studi kasus di materi ini</h2>
      <ul className="chips">{current.cases.map(name=>{
        const found=current.problems.find(p=>match(p.title,name)), href=found&&lessonLinks[found.code];
        return <li key={name}>{href?<Link className="ui-badge ready" href={href}>{name} →</Link>:<Badge>{name}</Badge>}</li>;
      })}</ul></section>}

    {related&&<section><h2>Keluarga Two Sum</h2><p className="page-intro">Soal yang sama muncul lagi dengan batasan berbeda, sehingga cara berpikirnya ikut berubah.</p>
      <div className="table-scroll"><table className="lab-table prose"><thead><tr><th scope="col">Soal</th><th scope="col">Module</th><th scope="col">Perubahan cara berpikir</th></tr></thead>
        <tbody>{family.map(f=><tr key={f.code}><th scope="row">{f.code} {f.title}</th><td>{moduleOf(f.module)}</td><td>{f.change}</td></tr>)}</tbody></table></div></section>}

    {current.number==='01'&&<p className="page-facts"><Link className="button primary" href="/labs/complexity">Latihan bebas di Lab Kompleksitas →</Link></p>}
    <nav className="module-nav" aria-label="Module lain">
      {previous?<Link className="button" href={'/learn/'+previous.id}>← {previous.title}</Link>:<span/>}
      {next&&<Link className="button" href={'/learn/'+next.id}>{next.title} →</Link>}
    </nav>
  </main></>;
}
