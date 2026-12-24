import type {Stage} from '../../engine/learning';
import {choice,no,number,yes} from './shared';

export const choose:Stage={pillar:'choose',chapters:[
{id:'pilih-wadah',title:'Pilih wadah dari kebutuhan',objective:'Memilih struktur data dari operasi yang dibutuhkan.',bridge:'Bagaimana hash map bisa mencari tanpa menyisir?',scenes:[
  {id:'butuh',title:'Kebutuhan',method:'ask',say:'Tulis dulu kebutuhannya, baru pilih wadahnya.',steps:[
    choice('Saat memegang satu barang, catatan harus bisa apa?',[
      yes('Cek complement sudah ada, ambil nomor raknya, tambah catatan baru','Tiga operasi ini yang akan kita bandingkan biayanya.'),
      no('Mengurutkan harga','Tidak ada pertanyaan yang butuh urutan.'),
      no('Menghapus harga termahal','Kita tidak pernah menghapus.')]),
  ]},
  {id:'banding',title:'Bandingkan',method:'tool',tool:'containers',say:'Tiga wadah menjawab pertanyaan yang sama. Perhatikan penghitungnya.'},
  {id:'bukti',title:'Buktikan',method:'ask',say:'Tidak ada wadah yang menang di segala soal.',steps:[
    choice('Hash set tidak menyimpan nomor rak. Apakah berarti set tidak bisa dipakai?',[
      no('Ya, set tidak bisa dipakai','Bisa: set cukup memberi tahu bahwa complement ada.'),
      yes('Bisa: setelah ketemu, sisir rak sekali lagi untuk nomornya','Sisirannya cuma sekali, jadi totalnya tetap linear rata-rata, tapi kodenya lebih panjang.')]),
    choice('Kebutuhan berubah: “cari harga yang paling dekat dengan 62”. Wadah mana yang lebih cocok?',[
      no('Hash map','Hash map hanya menjawab kunci yang persis sama. Tetangganya tidak bisa ditanya.'),
      yes('Daftar yang dijaga urut (atau pohon pencarian)','Urutan membuat tetangga terdekat mudah ditemukan.'),
      no('Hash set','Set punya kelemahan yang sama: tidak tahu urutan.')]),
  ],reveal:['**Hash map bukan satu-satunya** yang bisa. Ia cocok karena soal ini butuh mencari berdasarkan harga, langsung mendapat nomor rak, menambah terus, dan tidak butuh urutan.']},
]},
{id:'laci',title:'Laci bernomor',objective:'Memahami kenapa lookup cepat, dan kapan tidak.',bridge:'Cepat ini tidak gratis. Apa yang dibayar?',scenes:[
  {id:'tebak',title:'Tebak',method:'ask',say:'Idenya: jangan cari tempatnya, hitung tempatnya.',intro:['Aturan: `nomor laci = sisa bagi harga dengan jumlah laci`. Ada 10 laci. Isi laci tetap dicocokkan satu-satu.'],steps:[
    number('Harga 65 masuk laci nomor berapa?','5','Sisa bagi 65 oleh 10.','Laci 5.'),
    choice('Isi rak [35, 20, 90, 65, 50] dimasukkan. Apa yang terjadi?',[
      no('Tiap harga dapat laci sendiri','20, 90, dan 50 sama-sama bersisa 0.'),
      yes('Hanya dua laci terpakai, sisanya kosong','Laci 0 dan 5. Aturan ini buruk untuk harga kelipatan lima.'),
      no('Semua masuk satu laci','35 dan 65 masuk laci 5, yang lain laci 0.')]),
  ]},
  {id:'lab',title:'Eksperimen',method:'tool',tool:'hash',say:'Masukkan harga sendiri, ganti aturan, lalu cari. Coba rusak aturan yang tampaknya bagus.'},
  {id:'bukti',title:'Buktikan',method:'ask',say:'Simulasi ini model konsep, bukan isi runtime Go.',steps:[
    number('Semua 5 harga menumpuk di satu laci. Berapa perbandingan untuk mencari harga yang tidak ada?','5','Seluruh isi laci harus dicocokkan.','5: sama lambatnya dengan daftar biasa.'),
    number('Mulai 4 laci, gandakan sebelum isi melebihi jumlah laci. Saat harga ke-5 masuk, berapa harga lama yang dipindah?','4','Yang dipindah adalah semua yang sudah ada.','4 harga dipetakan ulang ke 8 laci.'),
    choice('“Lookup hash map selalu O(1).” Pernyataan yang tepat…',[
      no('Benar, selalu','Semua kunci bisa saja jatuh ke satu laci.'),
      yes('Rata-rata O(1) kalau kunci tersebar merata dan laci tidak terlalu penuh; terburuknya O(n)','Asumsinya disebut, jadi klaimnya bisa diperiksa.'),
      no('Tidak pernah O(1)','Dengan sebaran merata, isi tiap laci rata-rata tetap kecil.')]),
  ],reveal:['**Load factor** = isi ÷ jumlah laci. **Rata-rata O(1)**: untuk lookup, dengan sebaran merata dan load factor dijaga. **Amortized O(1)**: untuk penambahan; sesekali mahal saat resize, tetapi kalau dibagi ke semua penambahan tetap kecil. **Terburuk O(n)**: semua di satu laci. Implementasi nyata mengacak fungsi hash supaya ini sulit terjadi.']},
]},
{id:'bayaran',title:'Bayarannya',objective:'Menimbang waktu melawan memori.',bridge:'Bahan sudah lengkap. Urutan langkahnya bagaimana?',scenes:[
  {id:'tumbuh',title:'Amati',method:'tool',tool:'growth',say:'Geser jumlah barang dan lihat siapa yang tumbuh.'},
  {id:'bukti',title:'Putuskan',method:'ask',say:'Pilih dengan alasan, bukan kebiasaan.',steps:[
    choice('20 barang, dicari sekali, memori hampir habis.',[
      yes('Brute force','Paling banyak 190 pemeriksaan, tanpa memori tambahan.'),
      no('Hash map, karena selalu lebih baik','Untuk sekecil ini keuntungannya tipis, sedangkan memorinya terbatas.')]),
    choice('1 juta barang, memori lega.',[
      no('Brute force','Terburuknya sekitar 500 miliar pemeriksaan.'),
      yes('Hash map','Sekitar sejuta lookup, dibayar dengan memori untuk catatan.')]),
    number('5 barang berbeda, jawabannya tidak ada, catat setelah cek. Paling banyak berapa entri yang pernah dipakai untuk menjawab lookup?','4','Saat lookup terakhir, barang terakhir belum dicatat.','4, yaitu n−1. Memori tambahan tumbuh bersama n: O(n).'),
  ]},
]},
]};
