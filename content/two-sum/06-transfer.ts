import type {Stage} from '../../engine/learning';
import {choice,no,number,order,write,yes} from './shared';

// Judul, tujuan, dan narasi di tahap ini sengaja tidak menyebut nama pola.
export const transfer:Stage={pillar:'transfer',chapters:[
{id:'rak-urut',title:'Rak urut, tanpa catatan',objective:'Menyelesaikan dengan memori tetap, dan membuktikan setiap langkahnya.',scenes:[
  {id:'coba',title:'Coba dulu',method:'ask',say:'Jawab dulu. Petunjuk hanya kalau kamu minta.',intro:['Rak `[20, 35, 50, 65, 90]`, target 100. Memori tambahan harus tetap, berapa pun jumlah barangnya.'],
    hints:['Periksa yang termurah bersama yang termahal.','Kalau 90 ditambah barang termurah saja sudah kemahalan, apa nasib 90?'],steps:[
    choice('20 + 90 = 110. Rak mana yang aman dibuang, dan kenapa?',[
      yes('90: dengan yang termurah saja sudah kemahalan','Pasangan lain untuk 90 pasti lebih mahal lagi.'),
      no('20: karena paling murah','20 masih mungkin cocok dengan yang lebih kecil dari 90.'),
      no('Dua-duanya','Belum ada alasan membuang 20.')],{numbers:[20,35,50,65,90],active:[0,4]}),
    choice('20 + 65 = 85. Sekarang?',[
      no('Buang 65','65 masih bisa cocok dengan harga yang lebih mahal dari 20.'),
      yes('Buang 20: dengan yang termahal tersisa saja masih kurang','Pasangan lain untuk 20 pasti lebih kurang lagi.')],{numbers:[20,35,50,65,90],active:[0,3]}),
    number('Jawabannya (posisi di rak urut)?',['1,3'],'Lanjutkan: rak mana dengan rak mana yang berjumlah 100?','35 + 65: posisi [1, 3].'),
  ],reveal:['Yang membuat pembuangan itu aman adalah **urutan**. Kalau kamu sendiri yang mengurutkan, nomor rak asli harus ikut dibawa.']},
  {id:'bukti',title:'Buktikan',method:'ask',say:'Apakah alasanmu bergantung pada sesuatu?',steps:[
    choice('Rak [50, 90, 20, 65, 35] (tidak urut). 50 + 35 = 85. Boleh membuang 35 dengan alasan yang sama?',[
      no('Boleh','Di rak ini 35 punya pasangan: 65. Membuangnya menghilangkan jawaban.'),
      yes('Tidak: tanpa urutan, 50 bukan yang termahal','Alasan eliminasinya runtuh.')],{numbers:[50,90,20,65,35],active:[0,4]}),
    number('Rak urut [5, 10, 25, 40], target 35. Posisi jawabannya?',['1,2'],'Mulai dari ujung-ujungnya, buang satu per satu.','5+40 kemahalan (buang 40), 5+25 kurang (buang 5), 10+25 = 35.'),
  ]},
]},
{id:'tiga-barang',title:'Tiga barang, voucher 150',objective:'Memecah soal baru menjadi soal yang sudah dikuasai.',scenes:[
  {id:'coba',title:'Coba dulu',method:'ask',say:'Voucher baru: harus habis untuk tiga barang berbeda.',intro:['Rak `[35, 20, 90, 65, 50]`, target 150.'],
    hints:['Pegang 35. Berapa jumlah yang harus dibuat dua barang lain?','Dua barang lain cukup dicari di rak sesudah barang yang dipegang.'],steps:[
    choice('Kalau satu barang sudah dipegang, soal apa yang tersisa?',[
      yes('Cari dua barang berjumlah 150 dikurangi harga yang dipegang','Itu soal yang sudah kamu kuasai, dengan target baru.'),
      no('Cari satu barang seharga 150','Kita masih butuh dua barang lagi.'),
      no('Coba semua tiga barang sekaligus','Bisa, tapi tidak memakai apa yang sudah kamu tahu.')]),
    choice('Supaya tidak ada barang dipakai dua kali, pasangan sisanya dicari di…',[
      no('seluruh rak','Barang yang dipegang bisa terpilih lagi.'),
      yes('rak sesudah yang dipegang','Rak sebelumnya sudah pernah jadi pegangan.')]),
    number('Tiga nomor raknya?',['0,3,4','0,4,3'],'Pegang rak 0, lalu cari dua barang berjumlah 115.','35 + 65 + 50 = 150.'),
  ],reveal:['Untuk tiap rak `i`, selesaikan soal dua barang dengan target `150 − harga[i]`, hanya pada rak sesudah `i`, dengan catatan baru tiap kali. (Three Sum di LeetCode meminta semua kombinasi unik; versi ini cukup satu.)']},
  {id:'bukti',title:'Buktikan',method:'ask',say:'Berapa harganya?',steps:[
    choice('Biaya rata-ratanya?',[
      no('O(n)','Soal dua barang diulang untuk tiap barang pegangan.'),
      yes('O(n²) waktu, O(n) memori','n pegangan × O(n) tiap pegangan; catatan dibuang tiap ganti pegangan.'),
      no('O(n³)','Itu kalau ketiganya dicoba semua.')]),
  ]},
]},
{id:'belanja',title:'Belanja berurutan',objective:'Menjawab pertanyaan tentang deretan hari yang bersambung.',scenes:[
  {id:'coba',title:'Coba dulu',method:'ask',say:'Soal yang kelihatannya lain sama sekali.',intro:['Belanja harian `[30, 50, 20, 40]`. Adakah hari-hari **berurutan** yang totalnya tepat 70?'],
    hints:['Tulis total berjalan di bawah tiap hari.','Bandingkan total sampai hari ke-3 dengan total sampai hari ke-1.','Berapa total berjalan sebelum hari pertama?'],steps:[
    number('Hari ke berapa sampai ke berapa? (hari dihitung mulai 1)',['2,3'],'Coba jumlahkan dua hari bersebelahan.','50 + 20 = 70: hari 2 sampai 3.'),
    number('Total berjalan sampai hari ke-3?','100','30 + 50 + 20.','100.'),
    choice('Bagaimana mendapat total hari 2–3 tanpa menjumlahkan ulang?',[
      yes('Total sampai hari 3 dikurangi total sampai hari 1','Bagian yang sama saling menghapus.'),
      no('Total sampai hari 3 dikurangi total sampai hari 2','Itu hanya hari ke-3.'),
      no('Total semua dikurangi 70','Itu tidak menunjuk rentang mana pun.')]),
    number('Di hari ke-3 (total 100), total berjalan berapa yang kamu cari di catatan?','30','100 dikurangi target.','100 − 70 = 30, dan itu total sampai hari 1.'),
  ],reveal:[{table:[['Hari','awal','1','2','3','4'],['Total berjalan','0','30','80','100','140']]},'Total berjalan ini namanya **prefix sum**. Angka **0** di awal diperlukan supaya rentang yang mulai dari hari 1 juga ketemu.']},
  {id:'bukti',title:'Buktikan',method:'ask',say:'Input yang sama, target lain.',steps:[
    number('Target 80 pada belanja yang sama. Hari berapa sampai berapa?',['1,2'],'Di hari ke-2 totalnya 80. Cari 0 di catatan.','Hari 1–2. Ketemu hanya karena total 0 ikut dicatat.'),
    choice('Apa yang disimpan di catatan?',[
      yes('total berjalan → hari terakhir total itu tercapai, diawali 0 → hari 0','Cukup untuk menunjuk awal rentang.'),
      no('harga harian → hari','Yang dicari adalah total berjalan, bukan harga satu hari.')]),
  ]},
]},
{id:'login',title:'Login berulang',objective:'Merancang sendiri apa yang disimpan, dan menjelaskan batasnya.',scenes:[
  {id:'coba',title:'Coba dulu',method:'ask',say:'Baca spesifikasinya pelan-pelan.',intro:['Tiap kejadian `(akun, detik)`, datang **urut waktu**. Tandai kejadian kalau akun yang sama punya login sebelumnya dengan selisih **≤ 60 detik** (tepat 60 ikut).','`(ani,0) (budi,10) (ani,60) (budi,80) (ani,121)`'],
    hints:['Login sebelumnya yang mana yang paling dekat waktunya?','Pikirkan: kapan catatan diperbarui, sebelum atau sesudah dibandingkan?'],steps:[
    choice('Kejadian mana yang ditandai?',[
      no('(ani,60) dan (budi,80)','Selisih budi 70 detik.'),
      yes('Hanya (ani,60)','Selisihnya tepat 60. Berikutnya 61.'),
      no('(ani,60) dan (ani,121)','121 − 60 = 61, lewat satu detik.')]),
    choice('Apa yang cukup disimpan per akun?',[
      no('Semua waktu login','Benar tapi boros: yang lama tidak pernah menentukan.'),
      no('Login pertama','Pada ani, login pertama tidak membantu menilai detik 121.'),
      yes('Login terakhir','Kalau yang terakhir saja sudah lebih dari 60 detik, yang lebih lama pasti juga.')]),
    order('Urutkan yang dilakukan untuk tiap kejadian.',['Ambil waktu terakhir akun itu dari catatan.','Kalau ada dan selisihnya ≤ 60, tandai.','Simpan waktu sekarang sebagai waktu terakhir.'],'Kalau disimpan dulu, selisihnya selalu nol.','Cek dulu, baru perbarui, dan perbarui selalu.'),
  ]},
  {id:'bukti',title:'Jelaskan',method:'ask',say:'Aplikasi tidak bisa menilai kalimatmu. Bandingkan sendiri dengan daftar periksanya.',steps:[
    write('Jelaskan solusimu dengan kata-katamu, termasuk kapan caranya gagal.',['Aku menyebut apa yang disimpan (akun → waktu terakhir).','Aku menyebut kapan dicek dan kapan diperbarui.','Aku menyebut batas 60 detik ikut ditandai.','Aku menyebut caraku gagal kalau kejadian datang tidak urut.','Aku menyebut memori tumbuh sebanyak akun.']),
  ],reveal:['Catatan yang umurnya lewat 60 detik boleh dibuang supaya memori tidak terus tumbuh.','**Penutup:** lihat apa yang sedang kamu cari, ingat yang sudah kamu lihat, simpan dalam bentuk yang menjawab pertanyaanmu.']},
]},
]};
