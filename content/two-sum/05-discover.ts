import type {Stage} from '../../engine/learning';
import {choice,no,number,order,rack,yes} from './shared';

export const discover:Stage={pillar:'discover',chapters:[
{id:'urutan-operasi',title:'Cek dulu atau catat dulu?',objective:'Membenarkan urutan operasi dengan contoh penyangkal.',scenes:[
  {id:'tebak',title:'Tebak',method:'ask',say:'Dua langkah: cek catatan, dan catat barang ini. Urutannya penting atau tidak?',steps:[
    choice('Rak utama, target 100, “catat dulu baru cek”. Hasilnya?',[
      yes('Tetap [0, 3]','Di rak ini tidak pernah ketemu diri sendiri sebelum jawaban muncul.'),
      no('[0, 0]','35 mencari 65, bukan dirinya.'),
      no('Tidak ketemu','65 akhirnya menemukan 35 di catatan.')],{numbers:rack}),
  ]},
  {id:'rusak',title:'Rusak',method:'tool',tool:'order',say:'Satu tes lolos belum membuktikan apa-apa. Susun rak yang membuat salah satu urutan salah.'},
  {id:'bukti',title:'Buktikan',method:'ask',say:'Jelaskan lewat contoh.',steps:[
    choice('Rak [50, 20, 90], target 100, catat dulu. Jawabannya?',[
      no('tidak ada','Itu jawaban yang benar, tapi bukan yang keluar.'),
      yes('[0, 0]','50 dicatat, lalu mencari 50 dan menemukan dirinya.'),
      no('[0, 1]','50 + 20 = 70.')],{numbers:[50,20,90]}),
    choice('Tambalan: “catat dulu, lalu tolak kalau j = i”. Pada [50, 50]?',[
      no('Menjawab [0, 1]','Sebelum dicek, catatan 50→0 sudah ditimpa 50→1.'),
      yes('Menjawab “tidak ada”, padahal ada','Indeks lama hilang tertimpa sebelum sempat dipakai.'),
      no('Menjawab [1, 1]','Tambalan itu menolak j = i.')],{numbers:[50,50]}),
  ],reveal:['**Cek dulu, baru catat.** Dengan urutan ini catatan hanya berisi rak sebelum `i`, jadi barang tidak mungkin berpasangan dengan dirinya.']},
]},
{id:'tulis-kode',title:'Tulis kodenya, sepotong-sepotong',objective:'Menyusun solusi dari kebutuhan, bukan dari hafalan.',scenes:[
  {id:'rakit',title:'Rakit',method:'tool',tool:'live-code',say:'Kodenya masih kosong. Tiap baris muncul setelah kamu menjawab kebutuhannya.'},
  {id:'jalankan',title:'Jalankan',method:'tool',tool:'trace',say:'Pakai input sendiri. Tebak “ketemu” atau “catat” sebelum tiap putaran.'},
  {id:'bukti',title:'Buktikan',method:'ask',say:'Lacak input yang belum pernah kamu jalankan.',steps:[
    number('nums = [8, 3, 12, 5], target 17. Saat i = 2, berapa complement-nya?','5','target − nums[2].','17 − 12 = 5.'),
    choice('Saat i = 2 itu, apa yang terjadi?',[
      no('Ketemu, jawab [2, 3]','Rak 3 belum dilewati, jadi 5 belum ada di catatan.'),
      yes('Belum ada, catat 12→2','5 baru akan datang di i = 3.')]),
    number('Jawaban akhirnya?','2,3','Di i = 3, complement-nya 12. Ada di catatan?','Di i = 3 ketemu 12→2, jadi [2, 3].'),
  ]},
]},
{id:'bukti',title:'Kenapa bisa dipercaya?',objective:'Membuktikan kebenaran dan biaya solusi.',bridge:'Masih jalan kalau soalnya diubah?',scenes:[
  {id:'benar',title:'Kebenaran',method:'ask',say:'Lulus beberapa tes belum berarti benar untuk semua input.',steps:[
    choice('Kenapa `j` yang dikembalikan pasti bukan `i`?',[
      yes('Catatan hanya berisi rak sebelum i','Rak i baru dicatat setelah dicek.'),
      no('Karena ada `if j != i`','Tidak ada baris seperti itu di kode kita.'),
      no('Karena harga selalu berbeda','Harga boleh kembar.')]),
    choice('Mana yang selalu benar tepat sebelum memeriksa rak i?',[
      no('Semua rak sudah dicatat','Rak i ke atas belum.'),
      yes('Tiap harga yang pernah dilewati ada di catatan, dengan salah satu nomor rak sebelum i; dan belum ada pasangan di antara rak-rak itu','Ini **invariant**: tetap benar di setiap putaran.'),
      no('Tiap rak sebelum i punya entri sendiri','Harga kembar berbagi satu entri, jadi tidak semua rak tersimpan.')]),
    order('Susun buktinya: kenapa pasangan sah tidak akan terlewat?',['Ambil pasangan sah yang rak keduanya paling awal, sebut b.','Sebelum b tidak ada alasan berhenti, jadi kita sampai di b.','Di rak b, complement-nya adalah harga yang sudah dilewati.','Jadi ia ada di catatan, dan jawabannya ditemukan.'],'Mulai dari memilih pasangan yang mau dibuktikan.','Berlaku untuk rak apa pun, bukan hanya contoh kita.'),
  ]},
  {id:'kembar',title:'Harga kembar',method:'ask',say:'Eksperimen tambahan: di soal asli jawabannya dijamin satu.',steps:[
    number('[3, 3], target 6. Jawabannya?',['0,1'],'Di i = 1, apa yang ada di catatan?','[0, 1].'),
    number('[20, 20, 80], target 100. Jawaban kode kita?',['1,2'],'20→0 ditimpa 20→1 sebelum 80 datang.','[1, 2]. [0, 2] juga sah, tetapi catatan hanya menyimpan satu nomor per harga.'),
  ]},
  {id:'biaya',title:'Waktu',method:'tool',tool:'cost',say:'Satu perulangan belum tentu O(n). Ubah biaya satu lookup dan lihat totalnya.'},
  {id:'bukti',title:'Buktikan',method:'ask',say:'Hitung dari seberapa sering tiap operasi jalan.',steps:[
    number('5 barang, kasus paling sial. Berapa lookup?','5','Lookup terjadi di setiap putaran.','5 pengurangan, 5 lookup.'),
    number('Dan berapa insert?','4','Putaran terakhir menemukan jawaban, jadi tidak mencatat.','4 insert.'),
    choice('Kenapa total waktunya rata-rata O(n)?',[
      no('Karena cuma satu perulangan','Kalau isi perulangannya mahal, satu perulangan pun bisa O(n²).'),
      yes('n putaran, dan tiap putaran biayanya tetap (lookup rata-rata O(1), insert amortized O(1))','Frekuensi dikali biaya.'),
      no('Karena hash map selalu O(1)','Tidak selalu; itu asumsi rata-rata.')]),
    choice('Memori tambahannya, dibanding brute force?',[
      yes('O(n), sedangkan brute force O(1)','Catatan bisa berisi sampai n−1 entri.'),
      no('Sama-sama O(1)','Catatan tumbuh bersama jumlah barang.')]),
  ],reveal:['Kasus terburuk untuk 1.000 barang: brute force 499.500 pemeriksaan; hash map 1.000 pengurangan, 1.000 lookup, 999 insert. Satuannya berbeda, jadi yang dibandingkan pertumbuhannya, bukan detik. Untuk rak kecil, brute force bisa saja lebih cepat. Kasus terbaik keduanya Θ(1).']},
]},
]};
