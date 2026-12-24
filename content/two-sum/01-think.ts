import type {Stage} from '../../engine/learning';
import {bruteCode} from '../../engine/trace';
import {choice,no,number,order,rack,yes} from './shared';

export const think:Stage={pillar:'think',chapters:[
{id:'minta',title:'Apa yang sebenarnya diminta?',objective:'Membedakan harga (nilai) dan nomor rak (indeks).',bridge:'50 + 50 juga 100. Boleh?',scenes:[
  {id:'soal',title:'Soalnya',method:'read',say:'Sebelum masuk cerita, kenali dulu soal yang mau kita pecahkan.',intro:[
    '**Two Sum** adalah soal latihan pemrograman yang terkenal. Isinya begini:',
    'Kamu diberi **sebuah daftar angka** dan satu angka **target**. Cari **dua angka di daftar itu yang jumlahnya sama dengan target**, lalu sebutkan **posisi** keduanya.',
    {table:[['Diberikan','Diminta','Jawaban'],['daftar [2, 7, 11, 15], target 9','posisi dua angka yang berjumlah 9','[0, 1], karena 2 + 7 = 9']]},
    'Posisi dihitung mulai dari 0, jadi angka paling depan ada di posisi 0.',
    'Soalnya pendek, tetapi memaksa kamu memikirkan cara mencari tanpa kerja sia-sia. Cara berpikir itu terpakai di banyak masalah lain.',
    'Supaya tidak terasa abstrak, sepanjang pelajaran kita memakai satu cerita:',
    {table:[['Di soal','Di cerita kita'],['daftar angka','harga barang di rak (ribuan rupiah)'],['target','voucher Rp100 ribu yang harus habis pas'],['posisi','nomor rak']]},
  ]},
  {id:'timbang',title:'Coba',method:'tool',tool:'scale',say:'Voucher Rp100 ribu harus habis pas untuk dua barang. Cari dulu dengan tanganmu.'},
  {id:'kasir',title:'Tebak',method:'ask',say:'Kasir mau mencatat barang yang kamu ambil.',steps:[
    choice('Apa yang sebaiknya dia tulis?',[
      no('Harganya','Kalau dua barang harganya sama, harga tidak bisa membedakan.'),
      yes('Nomor raknya','Nomor rak selalu menunjuk tepat satu barang.'),
      no('Nama barangnya','Soal kita tidak punya nama. Yang ada hanya harga dan posisinya di rak.')],{numbers:rack}),
    choice('Rak lain: [40, 60, 60]. Kamu bilang “ambil yang 40 dan 60”. Kasir bertanya…',[
      yes('“60 yang mana?”','Betul. Jawaban yang tidak bisa dipakai kasir belum lengkap.'),
      no('“Totalnya berapa?”','Totalnya jelas 100. Masalahnya ada dua barang seharga 60.')]),
  ],reveal:['Jawaban yang diminta adalah **nomor rak**, bukan harga. Harga memberi tahu *apa*, nomor rak memberi tahu *yang mana*. Di dunia kode: **nilai** dan **indeks**.']},
  {id:'bukti',title:'Buktikan',method:'ask',say:'Sekarang rak yang belum pernah kamu lihat.',steps:[
    number('Rak [70, 15, 45, 30], target 100. Tulis jawabannya seperti yang diminta kasir.',['0,3','3,0'],'Kalau kamu menulis harga, ganti dengan posisinya. Posisi dihitung mulai dari 0.','70 ada di rak 0 dan 30 di rak 3.'),
  ]},
]},
{id:'aturan',title:'Aturan mainnya',objective:'Menyebutkan aturan sebelum mencari cara.',bridge:'Matamu langsung melihat 35 dan 65. Komputer tidak punya mata. Dia mulai dari mana?',scenes:[
  {id:'tebak',title:'Tebak',method:'ask',say:'Aturan yang tidak disebutkan sering jadi sumber jawaban salah.',steps:[
    choice('Boleh mengambil barang 50 dua kali?',[
      yes('Tidak: barangnya cuma satu','Satu barang tidak bisa dibeli dua kali.'),
      no('Boleh: 50 + 50 = 100','Hitungannya benar, tapi di rak hanya ada satu barang seharga 50.'),
      no('Tidak: dua harga harus berbeda','Terlalu ketat. Dua barang berbeda boleh saja seharga sama.')],{numbers:rack}),
    choice('Rak [50, 10, 50], target 100. Apa jawabannya?',[
      no('[0, 0]','Itu barang yang sama dipakai dua kali.'),
      yes('[0, 2]','Dua rak berbeda, kebetulan harganya sama.'),
      no('Tidak ada','Ada dua barang seharga 50, di rak 0 dan 2.')],{numbers:[50,10,50]}),
  ],reveal:['Aturannya: **dua nomor rak harus berbeda**, harganya boleh sama.','Ada dua versi soal yang perlu kamu bedakan:',{table:[['','Soal asli (LeetCode Two Sum)','Eksperimen tambahan kita'],['Banyak jawaban','dijamin tepat satu','boleh nol, atau lebih dari satu'],['Kalau tidak ketemu','tidak akan terjadi','jawab “tidak ada”']]}]},
  {id:'bukti',title:'Buktikan',method:'ask',say:'Cuma satu dari empat jawaban ini yang sah.',steps:[
    choice('Rak [20, 45, 80, 55], target 100. Mana yang sah?',[
      no('[20, 80]','Itu harga, bukan nomor rak.'),
      no('[1, 1]','Satu rak dipakai dua kali, dan 45 + 45 juga bukan 100.'),
      yes('[0, 2]','Dua rak berbeda dan 20 + 80 = 100.'),
      no('[1, 2]','45 + 80 = 125, tidak pas.')],{numbers:[20,45,80,55]}),
  ]},
]},
{id:'tangan-ke-kode',title:'Dari tangan ke kode',objective:'Menurunkan dua perulangan dari cara mencari yang teratur.',bridge:'5 barang gampang. Bagaimana kalau 1.000?',scenes:[
  {id:'kotak',title:'Cari & pangkas',method:'tool',tool:'pair-grid',say:'Semua kemungkinan pasangan bisa digambar sebagai kotak. Coba dulu, lalu buang yang tidak perlu.'},
  {id:'instruksi',title:'Susun',method:'ask',say:'Ubah cara yang barusan jadi instruksi yang bisa diikuti siapa saja.',steps:[
    order('Klik kalimat sesuai urutan kerjanya.',['Pegang satu barang.','Pasangkan dengan setiap barang **sesudahnya**.','Kalau pas, sebutkan dua nomor rak.','Kalau habis, pindah pegang barang berikutnya.'],'Belum urut. Mulai dari: apa yang harus ada di tanganmu sebelum bisa memasangkan?','Ini sudah berupa algoritma: langkahnya jelas dan pasti selesai.'),
    choice('Lengkapi pseudocode: `j` mulai dari mana?',[
      no('0','Rak sebelum i sudah pernah dipasangkan dengan rak i. Diulang percuma.'),
      yes('i + 1','Hanya rak sesudah i, jadi tidak ada pasangan yang diulang dan tidak memasangkan diri sendiri.'),
      no('i','Barang akan dipasangkan dengan dirinya sendiri.')]),
  ],reveal:[{code:['untuk setiap rak i:','    untuk setiap rak j dari i+1 sampai akhir:','        jika harga[i] + harga[j] = target:','            jawab [i, j]','jawab "tidak ada"']},'“Barang yang dipegang” jadi **perulangan luar** (`i`). “Pasangannya” jadi **perulangan dalam** (`j`). Dalam Go:',{code:bruteCode}]},
  {id:'bukti',title:'Buktikan',method:'ask',say:'Kalau perulanganmu benar, tidak ada pasangan yang lolos.',steps:[
    choice('Kapan pasangan rak 4 dan rak 1 diperiksa?',[
      no('Saat i = 4 dan j = 1','j selalu lebih besar dari i, jadi kombinasi ini tidak pernah terjadi.'),
      yes('Saat i = 1 dan j = 4','Nomor yang kecil jadi i, lalu j berjalan sampai melewati yang besar.'),
      no('Tidak pernah diperiksa','Diperiksa, hanya saja urutannya 1 lalu 4.')]),
    number('Baru saja diperiksa i = 1, j = 4, dan belum pas. Tulis pasangan berikutnya sebagai i,j.','2,3','j sudah di ujung. Perulangan dalam selesai, lalu i maju satu. j mulai dari mana?','i maju ke 2 dan j mulai lagi dari i + 1.'),
  ],reveal:['Ambil dua rak berbeda mana pun, `a < b`. Saat `i = a`, `j` berjalan dari `a+1` sampai akhir, jadi pasti melewati `b`. Setiap pasangan diperiksa tepat sekali, kecuali sudah berhenti lebih dulu. Cara “coba semua” ini namanya **brute force**.']},
]},
]};
