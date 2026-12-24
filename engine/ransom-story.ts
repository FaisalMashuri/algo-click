// Bingkai pelajaran Ransom Note. Bingkai eksekusi diturunkan dari traceRansom(), tidak ditulis tangan.
import type {Method,Stock} from './anagram';
import {traceRansom,type Pair} from './ransom';

export const pair:Pair=['kaku','kakatua'];
export const parts=['Bedah soalnya','Cari satu-satu','Hitung biayanya','Ide: gunting dulu semua','Jalankan solusinya','Kenapa lebih baik'] as const;

export type RansomFrame={
  part:number;title:string;text:string;
  box?:{kind:'Bayangkan'|'Biaya'|'Ingat';text:string};
  view:'statement'|'words'|'looks'|'growth'|'versus';
  mark?:'given'|'yes'|'rules'|'example';
  code?:{of:Method;line:number};
  pair?:Pair;
  // i: huruf surat yang dipegang, j: huruf majalah. placed: banyaknya huruf surat yang sudah tertempel. cut: huruf majalah yang sudah masuk stok.
  i?:number;j?:number;used?:number[];placed?:number;cut?:number;stock?:Stock;answer?:boolean;
  note?:string;
  counter?:{label:string;value:number}[];
  both?:boolean;calc?:string[];
  check?:{question:string;answer:boolean;hidden:string};
};

const brute=traceRansom(pair,'brute');
export const bruteWork=brute.at(-1)!.work, countWork=traceRansom(pair,'count').at(-1)!.work;
// Berapa huruf majalah yang dilihat untuk tiap huruf surat.
export const looks=[...pair[0]].map((_,i)=>brute.filter(s=>s.kind==='look'&&s.i===i).length);

export function bruteFrames(words:Pair=pair,part=1):RansomFrame[]{
  const [note,magazine]=words;
  return traceRansom(words,'brute').map((step):RansomFrame=>{
    const base={part,view:'words' as const,pair:words,used:step.used,code:{of:'brute' as const,line:step.line},counter:[{label:'huruf dilihat',value:step.work}]};
    if(step.kind==='look'){
      const a=note[step.i], b=magazine[step.j];
      return {...base,i:step.i,j:step.j,placed:step.i,
        title:step.result==='same'?`${a} ketemu, gunting`:step.result==='used'?`${b} ini sudah digunting`:`${a} bukan ${b}`,
        text:step.result==='same'?`Surat butuh **${a}**, dan ada di indeks ${step.j} majalah. Gunting dan tempel. Huruf ini tidak bisa dipakai lagi.`
          :step.result==='used'?`Huruf di indeks ${step.j} sudah berlubang karena digunting tadi. Tetap harus dilewati, jadi tetap makan waktu.`
          :`Surat butuh **${a}**, yang ada di indeks ${step.j} adalah **${b}**. Geser ke huruf berikutnya.`,
        check:{question:`Bisakah huruf di indeks ${step.j} majalah digunting untuk ${a}?`,answer:step.result==='same',hidden:`Cari huruf ${a} di majalah`}};
    }
    if(step.kind==='return')return step.answer
      ?{...base,placed:note.length,answer:true,title:'Jawabannya true',text:'Semua huruf surat sudah tertempel. Kalau majalahnya masih punya huruf sisa, tidak masalah. Jawabannya **true**.'}
      :{...base,i:step.i,placed:step.i,answer:false,title:'Jawabannya false',text:`Seluruh majalah sudah disusuri dan tidak ada **${note[step.i!]}** yang tersisa. Suratnya tidak bisa selesai, jadi jawabannya **false**.`};
    throw new Error('Langkah tidak dikenal: '+step.kind);
  });
}

export function countFrames(words:Pair=pair,part=4):RansomFrame[]{
  const [note,magazine]=words;
  return traceRansom(words,'count').map((step):RansomFrame=>{
    const base={part,view:'words' as const,pair:words,cut:magazine.length,stock:step.stock,code:{of:'count' as const,line:step.line},counter:[{label:'langkah stok',value:step.work}]};
    const left=(letter:string)=>step.stock.find(([l])=>l===letter)?.[1]??0;
    switch(step.kind){
      case 'add':{
        const b=magazine[step.j];
        return {...base,j:step.j,cut:step.j,placed:0,note:`${b} +1`,title:`Stok ${b} jadi ${left(b)}`,text:`Gunting huruf **${b}** dari majalah dan taruh di tumpukannya. Sekarang \`seen['${b}']\` = **${left(b)}**.`};
      }
      case 'need':{
        const a=note[step.i];
        return {...base,i:step.i,placed:step.i,note:`butuh ${a}`,title:`Butuh ${a}: stoknya ${left(a)}`,text:`Huruf surat berikutnya **${a}**. Majalahnya tidak perlu dibuka lagi, cukup lihat tumpukannya: **stok ${a} masih ada?**`,
          check:{question:`Apakah stok ${a} masih ada?`,answer:step.ok,hidden:`Butuh huruf ${a}`}};
      }
      case 'take':{
        const a=note[step.i];
        return {...base,i:step.i,placed:step.i+1,note:`${a} −1`,title:`Tempel satu ${a}, sisa ${left(a)}`,text:`Stok ${a} ada. Ambil satu dan tempel ke surat. Sisanya **${left(a)}**.`};
      }
      case 'return':{
        if(!step.answer)return {...base,i:step.i,placed:step.i,answer:false,title:`Stok ${note[step.i!]} habis: false`,text:`Surat masih butuh **${note[step.i!]}**, tapi tumpukannya kosong. Jawabannya **false**, dan sisa suratnya tidak perlu dicek.`};
        const rest=step.stock.filter(([,n])=>n).map(([l,n])=>`${l}×${n}`).join(', ');
        return {...base,placed:note.length,answer:true,title:'Suratnya jadi: true',text:rest?`Semua huruf surat tertempel. Stok masih tersisa (${rest}) dan itu **boleh**. Jawabannya **true**.`:'Semua huruf surat tertempel dan stoknya kebetulan pas habis. Jawabannya **true**.'};
      }
      case 'look':throw new Error('Langkah tidak dikenal: look');
    }
  });
}

const [note,magazine]=pair;
const full=countFrames().filter(f=>f.j!==undefined).at(-1)!.stock;

export const frames:RansomFrame[]=[
  {part:0,view:'statement',title:'Soal aslinya',text:'Ini teks asli soalnya dalam bahasa Inggris. Baca sekali dulu, lalu kita bongkar per kalimat.'},
  {part:0,view:'statement',mark:'given',title:'Apa yang kita punya?',text:'“Diberikan dua string, `ransomNote` dan `magazine`.” Ransom note adalah surat kaleng: pesan yang disusun dari huruf guntingan majalah supaya tulisan tangannya tidak dikenali.'},
  {part:0,view:'statement',mark:'yes',title:'Apa yang diminta?',text:'“Kembalikan `true` kalau `ransomNote` bisa disusun dari huruf-huruf `magazine`, dan `false` kalau tidak.” Perhatikan **arahnya**: majalah menyediakan, surat memakai.'},
  {part:0,view:'statement',mark:'rules',title:'Apa batasannya?',text:'“Tiap huruf di `magazine` hanya boleh dipakai **satu kali**.” Surat `aa` butuh dua huruf a, sedangkan majalah `ab` cuma punya satu, jadi `false`.'},
  {part:0,view:'statement',mark:'example',title:'Buktikan dengan contoh',text:'Surat `aa`, majalah `aab`: huruf a ada dua, cukup. Huruf b tersisa, dan itu tidak dilarang. Jawabannya `true`.',box:{kind:'Ingat',text:'Ini bedanya dengan Valid Anagram: di sana harus pas, di sini **boleh sisa**.'}},
  {part:0,view:'words',pair,title:'Sekarang pegang guntingnya',text:`Kamu mau menulis **${note}**, dan majalah yang ada bertuliskan **${magazine}**. Bisa selesai atau tidak?`,box:{kind:'Bayangkan',text:'magazine = persediaan. ransomNote = kebutuhan. true = kebutuhan tidak melebihi persediaan untuk setiap huruf.'}},

  {part:1,view:'words',pair,title:'Cara paling jujur: susuri majalahnya',text:'Ambil satu huruf surat, susuri majalah dari awal sampai ketemu, lalu gunting. Untuk huruf berikutnya, **mulai lagi dari awal majalah**. Ini **brute force**.',code:{of:'brute',line:1},counter:[{label:'huruf dilihat',value:0}]},
  ...bruteFrames(),

  {part:2,view:'looks',calc:[...[...note].map((l,i)=>`cari ${l} → ${looks[i]} huruf dilihat`),`${looks.join(' + ')} = ${bruteWork}`],title:'Berapa huruf yang dilihat?',text:`Tinggi tumpukan menunjukkan berapa huruf majalah yang dilihat untuk tiap huruf surat. Huruf **u** paling mahal karena letaknya jauh di belakang. Totalnya **${bruteWork}**.`,code:{of:'brute',line:6}},
  {part:2,view:'looks',calc:['n = panjang surat','m = panjang majalah','paling sial ≈ n × m → O(n × m)'],title:'Dua ukuran, bukan satu',text:'Kedua kata panjangnya boleh beda, jadi kita butuh dua huruf: **n** untuk surat dan **m** untuk majalah. Kasus sialnya, tiap huruf surat menyusuri hampir seluruh majalah. Itu **O(n × m)**.'},
  {part:2,view:'growth',calc:['n = m = 1.000, semua terpakai','1 + 2 + … + 1.000 = 500.500'],title:'Teks panjang jadi masalah',text:'Contoh di gambar: surat dan majalah sama panjang dan semua hurufnya terpakai. Teks 10 kali lebih panjang, kerjanya sekitar 100 kali lebih banyak.',box:{kind:'Biaya',text:'Memori tambahannya O(m), untuk menandai huruf majalah yang sudah digunting.'}},

  {part:3,view:'words',pair,title:'Apa yang diulang-ulang?',text:'Tiap huruf surat membuat kita membaca majalah dari awal lagi. Padahal isi majalahnya tidak berubah. Cukup dibaca **sekali**, asal hasilnya diingat.'},
  {part:3,view:'words',pair,cut:magazine.length,stock:full,title:'Gunting semuanya, tumpuk per huruf',text:'Gunting seluruh majalah dan tumpuk per huruf. Ini **frequency counter** yang sama dengan Valid Anagram: huruf → jumlah. Di kode, tumpukannya bernama `seen`.',code:{of:'count',line:2}},
  {part:3,view:'words',pair,cut:magazine.length,stock:full,title:'Persediaan dulu, baru kebutuhan',text:'Urutannya: hitung **majalah** dulu, lalu kurangi dengan **surat**. Begitu ada huruf yang stoknya nol, jawab `false`. Kalau surat sampai selesai, jawab `true`.',box:{kind:'Ingat',text:'Cek panjang tidak wajib di sini, karena sisa huruf memang boleh. Kalau mau, `len(ransomNote) > len(magazine)` bisa jadi jalan pintas untuk langsung menjawab false.'},code:{of:'count',line:8}},

  ...countFrames(),

  {part:5,view:'versus',title:'Adu di kata yang sama',text:`Di contoh ini: cari satu-satu melihat **${bruteWork} huruf**, hitung stok butuh **${countWork} langkah** (${magazine.length} menggunting, ${note.length} menempel). Hampir sama, karena teksnya pendek.`},
  {part:5,view:'growth',both:true,calc:['m menggunting + n menempel','→ O(n + m)'],title:'Adu dengan 1.000 huruf',text:'Balok merah menyusuri majalah berulang kali, balok hijau menghitung stok: **500.500** melawan **2.000**. Majalah dan surat masing-masing dibaca paling banyak sekali, jadi waktunya **O(n + m)**.',box:{kind:'Biaya',text:'Memorinya O(1), karena huruf a–z paling banyak 26 tumpukan, sepanjang apa pun majalahnya.'}},
  {part:5,view:'words',pair,used:brute.at(-1)!.used,placed:note.length,answer:true,title:'Yang dibawa pulang',text:'Kalau soalnya berbunyi **“cukup atau tidak?”**, pisahkan persediaan dan kebutuhan. Hitung persediaannya sekali, lalu kurangi satu per satu. Pas atau boleh sisa? Itu yang membedakan Valid Anagram dan Ransom Note.'},
];
