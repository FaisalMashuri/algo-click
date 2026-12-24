import type {Stage} from '../../engine/learning';
import {choice,no,number,rack,yes} from './shared';

export const data:Stage={pillar:'data',chapters:[
{id:'akses-vs-cari',title:'Kenapa ambil cepat, cari lambat?',objective:'Menjelaskan beda membuka lewat indeks dan mencari nilai.',bridge:'Kalau menyisir itu mahal, apa yang perlu kita ingat supaya tidak mengulang?',scenes:[
  {id:'tebak',title:'Tebak',method:'ask',say:'Dua pertanyaan yang kelihatannya mirip.',steps:[
    choice('Mana yang butuh lebih banyak langkah?',[
      no('“Isi rak 3 berapa?”','Raknya sudah disebut, tinggal dilihat.'),
      yes('“65 ada di rak mana?”','Kamu belum tahu harus melihat ke mana.'),
      no('Sama saja','Coba tutup mata dari rak: pertanyaan mana yang memaksamu membuka satu-satu?')],{numbers:rack}),
  ]},
  {id:'memori',title:'Lihat memori',method:'tool',tool:'memory',say:'Di komputer, rak itu deretan memori yang rapat dan sama ukurannya. Ini model sederhana.'},
  {id:'bukti',title:'Buktikan',method:'ask',say:'Hitung sendiri.',steps:[
    number('Array mulai di alamat 500, tiap elemen 8 byte. Alamat elemen indeks 4?','532','alamat awal + indeks × ukuran.','500 + 4 × 8 = 532. Satu hitungan, tanpa melewati elemen lain.'),
    number('Rak [35, 20, 90, 65, 50] disisir dari depan untuk mencari 90. Berapa perbandingan?','3','Hitung dari rak 0 sampai ketemu.','35, 20, 90: tiga.'),
  ],reveal:['Membuka lewat indeks cepat karena alamatnya **dihitung**. Ini berlaku karena elemen berderet dan sama besar.','Mencari nilai harus menyisir selama rak **tidak urut dan tidak punya catatan tambahan**.']},
]},
{id:'isi-catatan',title:'Apa yang perlu dicatat?',objective:'Memilih informasi yang harus disimpan.',bridge:'Kalau catatan itu daftar biasa, mencari 35 di dalamnya tetap dibaca satu-satu. Butuh catatan seperti apa?',scenes:[
  {id:'pilih',title:'Pilih',method:'ask',say:'Kamu boleh membawa buku catatan. Isinya kamu yang tentukan.',steps:[
    choice('Kamu di rak 3 (harga 65). Kasir bertanya: “35 sudah pernah lewat? Di rak mana?” Catatan apa yang bisa menjawab keduanya?',[
      no('Harga saja','Kamu tahu 35 pernah lewat, tapi tidak tahu di rak mana.'),
      no('Nomor rak saja','Kamu tahu rak 0 sudah dilewati, tapi tidak tahu isinya tanpa membukanya lagi.'),
      yes('Harga beserta nomor raknya','Harga untuk mengenali, nomor rak untuk menjawab.'),
      no('Semua pasangan yang pernah dicoba','Bisa, tapi jauh lebih banyak dari yang dibutuhkan.')],{numbers:rack,active:[3],pointers:{kamu:3}}),
    choice('Di rak 3, sebelum mencatat 65, apa isi catatanmu?',[
      no('35, 20, 90, 65, 50','50 belum kamu lewati, dan 65 baru akan dicatat.'),
      yes('35→0, 20→1, 90→2','Hanya rak yang sudah dilewati.'),
      no('35→0 saja','20 dan 90 juga sudah dilewati, dan bisa jadi pasangan barang di depan.')]),
    choice('Saat kamu di rak 0, si 65 belum dicatat. Apakah pasangan 35 + 65 terlewat?',[
      yes('Tidak: saat sampai di 65, si 35 sudah ada di catatan','Pasangan cukup ketahuan sekali, dari sisi yang datang belakangan.'),
      no('Ya, jadi harus membaca rak dua kali','Tidak perlu: tunggu sampai anggota yang kedua.')]),
  ],reveal:['Simpan **harga → nomor rak**, hanya untuk rak yang sudah dilewati.']},
  {id:'bukti',title:'Buktikan',method:'ask',say:'Isi catatan di posisi lain.',steps:[
    number('Rak [8, 3, 12, 5]. Kamu berdiri di rak 2 dan belum mencatatnya. Berapa entri di catatan?','2','Hanya rak sebelum rak 2.','Dua: 8→0 dan 3→1.'),
  ]},
]},
]};
