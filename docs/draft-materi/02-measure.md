# Tahap 2 · Learn how to measure: seberapa capek cara ini?

> Status: **draf, menunggu review.** Belum dipasang di aplikasi.

**Satu contoh dipakai dari awal sampai akhir:** voucher **Rp100 ribu** yang harus habis pas untuk dua barang.

| Rak | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Harga (ribu) | 35 | 20 | 90 | 65 | 50 |

## 2.1 Hitung usahanya, bukan stopwatchnya
Stopwatch beda di tiap komputer, jadi kita hitung **berapa kali dua harga dijumlahkan**. Di rak kita, ketemu di percobaan ke-3. Kalau pasangannya ada di paling ujung, atau tidak ada, semua pasangan dicoba: 4 + 3 + 2 + 1 = **10**.
Kita menilai dari yang terburuk, karena tidak bisa berharap selalu beruntung.

## 2.2 Saat tokonya membesar
| Barang | Percobaan paling banyak |
|---|---|
| 5 | 10 |
| 10 | 45 |
| 100 | 4.950 |
| 1.000 | 499.500 |

Barang naik 10 kali, usaha naik sekitar **100 kali**. Kenapa? Barang yang dipegang 10 kali lebih banyak, **dan** tiap barang punya 10 kali lebih banyak calon pasangan.
Rumusnya muncul dari gambar tangga: n × (n−1) ÷ 2. Yang menentukan bentuknya n × n. Itu arti **O(n²)**.

*Interaksi:* geser jumlah barang, lihat tangganya membesar.

## 2.3 Capeknya dipakai untuk apa?
Waktu memegang 35, apa yang sebenarnya kamu cari? Bukan "pasangan sembarang". Kamu cari tepat **65**, karena 100 − 35 = 65.
Waktu memegang 20, kamu cari **80**, dan menyisir rak yang barusan sudah kamu lihat. Matamu sudah melewati barang-barang itu, tapi tidak ada satu pun yang diingat.

→ **Lanjut karena:** pertanyaannya berubah dari "pasangan mana yang pas?" menjadi **"di mana 65?"**. Kenapa mencari satu angka masih harus menyisir?

---

## Catatan review

- 

[← 01-think](01-think.md) · [Daftar isi](README.md) · [03-data →](03-data.md)
