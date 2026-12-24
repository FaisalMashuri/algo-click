# Tahap 3 · Learn how data works: kenapa mencari itu mahal

> Status: **draf, menunggu review.** Belum dipasang di aplikasi.

**Satu contoh dipakai dari awal sampai akhir:** voucher **Rp100 ribu** yang harus habis pas untuk dua barang.

| Rak | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Harga (ribu) | 35 | 20 | 90 | 65 | 50 |

## 3.1 Tahu nomor rak itu murah, tahu harga itu mahal
"Barang di rak 3 harganya berapa?" Langsung jalan ke rak 3. Rak berjejer rapi berukuran sama, jadi letaknya bisa **dihitung**.
"Barang seharga 65 ada di rak mana?" Tidak ada hitungannya. Harus dilihat satu-satu.
Array di komputer persis begitu: cepat dari nomor ke isi, lambat dari isi ke nomor.

## 3.2 Buku catatan
Kalau begitu, sambil jalan menyusuri rak, tulis apa yang sudah dilihat. Apa yang perlu ditulis?
- Harganya saja? Kamu tahu 35 pernah lewat, tapi kasir minta nomor raknya.
- Maka tulis pasangan: **harga → nomor rak**.

Yang dicatat hanya barang yang **sudah** dilewati. Saat berdiri di rak 3, catatanmu berisi 35→0, 20→1, 90→2. Pasangan yang ada di belakang tidak hilang: nanti saat kamu sampai di sana, barang yang sekarang sudah ada di catatan.

→ **Lanjut karena:** kalau catatan itu daftar biasa, mencari 65 di dalamnya tetap dibaca satu-satu. **Catatan seperti apa yang bisa langsung dibuka?**

---

## Catatan review

- 

[← 02-measure](02-measure.md) · [Daftar isi](README.md) · [04-choose →](04-choose.md)
