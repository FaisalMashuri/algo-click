# Tahap 3 · Learn how data works

## 3.1 Kenapa ambil cepat, cari lambat?

**Tujuan:** menjelaskan beda akses lewat indeks dan pencarian nilai.

1. **Prediksi.** Mana lebih banyak langkahnya: "isi rak 3?" atau "65 ada di rak mana?"
2. **Gambar memori** (model sederhana): rak berjejer rapat, tiap kotak 8 byte, mulai dari alamat 1000.

| Indeks | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Jarak dari awal (byte) | 0 | 8 | 16 | 24 | 32 |
| Alamat | 1000 | 1008 | 1016 | 1024 | 1032 |
| Isi | 35 | 20 | 90 | 65 | 50 |

3. **Hitung.** Alamat rak 3 = `alamat awal + indeks × ukuran` = 1000 + 3 × 8 = **1024**. Langsung ke sana, tanpa melewati rak 0–2.
4. **Balik soalnya.** "Alamat 65 di mana?" Tidak ada yang bisa dihitung dari angka 65. Periksa satu-satu.
5. **Eksperimen** dengan dua penghitung: akses indeks selalu 1 baca; mencari 65 perlu 4 perbandingan; mencari 99 perlu 5.

<details><summary>Sesudah mencoba</summary>

Ini berlaku karena kotaknya berurutan dan sama besar. Pencarian nilai harus menyisir selama rak **tidak urut dan tidak punya catatan tambahan**.
</details>

**Bukti paham:** menghitung alamat rak lain, dan memprediksi jumlah perbandingan untuk nilai tertentu.
**Lanjut karena:** kalau menyisir itu mahal, apa yang perlu kita ingat supaya tidak mengulang?

## 3.2 Apa yang perlu dicatat?

**Tujuan:** memilih informasi yang harus disimpan.

1. **Pilih dulu, tanpa diberi tahu.** Catatanmu boleh berisi: harga saja / nomor rak saja / harga beserta nomor rak / semua pasangan yang pernah dicoba.
2. **Uji pilihanmu.** Kamu berdiri di rak 3 (harga 65). Kasir bertanya: "35 sudah pernah lewat? Di rak mana?" Catatanmu dipakai menjawab.
3. **Perbaiki** pilihanmu kalau gagal.
4. **Prediksi.** Di rak 3, apa saja isi catatan?
5. **Jelaskan.** 65 belum dicatat saat rak 0 diproses. Apakah pasangan 35 + 65 jadi terlewat?

<details><summary>Sesudah menjawab</summary>

Simpan **harga → nomor rak**, hanya untuk rak yang sudah dilewati: `35→0, 20→1, 90→2`. Pasangan tidak terlewat: saat sampai di 65, si 35 sudah ada di catatan.
</details>

**Bukti paham:** mengisi catatan yang benar di posisi mana pun.
**Lanjut karena:** kalau catatan itu daftar biasa, mencari 35 di dalamnya tetap dibaca satu-satu. Butuh catatan seperti apa?

---

## Catatan review

- 

[← 02-measure](02-measure.md) · [Daftar isi](README.md) · [04-choose →](04-choose.md)
