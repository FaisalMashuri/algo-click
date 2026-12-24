import Link from 'next/link';
import {AppHeader} from '../components/ui';
import PairExplorer from '../components/PairExplorer';
import ModuleCard from '../components/ModuleCard';
import {loadRoadmap} from '../content/curriculum';

const habits=[['Pahami','sebelum mengimplementasi'],['Temukan','sebelum menghafal'],['Uji','sebelum percaya'],['Nalar','sebelum mengoptimasi'],['Generalisasi','sebelum lanjut']];

export default function Home(){
  const {modules}=loadRoadmap();
  return <><AppHeader/><main className="page">
    <section className="home-intro"><div><h1>Make Computer Science Click.</h1><p className="page-intro">Duduk di depan whiteboard bareng engineer senior. Kamu menebak dulu, mencoba, salah, lalu melihat sendiri kenapa solusinya harus begitu. Mulai dari sini: jangan baca apa-apa dulu, coba saja.</p></div><PairExplorer/></section>
    <section><h2>Bukan hafalan pola. Cara berpikirnya yang dibawa pulang.</h2>
      <ul className="habits">{habits.map(([verb,when])=><li key={verb}><b>{verb}</b> {when}</li>)}</ul></section>
    <section><h2>Mulai dari fundamental</h2>
      <div className="card-grid">{modules.filter(m=>m.phase===1).map(m=><ModuleCard key={m.id} module={m}/>)}</div>
      <p className="page-facts"><Link className="button primary" href="/learn">Lihat semua {modules.length} module →</Link></p></section>
  </main></>;
}
