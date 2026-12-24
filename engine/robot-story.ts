// Bingkai pelajaran NV-0001. Posisi robot selalu dihitung dari program lewat run(), tidak ditulis tangan.
import {commandNames,dirNames,levels,mainLevel,run,shortest,type Command,type Level,type State} from './robot';

export const parts=['Bedah soalnya','Pergi ke bendera!','Pecah jadi langkah','Ukur','Cek'] as const;

export type RobotFrame={
  part:number;title:string;text:string;
  box?:{kind:'Bayangkan'|'Biaya'|'Ingat';text:string};
  mark?:'given'|'asked'|'rules'|'example';
  level:Level;state:State;
  // program yang tampil di panel dan baris yang sedang dijalankan (mulai 1)
  program?:string[];line?:number;bad?:boolean;
  calc?:string[];
};

const M:Command='MOVE',L:Command='TURN_LEFT',R:Command='TURN_RIGHT';
export const walkProgram:Command[]=[M,L,M,M,R,M,M,R,M,M,L,M];
export const bestProgram=shortest(mainLevel)!;

const start=run(mainLevel,[]).trace[0];
const at=(program:Command[],count=program.length)=>run(mainLevel,program).trace[count];
const effect=(command:Command,before:State,after:State)=>command==='MOVE'
  ?`Robot pindah satu petak ke ${dirNames[after.dir]}.`
  :`Robot memutar badan dari ${dirNames[before.dir]} ke ${dirNames[after.dir]}. Dia **tidak pindah petak**.`;

// Langkah demi langkah sebuah program; dipakai cerita dan latihan.
export function runFrames(level:Level,program:Command[],part:number):RobotFrame[]{
  const {trace,outcome}=run(level,program), shown=program.map(c=>c);
  const frames:RobotFrame[]=[{part,level,state:trace[0],program:shown,title:'Siap dijalankan',text:`Robot membaca instruksi dari atas ke bawah, satu per satu. Dia menghadap ${dirNames[trace[0].dir]}.`}];
  for(let i=1;i<trace.length;i++){
    const command=program[i-1], last=i===trace.length-1;
    let title=`${i}. ${commandNames[command]}`, text=effect(command,trace[i-1],trace[i]), bad=false;
    if(last&&outcome==='wall'){bad=true;title=`Baris ${i}: menabrak dinding`;text=`Di depan robot ada dinding, jadi **MOVE** di baris ${i} tidak bisa dilakukan. Robot berhenti di sini. Cari instruksi pertama yang salah, bukan yang terakhir.`}
    if(last&&outcome==='edge'){bad=true;title=`Baris ${i}: keluar papan`;text=`**MOVE** di baris ${i} akan membawa robot keluar papan. Robot berhenti di sini.`}
    if(last&&outcome==='goal'){title='Sampai di bendera';text=`Robot tiba setelah **${i} instruksi**. Tiap instruksi punya satu arti, jadi program yang sama selalu memberi hasil yang sama.`}
    if(last&&outcome==='short'){bad=true;title='Instruksi habis';text=`Semua ${i} instruksi sudah dijalankan, tapi robot belum sampai bendera. Dia tidak akan melanjutkan sendiri.`}
    frames.push({part,level,state:trace[i],program:shown,line:i,bad,title,text});
  }
  return frames;
}

const board={level:mainLevel,state:start};
export const frames:RobotFrame[]=[
  {part:0,...board,title:'Soal aslinya',text:'Ini teks soalnya dalam bahasa Inggris. Baca sekali dulu, lalu kita bongkar per kalimat.'},
  {part:0,...board,mark:'given',title:'Apa yang ada?',text:'“Sebuah robot berdiri di papan petak, menghadap timur. Dia hanya mengerti tiga instruksi: `MOVE`, `TURN_LEFT`, `TURN_RIGHT`. Sebagian petak tertutup dinding.” Tiga instruksi itu seluruh kosakatanya.',box:{kind:'Ingat',text:'MOVE = maju satu petak ke arah hadap. TURN = memutar badan 90 derajat tanpa pindah.'}},
  {part:0,...board,mark:'asked',title:'Apa yang diminta?',text:'“Tulis **urutan instruksi** yang membawa robot ke bendera.” Yang diminta bukan menggerakkan robot sekali, tapi seluruh daftar perintah, dari awal sampai tiba.'},
  {part:0,...board,mark:'rules',title:'Apa batasannya?',text:'“Robot **berhenti** kalau disuruh maju menembus dinding atau keluar papan.” Satu instruksi salah sudah cukup untuk menggagalkan sisanya.'},

  {part:1,...board,program:['PERGI KE BENDERA'],line:1,bad:true,title:'“Pergi ke bendera!”',text:'Buat manusia, perintah ini jelas. Robot diam saja: **PERGI KE BENDERA** tidak ada di antara tiga instruksinya. Dia tidak mencoba menebak maksudmu.',box:{kind:'Bayangkan',text:'Seperti menyuruh orang asing dengan bahasa yang tidak dia pahami. Sejelas apa pun buatmu, tidak ada yang terjadi.'}},
  {part:1,level:mainLevel,state:at([M]),program:['MOVE','MOVE'],line:1,title:'“Maju terus”',text:'Sekarang pakai instruksi yang dia kenal. `MOVE` pertama berhasil: robot maju satu petak ke timur.'},
  {part:1,level:mainLevel,state:at([M]),program:['MOVE','MOVE'],line:2,bad:true,title:'Menabrak dinding',text:'`MOVE` kedua mengarah ke dinding. Robot tidak berbelok sendiri untuk menghindar, karena tidak ada yang menyuruhnya.',box:{kind:'Ingat',text:'Komputer mengerjakan persis yang ditulis, bukan yang dimaksud.'}},

  ...runFrames(mainLevel,walkProgram,2),

  {part:3,level:mainLevel,state:at(walkProgram),program:walkProgram,calc:['program tadi  = 12 instruksi','MOVE          = 8','TURN          = 4'],title:'Benar, tapi berapa biayanya?',text:'Program tadi berhasil. Untuk membandingkannya dengan program lain, hitung sesuatu yang bisa dihitung: **jumlah instruksi**.'},
  {part:3,level:mainLevel,state:at(bestProgram),program:bestProgram,calc:['program ini   = 11 instruksi','MOVE          = 8','TURN          = 3'],title:'Rute yang lebih hemat',text:'Naik dulu sampai baris ketiga, baru menyeberang. Jumlah `MOVE` sama-sama 8, tapi belokannya cuma 3, jadi totalnya **11**.'},
  {part:3,level:mainLevel,state:at(bestProgram),program:bestProgram,calc:['12 instruksi → sampai','11 instruksi → sampai, lebih hemat'],title:'Dua benar, beda biaya',text:'Program bisa sama-sama benar tapi tidak sama baiknya. Kebiasaan menghitung ini yang nanti dipakai untuk menilai algoritma.',box:{kind:'Biaya',text:'Tidak ada program yang lebih pendek dari 11 untuk papan ini: komputer sudah mencoba semua kemungkinan posisi dan arah.'}},

  {part:4,level:levels[0],state:{x:2,y:1,dir:0},title:'Cek pemahamanmu',text:'Robot sekarang menghadap **utara** dan menerima `TURN_RIGHT`. Jawab dulu, baru lihat robotnya berputar.'},
];
