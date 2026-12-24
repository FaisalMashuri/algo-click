import type {RoadmapModule} from '../content/curriculum';
import {Badge,Card} from './ui';

export default function ModuleCard({module}:{module:RoadmapModule}){
  return <Card href={'/learn/'+module.id}>
    <span className="module-number">Module {module.number}</span>
    <h3>{module.title}</h3>
    <p>{module.focus||module.materials.slice(0,3).map(m=>m.title).join(' · ')}</p>
    <span className="card-foot"><Badge>{module.materials.length} materi</Badge><Badge>{module.problems.length} soal</Badge>{module.ready>0&&<Badge tone="ready">{module.ready} tersedia</Badge>}</span>
  </Card>;
}
