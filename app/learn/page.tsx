import {AppHeader} from '../../components/ui';
import ModuleCard from '../../components/ModuleCard';
import {loadRoadmap} from '../../content/curriculum';

export const metadata={title:'Roadmap DSA — NULL & VOID'};

export default function Roadmap(){
  const {phases,modules,later}=loadRoadmap();
  return <><AppHeader/><main className="page">
    <h1>Roadmap DSA</h1>
    <p className="page-intro">{phases.length} phase, {modules.length} module. Tiap module punya materi dan soal latihannya. Yang sudah bisa dimainkan ditandai “tersedia”.</p>
    <nav className="page-facts" aria-label="Lompat ke phase">{phases.map(p=><a key={p.number} className="button" href={'#phase-'+p.number}>Phase {p.number}</a>)}</nav>
    {phases.map(phase=><section key={phase.number} id={'phase-'+phase.number}>
      <h2>Phase {phase.number} · {phase.title}</h2>{phase.intro&&<p className="page-intro">{phase.intro}</p>}
      <div className="card-grid">{modules.filter(m=>m.phase===phase.number).map(m=><ModuleCard key={m.id} module={m}/>)}</div>
    </section>)}
    {later.length>0&&<section><h2>Sesudah DSA</h2><p className="page-intro">Computer Science dan engineering internals. Masih rencana.</p>
      <details className="later"><summary>Lihat {later.length} module lanjutan</summary><ol>{later.map(l=><li key={l.number}><b>{l.number} · {l.title}</b><span>{l.chain}</span></li>)}</ol></details></section>}
  </main></>;
}
