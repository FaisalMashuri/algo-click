// Bingkai pelajaran Valid Anagram. Bingkai eksekusi diturunkan dari traceAnagram(), tidak ditulis tangan.
import {traceAnagram,type Method,type Stock,type Words} from './anagram';

export const words:Words=['alam','lama'];
export const parts=['Bedah soalnya','Cocokkan satu-satu','Hitung biayanya','Ide: hitung stoknya','Jalankan solusinya','Kenapa lebih baik'] as const;

export type AnagramFrame={
  part:number;title:string;text:string;
  box?:{kind:'Bayangkan'|'Biaya'|'Ingat';text:string};
  view:'statement'|'words'|'looks'|'growth'|'versus'|'sorted';
  mark?:'given'|'yes'|'no'|'rules'|'example';
  code?:{of:Method;line:number};
  words?:Words;
  // s dan t: posisi huruf yang sedang dipegang. used: huruf t yang sudah dapat pasangan. moved: banyaknya huruf s yang sudah selesai.
  s?:number;t?:number;used?:number[];moved?:number;stock?:Stock;answer?:boolean;
  // note: label di atas huruf yang dipegang; harus aman dibaca sebelum menebak
  note?:string;
  counter?:{label:string;value:number}[];
  tidy?:boolean;both?:boolean;calc?:string[];
  check?:{question:string;answer:boolean;hidden:string};
};

const workOf=(method:Method)=>traceAnagram(words,method).at(-1)!.work;
export const bruteWork=workOf('brute'), countWork=workOf('count');
// Berapa huruf t yang dilihat untuk tiap huruf s.
export const looks=[...words[0]].map((_,i)=>traceAnagram(words,'brute').filter(s=>s.kind==='look'&&s.i===i).length);
export const slowWork=(n:number)=>n*(n+1)/2, fastWork=(n:number)=>2*n;

const lengthText=([s,t]:Words)=>s.length===t.length
  ?`Kedua kata sama-sama ${s.length} huruf. Belum tentu anagram, tapi boleh lanjut.`
  :`“${s}” punya ${s.length} huruf, “${t}” punya ${t.length}. Pasti ada huruf yang tersisa atau kurang.`;
const lengthTitle=([s,t]:Words)=>s.length===t.length?'Panjangnya sama':'Panjangnya beda';

export function bruteFrames(pair:Words=words,part=1):AnagramFrame[]{
  const [s,t]=pair;
  return traceAnagram(pair,'brute').map((step):AnagramFrame=>{
    const base={part,view:'words' as const,words:pair,used:step.used,code:{of:'brute' as const,line:step.line},counter:[{label:'huruf dilihat',value:step.work}]};
    if(step.kind==='length')return {...base,title:lengthTitle(pair),text:lengthText(pair)};
    if(step.kind==='look'){
      const a=s[step.i], b=t[step.j];
      return {...base,s:step.i,t:step.j,moved:step.i,
        title:step.result==='same'?`${a} ketemu, coret`:step.result==='used'?`${b} ini sudah dicoret`:`${a} bukan ${b}`,
        text:step.result==='same'?`Huruf **${a}** cocok dengan huruf di indeks ${step.j} pada “${t}”. Coret supaya tidak dipakai dua kali.`
          :step.result==='used'?`Huruf di indeks ${step.j} sudah dipasangkan dengan huruf lain, jadi tidak boleh dipakai lagi. Tetap makan waktu, karena harus dilewati.`
          :`Kamu mencari **${a}**, yang ada di indeks ${step.j} adalah **${b}**. Geser ke huruf berikutnya.`,
        check:{question:`Bisakah huruf ${a} dipasangkan dengan huruf di indeks ${step.j}?`,answer:step.result==='same',hidden:`Cari pasangan untuk ${a}`}};
    }
    if(step.kind==='return'){
      if(step.why==='missing')return {...base,s:step.i,moved:step.i,answer:false,title:'Jawabannya false',text:`Semua huruf “${t}” sudah dilihat dan tidak ada **${s[step.i!]}** yang tersisa. Satu huruf tanpa pasangan sudah cukup untuk menjawab **false**.`};
      if(step.why==='length')return {...base,answer:false,title:'Jawabannya false',text:'Panjangnya beda, jadi tidak perlu melihat satu huruf pun. Jawabannya **false**.'};
      return {...base,moved:s.length,answer:true,title:'Jawabannya true',text:'Setiap huruf dapat tepat satu pasangan dan tidak ada yang tersisa. Jawabannya **true**.'};
    }
    throw new Error('Langkah tidak dikenal: '+step.kind);
  });
}

export function countFrames(pair:Words=words,part=4):AnagramFrame[]{
  const [s,t]=pair;
  return traceAnagram(pair,'count').map((step):AnagramFrame=>{
    const base={part,view:'words' as const,words:pair,used:step.used,moved:s.length,stock:step.stock,code:{of:'count' as const,line:step.line},counter:[{label:'langkah stok',value:step.work}]};
    const left=(letter:string)=>step.stock.find(([l])=>l===letter)?.[1]??0;
    switch(step.kind){
      case 'length':return {...base,moved:0,title:lengthTitle(pair),text:lengthText(pair)};
      case 'add':{
        const a=s[step.i];
        return {...base,s:step.i,moved:step.i,note:`${a} +1`,title:`Stok ${a} jadi ${left(a)}`,text:`Ambil huruf **${a}** dari “${s}” dan taruh di tumpukannya. Stok ${a} sekarang **${left(a)}**.`};
      }
      case 'need':{
        const b=t[step.j];
        return {...base,t:step.j,note:`butuh ${b}`,title:`Butuh ${b}: stoknya ${left(b)}`,text:`Sekarang susun “${t}”. Huruf berikutnya **${b}**. Tidak perlu mencari di kata pertama, cukup lihat tumpukannya: **stok ${b} masih ada?**`,
          check:{question:`Apakah stok ${b} masih ada?`,answer:step.ok,hidden:`Butuh huruf ${b}`}};
      }
      case 'take':{
        const b=t[step.j];
        return {...base,t:step.j,note:`${b} −1`,title:`Pakai satu ${b}, sisa ${left(b)}`,text:`Stok ${b} ada, jadi ambil satu. Sisanya **${left(b)}**.`};
      }
      case 'return':
        if(step.why==='length')return {...base,moved:0,answer:false,title:'Jawabannya false',text:'Panjangnya beda, jadi tidak perlu menghitung stok sama sekali. Jawabannya **false**.'};
        if(step.why==='missing')return {...base,t:step.j,answer:false,title:`Stok ${t[step.j!]} habis: false`,text:`“${t}” butuh **${t[step.j!]}** lagi, padahal “${s}” tidak punya sebanyak itu. Jawabannya **false**, dan huruf sisanya tidak perlu dicek.`};
        return {...base,answer:true,title:'Semua stok habis terpakai: true',text:'Semua kebutuhan terpenuhi. Karena panjang kedua kata sama, stoknya juga pasti **habis tepat nol**. Jawabannya **true**.'};
      case 'look':throw new Error('Langkah tidak dikenal: look');
    }
  });
}

const n=words[0].length;
const afterAdd=countFrames().filter(f=>f.s!==undefined).at(-1)!.stock;

export const frames:AnagramFrame[]=[
  {part:0,view:'statement',title:'Soal aslinya',text:'Ini teks asli soalnya dalam bahasa Inggris. Baca sekali dulu, lalu kita bongkar per kalimat.'},
  {part:0,view:'statement',mark:'given',title:'Apa yang kita punya?',text:'“Diberikan dua string `s` dan `t`.” String adalah deretan huruf, dan tiap huruf punya indeks mulai dari 0, sama seperti array.'},
  {part:0,view:'statement',mark:'yes',title:'Apa itu anagram?',text:'“Kembalikan `true` kalau `t` adalah **anagram** dari `s`.” Anagram berarti huruf-hurufnya sama persis, hanya **urutannya** yang boleh beda. Semua huruf harus terpakai, masing-masing satu kali.'},
  {part:0,view:'statement',mark:'no',title:'Kapan jawabannya false?',text:'“Dan `false` kalau bukan.” Contohnya `rat` dan `car`: huruf c tidak ada di `rat`, dan huruf t tidak terpakai.'},
  {part:0,view:'statement',mark:'rules',title:'Apa batasannya?',text:'“`s` dan `t` hanya berisi huruf kecil a sampai z.” Jadi paling banyak ada **26 jenis huruf**. Simpan fakta ini, nanti berguna.'},
  {part:0,view:'statement',mark:'example',title:'Buktikan dengan contoh',text:'`anagram` punya a tiga kali, lalu n, g, r, m masing-masing sekali. `nagaram` juga persis begitu, jadi jawabannya `true`.'},
  {part:0,view:'words',words,title:'Sekarang bayangkan magnet huruf',text:'Di pintu kulkas ada magnet yang membentuk kata **alam**. Pertanyaannya: kalau dibongkar, bisakah magnet yang sama disusun jadi **lama**, tanpa sisa dan tanpa beli magnet baru?',box:{kind:'Bayangkan',text:'s = magnet yang kamu punya. t = kata yang mau disusun. true = pas, tidak kurang dan tidak sisa.'}},

  {part:1,view:'words',words,title:'Cara paling jujur: cari pasangannya',text:'Ambil satu huruf dari kata pertama, lalu susuri kata kedua sampai ketemu huruf yang sama. Ketemu? **Coret**, supaya tidak dipakai dua kali. Ulangi untuk huruf berikutnya. Ini **brute force**.',code:{of:'brute',line:1},counter:[{label:'huruf dilihat',value:0}]},
  ...bruteFrames(),

  {part:2,view:'looks',calc:[...words[0]].map((l,i)=>`cari ${l} → ${looks[i]} huruf dilihat`),title:'Berapa huruf yang dilihat?',text:`Tinggi tumpukan menunjukkan berapa huruf “${words[1]}” yang harus dilihat untuk tiap huruf “${words[0]}”. Totalnya **${bruteWork}**.`,code:{of:'brute',line:9}},
  {part:2,view:'looks',tidy:true,calc:['1 + 2 + 3 + 4 = 10','n(n + 1) ÷ 2'],title:'Urutkan, muncul tangga',text:'Kalau katanya memang anagram, tiap posisi di kata kedua dicoret tepat sekali. Mencoret posisi ke-1 butuh 1 kali lihat, posisi ke-2 butuh 2, dan seterusnya. Jadi totalnya selalu **1 + 2 + … + n**, apa pun urutan hurufnya.'},
  {part:2,view:'growth',calc:['n = 1.000','n(n + 1) ÷ 2 = 500.500','→ O(n²)'],title:'Teks panjang jadi masalah',text:'Teks 10 kali lebih panjang berarti kerja sekitar 100 kali lebih banyak: **O(n²)**.',box:{kind:'Biaya',text:'Memori tambahannya O(n), untuk menandai huruf mana yang sudah dicoret.'}},

  {part:3,view:'words',words,title:'Apa yang sebenarnya penting?',text:'Anagram tidak peduli urutan. Jadi posisi huruf tidak perlu dicari. Yang menentukan hanya: **tiap huruf ada berapa?**'},
  {part:3,view:'words',words:['aab','abb'],title:'Set saja tidak cukup',text:'Di Contains Duplicate kita cukup mencatat “pernah lihat”. Di sini tidak bisa: `aab` dan `abb` sama-sama berisi huruf {a, b}, padahal **bukan** anagram. Yang berbeda adalah **jumlahnya**.',box:{kind:'Ingat',text:'Set menjawab “ada atau tidak”. Untuk “ada berapa” kita butuh map: huruf → jumlah.'}},
  {part:3,view:'words',words,moved:n,stock:afterAdd,title:'Tumpuk per huruf',text:'Bongkar kata pertama dan tumpuk magnetnya per huruf. Tinggi tumpukan = stok huruf itu. Mencatat jumlah kemunculan seperti ini disebut **frequency counter**.',code:{of:'count',line:5}},
  {part:3,view:'words',words,moved:n,stock:afterAdd,title:'Lalu pakai stoknya',text:'Susun kata kedua sambil **mengurangi** stok. Butuh huruf yang stoknya nol? Langsung jawab `false`. Sebelum semua itu, cek dulu panjang kedua kata, karena kalau beda sudah pasti bukan anagram.',code:{of:'count',line:2}},

  ...countFrames(),

  {part:5,view:'versus',title:'Adu di kata yang sama',text:`Untuk kata ${n} huruf: cari satu-satu melihat **${bruteWork} huruf**, sedangkan hitung stok butuh **${countWork} langkah**, yaitu ${n} kali menambah dan ${n} kali mengurangi. Hampir sama, karena katanya pendek.`},
  {part:5,view:'growth',both:true,calc:['n menambah + n mengurangi = 2n','→ O(n)'],title:'Adu dengan 1.000 huruf',text:'Balok merah mencari satu-satu, balok hijau menghitung stok. Untuk 1.000 huruf: **500.500** melawan **2.000**. Tiap kata hanya dibaca sekali, jadi waktunya **O(n)**.',box:{kind:'Biaya',text:'Memorinya O(1): tumpukannya paling banyak 26 jenis, sepanjang apa pun katanya. Karena itu banyak orang memakai array 26 angka sebagai pengganti map.'}},
  {part:5,view:'sorted',title:'Jalan lain: urutkan keduanya',text:'Kalau huruf kedua kata diurutkan, anagram jadi **kata yang sama persis**. Kodenya pendek dan mudah dibaca, tapi mengurutkan butuh **O(n log n)**, lebih lambat dari menghitung.'},
  {part:5,view:'words',words,used:[0,1,2,3],moved:n,answer:true,title:'Yang dibawa pulang',text:'Kalau urutan tidak penting dan yang ditanya adalah **“jumlahnya sama atau tidak?”**, hitung frekuensinya. Tambah untuk yang satu, kurangi untuk yang lain.'},
];
