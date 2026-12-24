// Bingkai-bingkai alur bergambar: bedah soal → brute force → hitung → masalahnya → solusi → hitung → banding.
// Bingkai eksekusi diturunkan dari trace(), jadi gambarnya tidak bisa menyimpang dari jalannya kode.
import {trace} from './trace';

export const shelf=[90,20,35,50,65];
export const goal=100;
export const parts=['Bedah soalnya','Coba semua','Hitung biayanya','Kenapa boros','Ide yang lebih pintar','Jalankan solusinya','Hitung lagi','Kenapa lebih baik'] as const;

export type Frame={
  part:number; title:string; text:string;
  box?:{kind:'Bayangkan'|'Biaya'|'Ingat';text:string};
  view:'statement'|'shelf'|'stairs'|'reads'|'growth'|'drawers'|'versus';
  // statement: bagian kalimat soal yang disorot
  mark?:'given'|'asked'|'rules'|'example';
  code?:{of:'brute'|'map';line:number};
  held?:number[]; result?:boolean; showSum?:boolean;
  notes?:[price:number,at:number][];
  counter?:{label:string;value:number}[];
  rows?:number; mirrored?:boolean; reads?:number[];
  seeking?:number;
  // baris hitungan yang muncul satu per satu di panel
  calc?:string[];
  // pertanyaan ya/tidak untuk mode tebak; answer = hasil langkah ini
  check?:{question:string;answer:boolean;hidden:string};
};

const brute=trace(shelf,goal,'brute'), map=trace(shelf,goal,'map');
export const bruteChecks=brute.filter(s=>s.operation==='COMPARE').length;
export const mapLookups=map.filter(s=>s.operation==='LOOKUP').length;
export const mapInserts=map.filter(s=>s.operation==='INSERT').length;

const n=shelf.length, worst=n*(n-1)/2;

const sumOf=(sum:number,target:number)=>sum===target?'pas sama dengan voucher!':sum>target?`lebih ${sum-target} dari voucher, jadi uangmu tidak cukup`:`kurang ${target-sum}, jadi voucher masih sisa dan hangus`;

export function bruteFrames(numbers:number[]=shelf,target=goal,part=1):Frame[]{
  let checks=0;
  const count=numbers.length;
  const out:Frame[]=trace(numbers,target,'brute').filter(s=>s.operation!=='INIT'&&s.i!==null).map(s=>{
    const i=s.i!, j=s.j!, a=numbers[i], b=numbers[j];
    if(s.operation==='COMPARE')checks++;
    const done=s.operation==='RETURN';
    const after=a+b===target?'Cocok! Perhatikan barisan kode yang menyala.'
      :j<count-1?`Jadi ${a} tetap dipegang, pasangannya diganti ke barang di rak berikutnya.`
      :i<count-2?`Semua pasangan untuk ${a} sudah dicoba dan gagal. Lepaskan ${a}, lalu pegang barang di rak berikutnya.`
      :'Ini pasangan terakhir yang bisa dicoba.';
    return {part,view:'shelf',held:[i,j],showSum:true,result:done,code:{of:'brute',line:s.line},
      counter:[{label:'pemeriksaan',value:checks}],
      check:done?undefined:{question:`Apakah ${a} + ${b} sama dengan ${target}?`,answer:a+b===target,hidden:`Pegang ${a}, coba ${b}`},
      title:done?'Ketemu pasangannya':`${a} + ${b} = ${a+b}, ${a+b===target?'pas!':`bukan ${target}`}`,
      text:done?`Barang ${a} di rak ${i} dan barang ${b} di rak ${j} jumlahnya **${target}**. Yang dijawab adalah nomor raknya, yaitu **[${i}, ${j}]**, bukan harganya. Pencarian langsung berhenti di sini.`
        :`Kamu memegang **${a}** (rak ${i}) dan mencobanya dengan **${b}** (rak ${j}). Jumlahnya ${a+b}: ${sumOf(a+b,target)}. ${after}`,
    };
  });
  if(!out.some(f=>f.result))out.push({part,view:'shelf',code:{of:'brute',line:9},counter:[{label:'pemeriksaan',value:checks}],title:'Tidak ada pasangan',text:`Semua pasangan sudah dicoba dan tidak ada satu pun yang berjumlah ${target}. Jawaban yang jujur adalah “tidak ada”, bukan menebak pasangan yang paling mendekati.`});
  return out;
}

export function mapFrames(numbers:number[]=shelf,target=goal,part=5):Frame[]{
  const out:Frame[]=[];
  let notes:[number,number][]=[], lookups=0;
  const counter=()=>[{label:'cek catatan',value:lookups},{label:'isi catatan',value:notes.length}];
  for(const s of trace(numbers,target,'map')){
    if(s.operation==='VISIT'){
      const need=target-s.value!;
      out.push({part,view:'shelf',held:[s.i!],notes,code:{of:'map',line:4},seeking:need,counter:counter(),
        check:{question:`Apakah ${need} sudah ada di catatan?`,answer:notes.some(([k])=>k===need),hidden:`Pegang ${s.value}`},
        title:`Pegang ${s.value}, cari ${need}`,text:`Kamu sampai di rak ${s.i}, barangnya **${s.value}**. Hitung dulu kekurangannya: ${target} − ${s.value} = **${need}**. Artinya hanya barang seharga ${need} yang bisa jadi pasangannya. Daripada menyisir rak lagi, cukup cari ${need} di buku catatan.`});
    } else if(s.operation==='INSERT'){
      lookups++;
      const seeking=s.complement!;
      notes=s.entries;
      out.push({part,view:'shelf',held:[s.i!],notes,code:{of:'map',line:8},seeking,counter:counter(),
        title:`${seeking} belum ada, catat ${s.value}`,text:`${seeking} tidak ada di catatan, berarti pasangan ${s.value} belum pernah kamu lewati. Tulis **“${s.value} ada di rak ${s.i}”** supaya barang-barang berikutnya bisa menemukannya, lalu pindah ke rak sebelah.`});
    } else if(s.operation==='RETURN'){
      if(s.j===null){out.push({part,view:'shelf',notes,code:{of:'map',line:10},counter:counter(),title:'Tidak ada pasangan',text:`Semua barang sudah dilewati dan tidak ada dua yang berjumlah ${target}. Jawabannya “tidak ada”.`});continue}
      lookups++;
      out.push({part,view:'shelf',held:[s.j!,s.i!],notes,code:{of:'map',line:6},seeking:s.complement!,result:true,showSum:true,counter:counter(),
        title:`${s.complement} ada di catatan!`,text:`Catatan menjawab: **${s.complement}** ada di rak ${s.j}. Kamu sendiri sedang memegang ${s.value} di rak ${s.i}, dan ${s.complement} + ${s.value} = ${target}. Jawabannya **[${s.j}, ${s.i}]**. Barang lain tidak perlu dilihat lagi.`});
    }
  }
  return out;
}

export const frames:Frame[]=[
  {part:0,view:'statement',title:'Soal aslinya',text:'Ini teks asli soalnya, dalam bahasa Inggris. Baca sekali dulu; tidak apa-apa kalau belum langsung paham. Kita bongkar per kalimat.'},
  {part:0,view:'statement',mark:'given',title:'Apa yang kita punya?',text:'“Diberikan sebuah array bilangan bulat `nums` dan satu bilangan `target`.” **Array** artinya deretan angka yang berjejer dan bernomor urut. Di gambar isinya 2, 7, 11, 15, dan targetnya 9.'},
  {part:0,view:'statement',mark:'asked',title:'Apa yang diminta?',text:'“Kembalikan **indeks** dua angka yang kalau dijumlahkan hasilnya `target`.” Yang dijawab bukan angkanya, melainkan **posisinya** di deretan.',box:{kind:'Ingat',text:'Indeks dihitung mulai dari 0: angka pertama di indeks 0, yang kedua di indeks 1.'}},
  {part:0,view:'statement',mark:'rules',title:'Apa batasannya?',text:'“Dijamin ada **tepat satu** jawaban, satu elemen **tidak boleh dipakai dua kali**, dan urutan jawabannya bebas.” Jadi angka di satu posisi tidak boleh dijumlahkan dengan dirinya sendiri, dan [0, 1] sama benarnya dengan [1, 0].'},
  {part:0,view:'statement',mark:'example',title:'Buktikan dengan contoh',text:'`nums[0]` berarti angka di indeks 0, yaitu 2, dan `nums[1]` yaitu 7. Karena `2 + 7 = 9`, jawabannya `[0, 1]`. Kalau contoh ini sudah masuk akal, soalnya sudah kamu pahami.'},
  {part:0,view:'shelf',title:'Sekarang bayangkan sebuah toko',text:'Supaya terasa nyata, soal tadi kita jadikan cerita. Kamu punya voucher **Rp100 ribu** dan harus membeli **dua barang** yang totalnya pas 100. Kalau kurang, sisanya hangus. Kalau lebih, tidak bisa dibayar.',box:{kind:'Bayangkan',text:'Deretan angka = harga barang di rak (dalam ribuan). Target = nilai voucher. Posisi = nomor rak.'}},
  {part:0,view:'shelf',title:'Tugasmu',text:'Kasir tidak menanyakan harga. Dia bertanya: **ambil dari rak nomor berapa?** Jadi tugasmu menemukan dua nomor rak yang harga barangnya berjumlah 100.',box:{kind:'Ingat',text:'Matamu bisa melirik seluruh rak sekaligus. Komputer tidak bisa: dia hanya melihat satu barang pada satu waktu.'}},

  {part:1,view:'shelf',title:'Cara paling jujur: coba semua',text:'Kalau belum punya ide pintar, coba saja **semua pasangan**. Pegang barang pertama, pasangkan dengan setiap barang sesudahnya satu per satu. Gagal semua? Pegang barang kedua, ulangi. Cara ini disebut **brute force**: tidak cerdik, tapi pasti menemukan jawabannya.',code:{of:'brute',line:1},counter:[{label:'pemeriksaan',value:0}]},
  ...bruteFrames(),

  {part:2,view:'stairs',rows:1,calc:['pegang 90 → 4 pasangan'],title:'Seberapa capek kalau sedang sial?',text:`Kita tidak mengukur pakai detik, karena tiap komputer beda kecepatannya. Yang dihitung adalah **berapa kali dua harga dijumlahkan**, untuk kasus terburuk: jawabannya baru ketemu paling akhir. Barang pertama punya **${n-1}** calon pasangan.`,code:{of:'brute',line:3}},
  {part:2,view:'stairs',rows:2,calc:['pegang 90 → 4','pegang 20 → 3'],title:'Barang kedua lebih sedikit',text:`Waktu memegang 20, pasangannya tinggal **${n-2}**. Barang 90 tidak perlu dicoba lagi, karena 20 + 90 sama saja dengan 90 + 20 yang sudah dihitung tadi.`,code:{of:'brute',line:3}},
  {part:2,view:'stairs',rows:n-1,calc:['pegang 90 → 4','pegang 20 → 3','pegang 35 → 2','pegang 50 → 1','4 + 3 + 2 + 1 = 10'],title:'Bentuknya seperti tangga',text:`Tiap baris berkurang satu, sampai tersisa satu pasangan saja. Totalnya 4 + 3 + 2 + 1 = **${worst}** pemeriksaan untuk ${n} barang. Masih ringan. Tapi bagaimana kalau barangnya ribuan? Menjumlah satu-satu jelas merepotkan.`,code:{of:'brute',line:4}},
  {part:2,view:'stairs',rows:n-1,mirrored:true,calc:['4 baris × 5 kolom = 20','20 ÷ 2 = 10','n × (n − 1) ÷ 2'],title:'Trik menghitung tanpa menjumlah',text:`Ambil salinan tangga tadi, balik, lalu tempelkan. Jadilah persegi panjang ${n-1} × ${n} yang mudah dihitung. Tangga aslinya separuh dari itu. Kalau jumlah barang kita sebut **n**, rumusnya **n(n−1)/2**.`},
  {part:2,view:'stairs',rows:n-1,calc:['n = 1.000','n(n − 1) ÷ 2 = 499.500','n² ÷ 2       = 500.000','hampir sama → O(n²)'],title:'Itulah arti O(n²)',text:'Saat n besar, bagian “−1” dan “÷2” hampir tidak mengubah gambaran. Yang menentukan adalah **n × n**. Jadi kita sebut waktunya **O(n²)**, dibaca “o n kuadrat”: barang 10 kali lipat, kerja sekitar 100 kali lipat.',box:{kind:'Biaya',text:'Memori tambahannya O(1), artinya tetap: cukup mengingat dua nomor rak (i dan j), berapa pun banyaknya barang.'}},

  {part:3,view:'reads',reads:[4,0,0,0,0],title:'Lihat lagi kerjanya',text:'Waktu memegang 90, matamu membaca **keempat** barang lain: 20, 35, 50, dan 65. Tumpukan merah di depan rak menunjukkan berapa kali sebuah barang sudah dibaca.',held:[0]},
  {part:3,view:'reads',reads:[4,4,4,4,4],title:'Barang yang sama dibaca terus',text:`Kalau dijalani sampai habis, setiap barang dibaca **4 kali**. Total 20 kali membaca, padahal isi raknya cuma ${n}. Pemborosannya ada di sini: informasi yang sama diambil berulang-ulang.`,box:{kind:'Ingat',text:'Penyebabnya sederhana: kamu sudah melihat barang itu, tapi tidak mengingatnya.'}},
  {part:3,view:'growth',title:'Toko kecil aman, toko besar tidak',text:'Bandingkan tinggi baloknya. 10 barang butuh 45 pemeriksaan, 100 barang butuh 4.950, dan 1.000 barang butuh **499.500**. Setiap barang bertambah 10 kali, kerjanya bertambah sekitar 100 kali.',box:{kind:'Biaya',text:'Inilah alasan kita mencari cara lain: bukan karena brute force salah, tapi karena terlalu lambat saat datanya besar.'}},

  {part:4,view:'shelf',held:[1],title:'Ubah pertanyaannya',text:'Tadi kita bertanya “pasangan mana yang cocok?”. Coba lebih tajam. Saat memegang 20 dengan voucher 100, pasangannya **pasti 80**, karena 100 − 20 = 80. Jadi pertanyaannya cuma: **ada barang 80 atau tidak, dan di rak mana?**',seeking:80},
  {part:4,view:'shelf',notes:[[90,0],[20,1]],title:'Bawa buku catatan',text:'Sambil berjalan menyusuri rak, tulis tiap barang yang sudah dilewati beserta nomor raknya: **harga → rak**. Di gambar, 90 ada di rak 0 dan 20 ada di rak 1. Nanti kalau butuh salah satunya, tidak perlu kembali ke rak.'},
  {part:4,view:'drawers',title:'Catatan yang bisa langsung dibuka',text:'Kalau catatannya daftar biasa, mencarinya tetap dibaca satu-satu. Pakai **laci bernomor**: nomor laci dihitung dari harganya, jadi kamu langsung membuka laci yang tepat. Struktur data seperti ini disebut **hash map**.',box:{kind:'Bayangkan',text:'Contoh di gambar: nomor laci = sisa pembagian harga dengan 7. Misalnya 65 ÷ 7 sisa 2, jadi masuk laci 2. Dua harga bisa jatuh ke laci yang sama (90 dan 20). Ini model sederhana, bukan isi asli map di Go.'}},
  {part:4,view:'shelf',notes:[],title:'Urutannya: cek dulu, baru catat',text:'Untuk tiap barang lakukan tiga hal berurutan: **hitung** harga yang dicari, **cek** apakah sudah ada di catatan, lalu kalau belum, **catat** barang ini. Jangan dibalik: kalau dicatat dulu, barang 50 akan menemukan dirinya sendiri sebagai pasangan.',code:{of:'map',line:2}},

  ...mapFrames(),

  {part:6,view:'shelf',notes:map.at(-1)!.entries,calc:['per barang: hitung, cek, catat','paling sial: 5 cek catatan','             4 kali mencatat'],title:'Sekarang hitung usahanya',text:`Di cara ini tiap barang hanya didatangi **sekali**. Di setiap rak pekerjaannya sama: satu pengurangan, satu kali cek catatan, dan paling banyak satu kali mencatat. Untuk ${n} barang: paling banyak **${n} kali cek** dan **${n-1} kali mencatat**.`,code:{of:'map',line:3},counter:[{label:'cek catatan',value:n},{label:'mencatat',value:n-1}]},
  {part:6,view:'drawers',calc:['n barang × kerja tetap','= O(n)'],title:'Waktunya O(n)',text:'Membuka satu laci rata-rata sama cepatnya, entah isi catatannya 5 atau 5.000. Jadi total kerja hanya mengikuti jumlah barang: barang 10 kali lipat, kerja juga sekitar 10 kali lipat. Ini disebut **O(n)**.',box:{kind:'Ingat',text:'Perhatikan kata “rata-rata”. Kalau semua harga jatuh ke laci yang sama, tiap pengecekan harus membaca isinya satu-satu, dan totalnya kembali O(n²).'}},
  {part:6,view:'shelf',notes:map.at(-1)!.entries,title:'Ada harganya: memori O(n)',text:'Kecepatan itu tidak gratis. Buku catatan butuh tempat, dan bisa berisi hampir semua barang. Kalau barangnya 1.000, catatannya bisa sampai 999 baris. Karena tumbuh mengikuti jumlah barang, memorinya **O(n)**.',box:{kind:'Biaya',text:'Kita menukar memori dengan waktu: pakai tempat lebih banyak supaya kerja lebih sedikit.'}},

  {part:7,view:'versus',title:'Adu di rak yang sama',text:`Di rak berisi ${n} barang ini, coba semua butuh **${bruteChecks} pemeriksaan**, sedangkan pakai catatan hanya **${mapLookups} kali cek**.`,box:{kind:'Ingat',text:'Selisihnya masih tipis karena barangnya sedikit. Jangan menilai cara dari data kecil.'}},
  {part:7,view:'growth',title:'Adu dengan 1.000 barang',text:'Balok merah adalah coba semua, balok hijau pakai catatan. Untuk 1.000 barang: **499.500** pemeriksaan melawan **1.000** kali cek. Balok hijaunya hampir tidak kelihatan.'},
  {part:7,view:'versus',title:'Jadi, kenapa lebih baik?',text:'Karena barang yang sudah lewat **tidak dibaca ulang**. Cukup ditanyakan ke catatan, lalu langsung dapat jawabannya. Bayarannya memori tambahan. Kalau barangnya sedikit atau memorinya sangat sempit, coba semua masih pilihan yang masuk akal.'},
];
