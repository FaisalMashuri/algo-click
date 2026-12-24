import type {Stage} from '../../engine/learning';
import {choice,no,number,yes} from './shared';

export const measure:Stage={pillar:'measure',chapters:[
{id:'satuan-kerja',title:'Apa yang kita hitung?',objective:'Memilih satuan kerja, lalu membedakannya dari waktu.',bridge:'Untuk 5 barang paling banyak 10. Dari mana angka itu, dan jadi berapa untuk n barang?',scenes:[
  {id:'pilih',title:'Pilih',method:'ask',say:'Kamu mau mengukur “capeknya” cara coba-semua.',steps:[
    choice('Ukuran mana yang paling adil untuk dibandingkan?',[
      no('Stopwatch','Detiknya berubah menurut komputer, bahasa, dan apa yang sedang berjalan.'),
      no('Jumlah baris kode','Kode pendek bisa bekerja sangat lama. Baris di dalam perulangan jalan berkali-kali.'),
      yes('Berapa kali sepasang harga diperiksa','Angkanya sama di komputer mana pun untuk input yang sama.')]),
  ]},
  {id:'susun',title:'Eksperimen',method:'tool',tool:'arrange',say:'Pindahkan barangnya. Cari susunan paling beruntung dan paling sial.'},
  {id:'ukur',title:'Ukur waktu',method:'tool',tool:'stopwatch',say:'Sekarang pakai stopwatch sungguhan, dan lihat kenapa dia bukan satuan utama kita.'},
  {id:'bukti',title:'Buktikan',method:'ask',say:'Susun sendiri kasusnya di kepalamu.',steps:[
    number('6 barang, target 100. Berapa pemeriksaan kalau jawabannya pasangan paling terakhir?','15','Hitung per barang yang dipegang: 5, lalu 4, dan seterusnya.','5 + 4 + 3 + 2 + 1 = 15.'),
    choice('Susunan mana yang paling beruntung?',[
      yes('Dua barang jawabannya di rak 0 dan 1','Pemeriksaan pertama langsung pas, lalu berhenti.'),
      no('Dua barang jawabannya di ujung rak','Itu justru diperiksa paling akhir.'),
      no('Harganya urut dari kecil ke besar','Urutan harga tidak menjamin jawabannya di depan.')]),
  ],reveal:['**Jumlah operasi nyata** adalah yang terjadi pada satu input. **Kompleksitas** adalah cara jumlah itu tumbuh saat barang bertambah. **Waktu terukur** adalah detik di satu perangkat. Tiga hal yang berbeda.']},
]},
{id:'turunkan-rumus',title:'Menurunkan rumusnya',objective:'Menurunkan jumlah pemeriksaan terburuk dari perulangannya.',bridge:'Kerja sebanyak itu dipakai untuk apa?',scenes:[
  {id:'jalankan',title:'Jalankan',method:'tool',tool:'derive',say:'Kode, penghitung, dan kotaknya bergerak bersama. Tebak isi tiap putaran luar sebelum dijalankan.'},
  {id:'tangga',title:'Jalan pintas',method:'tool',tool:'staircase',say:'Menjumlahkan satu-satu itu lama. Tempel salinan terbalik tangganya.'},
  {id:'rumus',title:'Turunkan',method:'ask',say:'Sekarang tulis rumusnya, satu langkah demi satu langkah.',steps:[
    choice('Untuk n barang, jumlah semua pemeriksaan adalah…',[
      yes('(n−1) + (n−2) + … + 1','Barang pertama punya n−1 pasangan sesudahnya, berikutnya n−2, dan seterusnya.'),
      no('n + n + … + n','Tiap putaran luar pasangannya berkurang satu.'),
      no('n − 1','Itu hanya putaran luar yang pertama.')]),
    choice('Dua tangga ditempel menjadi persegi panjang. Satu tangga berisi…',[
      no('n × n','Itu termasuk memasangkan diri sendiri dan pasangan terbalik.'),
      yes('n(n−1) / 2','Persegi panjangnya n × (n−1), dan isinya dua salinan.'),
      no('n(n−1)','Itu dua tangga sekaligus.')]),
    number('Uraikan untuk n = 1.000: berapa nilai n²/2?','500000','n² = 1.000.000, lalu bagi dua.','500.000, sedangkan n/2 cuma 500.'),
  ],reveal:['n(n−1)/2 = **n²/2 − n/2**.',{table:[['n','n²/2','n/2','Hasil'],['10','50','5','45'],['100','5.000','50','4.950'],['1.000','500.000','500','499.500']]},'Bagian n² yang makin menentukan. Itu **suku dominan**.','Sekarang namanya. Kasus terburuk tumbuh **Θ(n²)**: diapit n² dari atas dan bawah. Untuk input apa pun kerjanya **O(n²)**: itu batas atas. Kasus terbaik tetap, **Θ(1)**.','Memori tambahannya hanya `i`, `j`, dan hasil penjumlahan, berapa pun barangnya: **O(1)**.']},
  {id:'bukti',title:'Buktikan',method:'ask',say:'Tanpa simulasi.',steps:[
    number('20 barang, kasus terburuk. Berapa pemeriksaan?','190','Pakai n(n−1)/2.','20 × 19 ÷ 2 = 190.'),
    choice('Barang naik 10 kali (dari 1.000 ke 10.000). Kerja terburuk naik sekitar…',[
      no('10 kali','Barang yang dipegang naik 10 kali, dan pasangan tiap barang juga naik.'),
      yes('100 kali','10 × 10: dua-duanya membesar.'),
      no('2 kali','Itu jauh di bawah pertumbuhan n².')]),
    choice('Memori tambahan brute force saat barang jadi 10 kali?',[
      yes('Tetap','Hanya beberapa variabel.'),
      no('10 kali','Kita tidak membuat salinan atau catatan apa pun.')]),
  ]},
]},
{id:'yang-dicari',title:'Apa yang sebenarnya kamu cari?',objective:'Menemukan sendiri angka yang sedang ditunggu.',bridge:'Mencari satu angka kok masih harus menyisir?',scenes:[
  {id:'pemandu',title:'Temukan',method:'ask',say:'Satu pertanyaan, satu jawaban. Yang berikutnya terbuka setelah ini.',steps:[
    number('Kamu memegang 35 dan target 100. Barang seharga berapa yang kamu tunggu?','65','Berapa yang harus ditambahkan ke 35?','65.'),
    choice('Bagaimana kamu mendapat angka itu?',[
      yes('100 − 35','Dihitung, bukan dicari.'),
      no('Mencoba semua harga','Kamu tidak perlu mencoba: angkanya bisa langsung dihitung.'),
      no('100 ÷ 35','Kita mencari selisih, bukan perbandingan.')]),
    number('Sekarang memegang 20. Berapa yang dicari?','80','Target dikurangi yang dipegang.','80.'),
    choice('Saat memegang 20 lalu menyisir 90, 65, 50, apa yang janggal?',[
      yes('Barang-barang itu sudah kulihat saat memegang 35, tapi tidak kuingat','Itulah kerja yang terulang.'),
      no('Harganya berubah','Harga tidak berubah.'),
      no('Tidak ada yang janggal','Coba hitung berapa kali 90 dibaca.')],{numbers:[35,20,90,65,50],active:[1]}),
  ],reveal:['`yang dicari = target − harga`. Namanya **complement**. Pertanyaannya berubah dari “pasangan mana yang pas?” menjadi **“di mana complement-nya?”**']},
  {id:'bukti',title:'Buktikan',method:'ask',say:'Target dan harga baru.',steps:[
    number('Target 9, memegang −4. Berapa yang dicari?','13','Hati-hati dengan tanda minus: 9 − (−4).','9 − (−4) = 13.'),
  ]},
]},
]};
