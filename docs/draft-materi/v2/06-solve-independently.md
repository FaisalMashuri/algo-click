# Tahap 6 · Learn how to solve independently

Aturan tahap ini: **jawab dulu.** Nama pola dan penjelasan tidak tampil sebelum kamu mencoba. Petunjuk dibuka satu-satu atas permintaanmu.

## 6.1 Rak urut, tanpa catatan

**Tujuan:** memakai urutan untuk membuang kandidat, dengan alasan.

Rak `[20, 35, 50, 65, 90]`, target 100. Memori tambahan harus tetap.

1. Pilih dua rak pertama yang kamu periksa.
2. Hasilnya lebih atau kurang dari 100. Rak mana yang boleh dibuang, dan **kenapa pasti aman**?
3. Uji: apakah alasanmu masih berlaku kalau raknya tidak urut?

<details><summary>Petunjuk 1</summary>Periksa yang termurah bersama yang termahal.</details>
<details><summary>Petunjuk 2</summary>Kalau 90 ditambah barang termurah saja sudah kemahalan, apa nasib 90?</details>
<details><summary>Penjelasan</summary>

20+90 = 110: 20 adalah yang termurah, jadi 90 kemahalan dengan siapa pun. Buang 90. 20+65 = 85: 65 adalah yang termahal tersisa, jadi 20 kekurangan dengan siapa pun. Buang 20. 35+65 = 100. Nomor yang didapat adalah posisi di rak urut; kalau kamu sendiri yang mengurutkan, nomor rak asli harus ikut dibawa.
</details>

**Bukti paham:** alasan eliminasi yang benar di kedua arah.

## 6.2 Tiga barang, voucher 150

**Tujuan:** memecah soal baru menjadi soal yang sudah dikuasai.

Rak utama, tiga nomor rak berbeda.

1. Kalau satu barang sudah dipegang, soal apa yang tersisa?
2. Barang mana saja yang boleh jadi pasangan sisanya, supaya tidak dipakai dua kali?
3. Perkirakan biayanya.

<details><summary>Petunjuk 1</summary>Pegang 35. Berapa jumlah yang harus dibuat dua barang lain?</details>
<details><summary>Penjelasan</summary>

Untuk tiap rak i, cari dua barang berjumlah `150 − harga[i]` **hanya di rak sesudah i**, dengan catatan baru tiap kali. Di sini: 35 + 65 + 50, rak `[0, 3, 4]`. Biaya rata-rata O(n²), memori O(n). (Soal Three Sum di LeetCode meminta semua kombinasi unik; versi ini cukup satu.)
</details>

**Bukti paham:** menyebut kenapa pencarian dimulai sesudah i.

## 6.3 Belanja berurutan

**Tujuan:** menemukan complement di soal yang tampak berbeda.

Belanja harian `[30, 50, 20, 40]`. Adakah hari-hari **berurutan** yang totalnya tepat 70?

1. Jawab manual, lalu sebutkan harinya.
2. Bagaimana cara mendapat total hari ke-2 sampai ke-3 **tanpa** menjumlahkan ulang?
3. Apa yang akan kamu catat?

<details><summary>Petunjuk 1</summary>Tulis total berjalan di bawah tiap hari.</details>
<details><summary>Petunjuk 2</summary>Bandingkan total sampai hari ke-3 dengan total sampai hari ke-1.</details>
<details><summary>Petunjuk 3</summary>Berapa total berjalan sebelum hari pertama?</details>
<details><summary>Penjelasan</summary>

| Hari | awal | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Total berjalan | **0** | 30 | 80 | 100 | 140 |

Total hari 2–3 = total sampai 3 dikurangi total sampai 1 = 100 − 30 = 70, karena bagian yang sama saling menghapus. Di hari ke-3 cari `100 − 70 = 30` di catatan. Angka 0 di awal diperlukan supaya rentang yang mulai dari hari 1 juga ketemu (coba target 80). Total berjalan ini namanya **prefix sum**.
</details>

**Bukti paham:** menjalankan input baru, termasuk rentang yang mulai dari hari 1.

## 6.4 Login berulang

**Tujuan:** merancang state sendiri dan menjelaskan batasnya.

**Spesifikasi:**
- Tiap kejadian: `(akun, detik)`.
- Kejadian datang urut waktu (detik tidak pernah mundur).
- Tandai kejadian kalau akun yang sama punya login sebelumnya dengan selisih **≤ 60 detik**. Tepat 60 ikut ditandai.

Data: `(ani,0) (budi,10) (ani,60) (budi,80) (ani,121)`

1. Prediksi kejadian mana yang ditandai.
2. Pilih yang perlu disimpan per akun: semua waktu login, login pertama, atau login terakhir. Beri alasan.
3. Urutkan: cek, tandai, perbarui.
4. Kapan caramu gagal?

<details><summary>Petunjuk 1</summary>Login sebelumnya yang mana yang paling dekat waktunya?</details>
<details><summary>Penjelasan</summary>

Ditandai hanya `(ani,60)`; selisih budi 70 dan ani berikutnya 61. Simpan **akun → waktu terakhir**: kalau yang terakhir saja sudah lebih dari 60 detik, yang lebih lama pasti juga. Cek dulu, baru perbarui, dan perbarui selalu. Gagal kalau kejadian datang tidak urut. Memori tumbuh sebanyak akun; entri yang umurnya lewat 60 detik boleh dibuang.
</details>

**Bukti paham:** penjelasan tertulis yang dibandingkan dengan daftar periksa (yang dicatat, kapan dicek, kapan diperbarui, kapan gagal).

**Penutup:** lihat apa yang sedang kamu cari, ingat yang sudah kamu lihat, simpan dalam bentuk yang menjawab pertanyaanmu.

---

## Catatan review

- 

[← 05-discover](05-discover.md) · [Daftar isi](README.md)
