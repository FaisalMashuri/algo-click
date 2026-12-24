// Hanya untuk server: halaman membaca file kurikulum, jadi mengubah file itu mengubah halamannya.
import {readFileSync} from 'node:fs';
import path from 'node:path';
import {parseCurriculum,parseMaterials,type MaterialModule,type Module,type Problem} from '../engine/curriculum';

// Materi atau soal yang sudah punya pelajaran. Tambahkan di sini saat pelajaran baru selesai.
const robot='/learn/computational-thinking/robot-on-a-grid', twoSum='/learn/search-lookup/two-sum', duplicate='/learn/search-lookup/contains-duplicate', anagram='/learn/search-lookup/valid-anagram', ransom='/learn/search-lookup/ransom-note', intersection='/learn/search-lookup/intersection-of-two-arrays';
export const lessonLinks:Record<string,string>={'NV-0001':robot,'00.02':robot,'#1':twoSum,'03.11':twoSum,'#217':duplicate,'#242':anagram,'#383':ransom,'#349':intersection};

// Kaitan kedua file: module materi → module di Kurikulum-soal yang memuat soalnya.
export const problemModules:Record<string,string[]>={
  '00':['00'],'01':['01'],'02':['02'],'03':['03','04'],'04':['05'],'05':['06','07'],'06':['08','09'],
  '07':['10','11'],'08':['12'],'09':['13','14','15'],'10':['16'],'11':['17'],'12':['18'],'13':['19','20','21'],
};

export type RoadmapModule=MaterialModule&{groups:Module[];problems:Problem[];ready:number};

const read=(name:string)=>readFileSync(path.join(process.cwd(),'docs/draft-materi',name),'utf8');

export function loadRoadmap(){
  const materi=parseMaterials(read('Kurikulum-materi.md')), soal=parseCurriculum(read('Kurikulum-soal.md'));
  const modules:RoadmapModule[]=materi.modules.map(module=>{
    const groups=soal.modules.filter(g=>problemModules[module.number]?.includes(g.number));
    const problems=groups.flatMap(g=>g.problems);
    // Satu pelajaran bisa terdaftar sebagai materi dan soal sekaligus, jadi dihitung per halaman.
    const ready=new Set([...module.materials,...problems].map(x=>lessonLinks[x.code]).filter(Boolean)).size;
    return {...module,groups,problems,ready};
  });
  return {phases:materi.phases,later:materi.later,modules,family:soal.family};
}
