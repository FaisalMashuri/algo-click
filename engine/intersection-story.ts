// Bingkai pelajaran Intersection of Two Arrays. Bingkai eksekusi diturunkan dari traceIntersection(), tidak ditulis tangan.
import {traceIntersection,type Lists,type Method,type Seen} from './intersection';

export const lists:Lists=[[7,3,5,3],[3,8,7,3]];
// Tanpa irisan sama sekali: kasus terburuk, dipakai saat menghitung biaya.
export const apart:Lists=[[7,3,5,1],[8,2,6,4]];
export const parts=['Bedah soalnya','Bandingkan semua','Hitung biayanya','Ide: tandai dulu','Jalankan solusinya','Kenapa lebih baik'] as const;

export type IntersectionFrame={
  part:number;title:string;text:string;
  box?:{kind:'Bayangkan'|'Biaya'|'Ingat';text:string};
  view:'statement'|'lists'|'grid'|'growth'|'versus'|'sorted';
  mark?:'given'|'yes'|'rules'|'example';
  code?:{of:Method;line:number};
  lists?:Lists;
  // i: posisi di nums1, j: posisi di nums2. matched: angka yang dipegang baru saja dinyatakan cocok.
  i?:number;j?:number;matched?:boolean;seen?:Seen;result?:number[];
  note?:string;
  counter?:{label:string;value:number}[];
  rows?:number;both?:boolean;calc?:string[];
  check?:{question:string;answer:boolean;hidden:string};
};

const show=(values:number[])=>`[${values.join(', ')}]`;
const end=(method:Method,of=lists)=>traceIntersection(of,method).at(-1)!;
export const bruteWork=end('brute').work, mapWork=end('map').work;
export const slowWork=(n:number)=>n*n, fastWork=(n:number)=>2*n;

const finish=(result:number[])=>result.length
  ?{title:`Hasilnya ${show(result)}`,text:`Semua sudah diperiksa. Yang ada di kedua daftar adalah **${show(result)}**, masing-masing ditulis sekali.`}
  :{title:'Hasilnya kosong',text:'Tidak ada satu pun angka yang muncul di kedua daftar, jadi hasilnya kosong: **[]**.'};

export function bruteFrames(pair:Lists=lists,part=1):IntersectionFrame[]{
  const [nums1,nums2]=pair;
  return traceIntersection(pair,'brute').map((step):IntersectionFrame=>{
    const base={part,view:'lists' as const,lists:pair,result:step.result,code:{of:'brute' as const,line:step.line},counter:[{label:'perbandingan',value:step.work}]};
    switch(step.kind){
      case 'compare':{
        const a=nums1[step.i], b=nums2[step.j], last=step.j===nums2.length-1;
        return {...base,i:step.i,j:step.j,matched:step.same,title:step.same?`${a} ada di kedua hari`:`${a} bukan ${b}`,
          text:`Pegang **${a}** dari Sabtu (indeks ${step.i}), bandingkan dengan **${b}** dari Minggu (indeks ${step.j}). ${step.same?'Sama! Tinggal cek apakah sudah pernah ditulis di hasil.':last?`Daftar Minggu habis, jadi ${a} hanya datang di hari Sabtu.`:'Beda, geser ke nomor berikutnya.'}`,
          check:{question:`Apakah nomor Sabtu di indeks ${step.i} sama dengan nomor Minggu di indeks ${step.j}?`,answer:step.same,hidden:`Cari ${a} di daftar Minggu`}};
      }
      case 'add':{
        const a=nums1[step.i];
        return {...base,i:step.i,j:step.j,matched:true,title:step.fresh?`Tulis ${a} di hasil`:`${a} sudah ada di hasil`,
          text:step.fresh?`Nomor **${a}** belum ada di hasil, jadi tulis. Tidak perlu melanjutkan daftar Minggu untuk nomor ini.`:`Nomor **${a}** tercatat dua kali di hari Sabtu. Hasil tidak boleh berisi kembaran, jadi kali ini dilewati.`};
      }
      case 'return':return {...base,...finish(step.result)};
      default:throw new Error('Langkah tidak dikenal: '+step.kind);
    }
  });
}

export function mapFrames(pair:Lists=lists,part=4):IntersectionFrame[]{
  const [nums1,nums2]=pair;
  return traceIntersection(pair,'map').map((step):IntersectionFrame=>{
    const base={part,view:'lists' as const,lists:pair,seen:step.seen,result:step.result,code:{of:'map' as const,line:step.line},counter:[{label:'langkah',value:step.work},{label:'isi hasil',value:step.result.length}]};
    switch(step.kind){
      case 'mark':{
        const a=nums1[step.i];
        return {...base,i:step.i,note:`tandai ${a}`,title:step.again?`${a} lagi, tetap true`:`Tandai ${a}`,
          text:step.again?`Nomor **${a}** sudah ditandai tadi. Menulis \`true\` sekali lagi tidak mengubah apa-apa, jadi kembaran di daftar Sabtu hilang dengan sendirinya.`:`Nomor **${a}** datang hari Sabtu. Tulis \`seen[${a}] = true\`, artinya: masih berhak dapat suvenir.`};
      }
      case 'ask':{
        const b=nums2[step.j];
        const [title,text]=step.state==='open'?[`${b}: masih berhak`,`Nomor **${b}** datang hari Minggu. \`seen[${b}]\` bernilai **true**: dia juga datang Sabtu dan belum mengambil suvenir.`]
          :step.state==='taken'?[`${b}: sudah pernah diambil`,`\`seen[${b}]\` bernilai **false** karena sudah dimatikan tadi. Lewati, supaya ${b} tidak masuk hasil dua kali.`]
          :[`${b}: tidak datang Sabtu`,`Nomor **${b}** tidak ada di catatan. Di Go, membaca key yang tidak ada pada \`map[int]bool\` menghasilkan **false**, jadi otomatis dilewati.`];
        return {...base,j:step.j,note:`seen[${b}]?`,title,text,
          check:{question:`Apakah ${b} masuk ke hasil sekarang?`,answer:step.state==='open',hidden:`Nomor ${b} datang hari Minggu`}};
      }
      case 'take':{
        const b=nums2[step.j];
        return {...base,j:step.j,matched:true,note:`${b} → hasil`,title:`${b} masuk hasil, lalu dimatikan`,text:`Dua hal terjadi: \`seen[${b}]\` diubah jadi **false**, dan ${b} ditulis di hasil. Kalau ${b} muncul lagi, dia sudah tidak berhak.`};
      }
      case 'return':return {...base,...finish(step.result)};
      default:throw new Error('Langkah tidak dikenal: '+step.kind);
    }
  });
}

const [sat,sun]=lists, marked=mapFrames().filter(f=>f.i!==undefined).at(-1)!.seen!;
const flipped=mapFrames().find(f=>f.matched)!;
const n=apart[0].length, m=apart[1].length;

export const frames:IntersectionFrame[]=[
  {part:0,view:'statement',title:'Soal aslinya',text:'Ini teks asli soalnya dalam bahasa Inggris. Baca sekali dulu, lalu kita bongkar per kalimat.'},
  {part:0,view:'statement',mark:'given',title:'Apa yang kita punya?',text:'“Diberikan dua array bilangan bulat, `nums1` dan `nums2`.” Panjangnya boleh beda, dan isinya boleh ada yang kembar.'},
  {part:0,view:'statement',mark:'yes',title:'Apa yang diminta?',text:'“Kembalikan array berisi **irisan** keduanya.” Irisan artinya nilai yang muncul di **dua-duanya**. Kali ini jawabannya bukan true/false, tapi daftar.'},
  {part:0,view:'statement',mark:'rules',title:'Apa batasannya?',text:'“Tiap elemen di hasil harus **unik**, dan urutannya bebas.” Jadi walaupun angka 2 muncul berkali-kali, di hasil cukup ditulis sekali.',box:{kind:'Ingat',text:'Ada dua tugas: temukan yang sama, dan cegah kembaran di hasil.'}},
  {part:0,view:'statement',mark:'example',title:'Buktikan dengan contoh',text:'`[1,2,2,1]` dan `[2,2]`: angka 1 hanya ada di yang pertama, angka 2 ada di keduanya. Hasilnya `[2]`, bukan `[2,2]`.'},
  {part:0,view:'lists',lists,title:'Sekarang bayangkan acara dua hari',text:'Peserta yang datang **Sabtu dan Minggu** dapat satu suvenir. Kamu pegang daftar nomor peserta tiap hari. Ada yang tercatat dua kali karena keluar masuk gedung.',box:{kind:'Bayangkan',text:'nums1 = daftar Sabtu. nums2 = daftar Minggu. Hasil = yang dapat suvenir, satu orang satu kali.'}},

  {part:1,view:'lists',lists,result:[],title:'Cara paling jujur: bandingkan semua',text:'Ambil satu nomor Sabtu, susuri seluruh daftar Minggu sampai ketemu yang sama. Kalau ketemu dan belum ada di hasil, tulis. Ulangi untuk nomor berikutnya.',code:{of:'brute',line:1},counter:[{label:'perbandingan',value:0}]},
  ...bruteFrames(),

  {part:2,view:'grid',rows:1,calc:[`pegang ${apart[0][0]} → ${m} perbandingan`],title:'Kapan paling melelahkan?',text:`Saat **tidak ada** yang sama, karena tiap nomor harus menyusuri daftar Minggu sampai habis. Andaikan Sabtu ${show(apart[0])} dan Minggu ${show(apart[1])}. Nomor pertama saja butuh **${m}** perbandingan.`,code:{of:'brute',line:5}},
  {part:2,view:'grid',rows:n,calc:[`${n} baris × ${m} kolom = ${n*m}`,'n × m → O(n × m)'],title:'Bentuknya persegi penuh',text:`Di Contains Duplicate bentuknya tangga, karena satu daftar dibandingkan dengan dirinya sendiri. Di sini dua daftar berbeda, jadi semua kotak terisi: **${n*m}** perbandingan.`,code:{of:'brute',line:5}},
  {part:2,view:'growth',calc:['n = m = 1.000','1.000 × 1.000 = 1.000.000'],title:'Daftar panjang jadi masalah',text:'Kedua daftar 10 kali lebih panjang berarti kerja 100 kali lebih banyak. Seribu peserta per hari sudah **sejuta** perbandingan.'},

  {part:3,view:'lists',lists,title:'Pertanyaan yang diulang',text:'Untuk tiap orang, pertanyaannya selalu: **“nomor ini ada di daftar satunya?”** Itu pertanyaan “pernah lihat?” dari Contains Duplicate. Jadi catat dulu satu daftar, lalu tanyakan daftar yang lain.'},
  {part:3,view:'lists',lists,seen:marked,title:'Tandai semua yang datang Sabtu',text:'Buat catatan `map[int]bool`: nomor → **masih berhak atau tidak**. Semua yang datang Sabtu ditandai `true`. Nomor 3 tercatat dua kali, tapi di catatan tetap satu.',code:{of:'map',line:3}},
  {part:3,view:'lists',lists,seen:flipped.seen,result:flipped.result,title:'Kuncinya: matikan setelah dipakai',text:'Begitu seseorang mengambil suvenir, ubah tandanya jadi `false`. Satu catatan jadi mengerjakan **dua tugas**: menemukan yang sama, dan mencegah kembaran di hasil.',code:{of:'map',line:11},box:{kind:'Ingat',text:'Tanpa trik ini, kamu perlu catatan kedua untuk mengingat siapa yang sudah masuk hasil.'}},

  ...mapFrames(),

  {part:5,view:'versus',title:'Adu di daftar yang sama',text:`Bandingkan semua butuh **${bruteWork} perbandingan**, pakai catatan **${mapWork} langkah** (${sat.length} menandai, ${sun.length} mengecek). Hasil keduanya ${show(end('brute').result)} dan ${show(end('map').result)}: urutannya beda, tapi sama-sama benar karena soalnya membebaskan urutan.`},
  {part:5,view:'growth',both:true,calc:['n menandai + m mengecek','→ O(n + m)'],title:'Adu dengan 1.000 peserta',text:'Kalau tidak ada yang sama: **1.000.000** perbandingan melawan **2.000** langkah. Tiap daftar dibaca sekali saja, jadi waktunya rata-rata **O(n + m)**.',box:{kind:'Biaya',text:'Memorinya O(n) untuk catatan nums1. Mau lebih hemat? Catat daftar yang lebih pendek.'}},
  {part:5,view:'sorted',title:'Jalan lain: kalau sudah terurut',text:'Kalau kedua daftar terurut, cukup dua penunjuk yang berjalan bersama: yang angkanya lebih kecil maju duluan. Tidak perlu catatan sama sekali. Inilah **two pointers**, topik modul berikutnya.'},
  {part:5,view:'lists',lists,seen:end('map').seen,result:end('map').result,title:'Yang dibawa pulang',text:'Untuk mencari yang sama di dua kumpulan: **catat yang satu, tanyakan yang lain**. Kalau hasilnya harus unik, matikan tandanya setelah dipakai.'},
];
