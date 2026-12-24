// Bingkai pelajaran Contains Duplicate. Bingkai eksekusi diturunkan dari traceDuplicate(), tidak ditulis tangan.
import {traceDuplicate,type Method} from './duplicate';

export const queue=[41,18,27,35,18];
// Antrean tanpa kembaran: kasus terburuk, dipakai saat menghitung biaya.
export const distinct=[41,18,27,35,52];
export const parts=['Bedah soalnya','Coba semua','Hitung biayanya','Ide: cukup ingat','Jalankan solusinya','Kenapa lebih baik'] as const;

export type DupFrame={
  part:number;title:string;text:string;
  box?:{kind:'Bayangkan'|'Biaya'|'Ingat';text:string};
  view:'statement'|'queue'|'stairs'|'growth'|'drawers'|'versus'|'sorted';
  mark?:'given'|'yes'|'no'|'example';
  code?:{of:Method;line:number};
  // held: tiket yang sedang diperiksa. seen: isi catatan. answer: jawaban akhir kalau sudah ada.
  held?:number[];seen?:number[];answer?:boolean;
  counter?:{label:string;value:number}[];
  rows?:number;both?:boolean;calc?:string[];
  check?:{question:string;answer:boolean;hidden:string};
};

const n=distinct.length, worst=n*(n-1)/2;
const checksOf=(numbers:number[],method:Method)=>traceDuplicate(numbers,method).at(-1)!.checks;
export const bruteChecks=checksOf(queue,'brute'), setLookups=checksOf(queue,'set');

export function bruteFrames(numbers:number[]=queue,part=1):DupFrame[]{
  const count=numbers.length;
  return traceDuplicate(numbers,'brute').map((s):DupFrame=>{
    const base={part,view:'queue' as const,code:{of:'brute' as const,line:s.line},counter:[{label:'perbandingan',value:s.checks}]};
    if(s.kind==='compare'){
      const a=numbers[s.i], b=numbers[s.j];
      const after=s.same?'Kembar! Tidak perlu lanjut mencari.'
        :s.j<count-1?`Tetap pegang ${a}, bandingkan dengan tiket berikutnya.`
        :s.i<count-2?`Tiket ${a} di indeks ${s.i} sudah dibandingkan dengan semua tiket di belakangnya. Pindah ke tiket berikutnya.`
        :'Ini pasangan terakhir yang bisa dibandingkan.';
      return {...base,held:[s.i,s.j],title:s.same?`${a} = ${b}, kembar!`:`${a} dan ${b} berbeda`,
        text:`Bandingkan tiket **${a}** (indeks ${s.i}) dengan tiket **${b}** (indeks ${s.j}). ${after}`,
        check:{question:`Apakah tiket di indeks ${s.i} dan indeks ${s.j} kembar?`,answer:s.same,hidden:`Bandingkan indeks ${s.i} dan ${s.j}`}};
    }
    const held=s.kind==='return'?s.held:[];
    return held.length?{...base,held,answer:true,title:'Jawabannya true',text:`Nomor **${numbers[held[0]]}** muncul dua kali. Satu pasang kembar sudah cukup untuk menjawab **true**, jadi pencarian berhenti di sini.`}
      :{...base,answer:false,title:'Jawabannya false',text:'Semua pasangan sudah dibandingkan dan tidak ada yang kembar. Baru sekarang kita boleh menjawab **false**.'};
  });
}

export function setFrames(numbers:number[]=queue,part=4):DupFrame[]{
  return traceDuplicate(numbers,'set').map((s):DupFrame=>{
    const base={part,view:'queue' as const,seen:s.seen,code:{of:'set' as const,line:s.line},counter:[{label:'cek catatan',value:s.checks},{label:'isi catatan',value:s.seen.length}]};
    if(s.kind==='lookup'){
      const v=numbers[s.i];
      return {...base,held:[s.i],title:`Tiket ${v}: sudah pernah lewat?`,text:`Orang di indeks ${s.i} menunjukkan tiket **${v}**. Penjaga tidak menengok antrean lagi. Dia cukup bertanya ke catatan: **${v} sudah ada?**`,
        check:{question:`Apakah ${v} sudah ada di catatan?`,answer:s.found,hidden:`Tiket ${v} datang`}};
    }
    if(s.kind==='insert'){
      const v=numbers[s.i];
      return {...base,held:[s.i],title:`${v} belum ada, catat`,text:`Nomor ${v} belum pernah lewat. Tulis **${v}** di catatan, lalu panggil orang berikutnya.`};
    }
    const at=s.kind==='return'?s.held[0]:undefined;
    return at===undefined?{...base,answer:false,title:'Jawabannya false',text:'Semua tiket sudah lewat dan tidak satu pun ditemukan di catatan. Semuanya berbeda, jadi jawabannya **false**.'}
      :{...base,held:[at],answer:true,title:`${numbers[at]} sudah ada di catatan!`,text:`Nomor **${numbers[at]}** pernah lewat, berarti ini kembarannya. Jawabannya **true**. Catatan tidak tahu kembarannya ada di indeks berapa, dan soal ini memang tidak menanyakannya.`};
  });
}

export const frames:DupFrame[]=[
  {part:0,view:'statement',title:'Soal aslinya',text:'Ini teks asli soalnya dalam bahasa Inggris. Baca sekali dulu, lalu kita bongkar per kalimat.'},
  {part:0,view:'statement',mark:'given',title:'Apa yang kita punya?',text:'“Diberikan sebuah array bilangan bulat `nums`.” Array adalah deretan angka yang bernomor urut mulai dari 0. Kali ini tidak ada target, hanya deretannya.'},
  {part:0,view:'statement',mark:'yes',title:'Kapan jawabannya true?',text:'“Kembalikan `true` kalau ada nilai yang muncul **setidaknya dua kali**.” Satu nilai kembar sudah cukup. Tidak ditanya nilai yang mana atau di posisi berapa.'},
  {part:0,view:'statement',mark:'no',title:'Kapan jawabannya false?',text:'“Kembalikan `false` kalau **setiap** elemen berbeda.” Untuk menjawab ini kamu harus yakin tentang semuanya, bukan cuma sebagian.',box:{kind:'Ingat',text:'true butuh satu bukti. false butuh semuanya diperiksa.'}},
  {part:0,view:'statement',mark:'example',title:'Buktikan dengan contoh',text:'Angka 1 ada di indeks 0 dan di indeks 3. Itu sudah dua kali, jadi jawabannya `true`.'},
  {part:0,view:'queue',title:'Sekarang bayangkan pintu konser',text:'Kamu penjaga pintu. Tiap orang di antrean membawa tiket bernomor. Kalau ada dua tiket bernomor sama, salah satunya pasti salinan. Tugasmu menjawab satu hal: **ada nomor yang kembar atau tidak?**',box:{kind:'Bayangkan',text:'Deretan angka = nomor tiket di antrean. true = ada tiket kembar. false = semua berbeda.'}},

  {part:1,view:'queue',title:'Cara paling jujur: bandingkan semua',text:'Pegang tiket pertama, bandingkan dengan setiap tiket di belakangnya. Tidak ada yang sama? Pegang tiket kedua, ulangi. Cara ini disebut **brute force**: tidak cerdik, tapi pasti benar.',code:{of:'brute',line:1},counter:[{label:'perbandingan',value:0}]},
  ...bruteFrames(),

  {part:2,view:'stairs',rows:1,calc:[`pegang ${distinct[0]} → ${n-1} perbandingan`],title:'Kapan paling melelahkan?',text:`Justru saat **tidak ada** yang kembar, karena kamu tidak pernah boleh berhenti lebih awal. Andaikan tiket terakhir bernomor ${distinct[n-1]}, jadi semuanya berbeda. Tiket pertama saja butuh **${n-1}** perbandingan.`,code:{of:'brute',line:3}},
  {part:2,view:'stairs',rows:n-1,calc:[...distinct.slice(0,-1).map((v,i)=>`pegang ${v} → ${n-1-i}`),`4 + 3 + 2 + 1 = ${worst}`],title:'Bentuknya seperti tangga',text:`Tiap baris berkurang satu, karena pasangan yang sudah dibandingkan tidak perlu diulang. Totalnya **${worst}** perbandingan untuk ${n} tiket. Rumusnya **n(n−1)/2**.`,code:{of:'brute',line:4}},
  {part:2,view:'growth',calc:['n = 1.000','n(n − 1) ÷ 2 = 499.500','→ O(n²)'],title:'Antrean panjang jadi masalah',text:'Antrean 10 kali lebih panjang berarti kerja sekitar 100 kali lebih banyak. Itulah **O(n²)**: yang menentukan adalah n × n.',box:{kind:'Biaya',text:'Memori tambahannya O(1): cukup mengingat dua posisi, i dan j.'}},

  {part:3,view:'queue',held:[4],title:'Apa yang sebenarnya diulang?',text:'Saat tiket 18 terakhir datang, pertanyaannya cuma: **nomor 18 pernah lewat atau belum?** Kamu sudah melihat semua tiket di depannya, tapi tidak mengingatnya, jadi terpaksa membandingkan lagi.'},
  {part:3,view:'queue',held:[1],seen:[41,18],title:'Bawa catatan nomor',text:'Setiap tiket yang lewat, tulis nomornya. Cukup **nomornya saja**, tanpa posisi. Kumpulan nilai tanpa kembaran seperti ini disebut **set**.',box:{kind:'Ingat',text:'Two Sum memakai map (harga → nomor rak) karena yang ditanya posisinya. Di sini cukup set, karena yang ditanya hanya “ada atau tidak”.'}},
  {part:3,view:'drawers',title:'Kenapa mengeceknya cepat?',text:'Catatannya disusun seperti **laci bernomor**. Nomor laci dihitung dari nomor tiket, jadi kamu langsung membuka laci yang tepat tanpa membaca seluruh isi catatan.',box:{kind:'Bayangkan',text:'Contoh di gambar: nomor laci = sisa pembagian dengan 7. Tiket 41 dan 27 sama-sama bersisa 6, jadi berbagi laci tapi tetap dibedakan nomornya. Ini model sederhana, bukan isi asli map di Go.'}},
  {part:3,view:'queue',seen:[],title:'Urutannya: cek dulu, baru catat',text:'Untuk tiap tiket: **cek** apakah nomornya sudah ada di catatan. Kalau ada, jawab `true`. Kalau belum, **catat**. Di Go, set dibuat dengan `map[int]struct{}`: yang dipakai hanya key-nya, dan nilainya kosong.',code:{of:'set',line:2}},

  ...setFrames(),

  {part:5,view:'versus',title:'Adu di antrean yang sama',text:`Di antrean ${queue.length} orang ini, bandingkan semua butuh **${bruteChecks} perbandingan**, pakai catatan hanya **${setLookups} kali cek**. Selisihnya masih tipis karena antreannya pendek.`},
  {part:5,view:'growth',both:true,calc:['n tiket × kerja tetap','= O(n)'],title:'Adu dengan 1.000 tiket',text:'Balok merah membandingkan semua, balok hijau pakai catatan. Kalau semua tiket berbeda: **499.500** perbandingan melawan **1.000** kali cek. Tiap tiket hanya didatangi sekali, jadi waktunya rata-rata **O(n)**.',box:{kind:'Biaya',text:'Bayarannya memori O(n): kalau semua tiket berbeda, semua nomornya ikut tercatat.'}},
  {part:5,view:'sorted',title:'Jalan tengah: urutkan dulu',text:'Kalau tiket diurutkan, yang kembar pasti **bersebelahan**, jadi cukup bandingkan tetangga. Waktunya **O(n log n)**: lebih lambat dari catatan, tapi jauh lebih cepat dari O(n²). Cocok kalau memori sempit dan urutan aslinya boleh diubah.'},
  {part:5,view:'versus',title:'Yang dibawa pulang',text:'Setiap kali muncul pertanyaan **“pernah lihat ini sebelumnya?”**, pikirkan set. Kamu menukar sedikit memori supaya tidak perlu melihat ke belakang berulang kali.'},
];
