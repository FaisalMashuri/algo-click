# Tahap 2 · Learn how to measure

## 2.1 Apa yang kita hitung?

**Tujuan:** memilih satuan kerja, lalu membedakannya dari waktu.

1. **Pilih.** Mau mengukur "capeknya". Pakai apa: stopwatch, jumlah baris kode, atau jumlah pasangan yang diperiksa?
2. **Eksperimen.** Pindahkan posisi 35 dan 65, prediksi jumlah pemeriksaannya, lalu jalankan. Cari susunan paling beruntung dan paling sial.
3. **Bandingkan tiga hal:**

| | Artinya | Contoh di sini |
|---|---|---|
| Jumlah operasi nyata | yang benar-benar terjadi pada satu input | 3 pemeriksaan di rak utama |
| Kompleksitas | cara jumlah itu tumbuh saat barang bertambah | dibahas di 2.2 |
| Waktu terukur | detik di satu perangkat | berubah-ubah |

4. **Ukur.** Jalankan beberapa kali di browsermu dan lihat angkanya berbeda-beda. (Diberi label: JavaScript di browser, bukan Go.)

<details><summary>Sesudah mencoba</summary>

Paling beruntung: jawabannya di rak 0 dan 1, cukup **1** pemeriksaan, lalu langsung berhenti (*early return*). Paling sial: jawabannya pasangan terakhir, atau tidak ada, **10** pemeriksaan.
</details>

**Bukti paham:** membuat sendiri susunan best case dan worst case.
**Lanjut karena:** untuk 5 barang paling banyak 10. Dari mana angka 10, dan jadi berapa untuk n barang?

## 2.2 Menurunkan rumusnya

**Tujuan:** menurunkan jumlah pemeriksaan terburuk dari perulangannya.

Satu layar sinkron: pseudocode dengan baris aktif, `i`, `j`, penghitung pemeriksaan, matriks segitiga, dan rumus.

1. **Jalankan per langkah.** Sebelum tiap putaran luar: "Berapa pemeriksaan di putaran ini?"
2. **Jumlahkan.** `4 + 3 + 2 + 1`. Untuk n barang: `(n−1) + (n−2) + … + 1`.
3. **Temukan jalan pintas.** Salin tangganya, balik, tempelkan. Jadi persegi panjang `n × (n−1)`. Dua salinan, jadi bagi dua: `n(n−1)/2`.
4. **Uraikan.** `n²/2 − n/2`.
5. **Pilih yang dominan.** Isi n = 10, 100, 1.000 dan bandingkan kedua bagiannya.

| n | n²/2 | n/2 | Hasil |
|---|---|---|---|
| 10 | 50 | 5 | 45 |
| 100 | 5.000 | 50 | 4.950 |
| 1.000 | 500.000 | 500 | 499.500 |

6. **Beri nama.** Baru sekarang notasinya muncul:
   - Kasus terburuk tumbuh **Θ(n²)**: dibatasi n² dari atas *dan* bawah.
   - Untuk input apa pun, kerjanya **O(n²)**: tidak pernah lebih dari itu (batas atas).
   - Kasus terbaik tetap, **Θ(1)**.
7. **Memori.** Sorot yang dipakai selain rak: hanya `i`, `j`, dan hasil penjumlahan. Geser n: jumlahnya tidak bertambah. Memori tambahan **O(1)**.

**Bukti paham:** menghitung n = 20 tanpa simulasi (190), dan memperkirakan akibat barang naik 10 kali (kerja mendekati 100 kali).
**Lanjut karena:** kerja sebanyak itu dipakai untuk apa?

## 2.3 Apa yang sebenarnya kamu cari?

**Tujuan:** menemukan sendiri persamaan pasangan (`complement`).

Pertanyaan pemandu, satu per satu. Jawaban berikutnya baru terbuka setelah yang ini diisi.

1. Kamu memegang 35. Barang seharga berapa yang kamu tunggu?
2. Bagaimana kamu menghitung angka itu?
3. Sekarang memegang 20. Berapa?
4. Tulis rumusnya untuk barang apa pun: `yang dicari = ___ − ___`.
5. Saat memegang 20, barang mana yang kamu baca ulang padahal sudah pernah kamu lihat?

<details><summary>Sesudah menjawab</summary>

`yang dicari = target − harga`. Namanya **complement**. Pertanyaannya berubah dari "pasangan mana yang pas?" menjadi "**di mana complement-nya?**"
</details>

**Bukti paham:** menghitung complement untuk target dan harga baru.
**Lanjut karena:** mencari satu angka kok masih harus menyisir?

---

## Catatan review

- 

[← 01-think](01-think.md) · [Daftar isi](README.md) · [03-data →](03-data.md)
