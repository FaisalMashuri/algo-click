# Tahap 1 · Learn how to think: pahami dulu, baru cari cara

> Status: **draf, menunggu review.** Belum dipasang di aplikasi.

**Satu contoh dipakai dari awal sampai akhir:** voucher **Rp100 ribu** yang harus habis pas untuk dua barang.

| Rak | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Harga (ribu) | 35 | 20 | 90 | 65 | 50 |

## 1.1 Apa sebenarnya yang ditanyakan?
Kamu punya voucher 100 ribu. Kembaliannya hangus, jadi dua barang yang kamu ambil harus pas 100. Coba cari sendiri.

Ketemu: 35 dan 65. Tapi kasir tidak minta harga, dia minta **nomor rak**: 0 dan 3. Harga memberi tahu *apa*, nomor rak memberi tahu *yang mana*. Kalau ada dua barang seharga sama, hanya nomor rak yang bisa membedakan.

*Interaksi:* taruh dua barang di timbangan.
→ **Lanjut karena:** 50 + 50 juga 100. Boleh?

## 1.2 Aturan mainnya
Tidak boleh. Barang 50 cuma ada satu, dan kamu tidak bisa membeli satu barang dua kali. Jadi dua **nomor rak** harus berbeda. Harganya boleh sama, kalau memang ada dua barang.
Bisa juga tidak ada pasangan sama sekali. Jawabannya "tidak ada", bukan menebak.

*Cek:* rak `[50, 10, 50]`, voucher 100. Ada jawaban? Rak mana?
→ Tadi matamu langsung menemukan 35 dan 65. Komputer tidak punya mata. **Dia harus mulai dari mana?**

## 1.3 Cara paling jujur
Pegang barang pertama (35), pasangkan dengan semua barang sesudahnya: 20, 90, 65. Ketemu. Kalau belum, pindah pegang barang kedua, dan seterusnya.
Barang di belakang tidak perlu dilihat lagi: 20+35 sama saja dengan 35+20, sudah dicoba.
Baru sekarang jadi kode, tiap baris menempel ke gerakan tadi:

| Gerakan | Kode Go |
|---|---|
| Pegang satu barang | `for i := 0; i < len(nums); i++ {` |
| Coba barang sesudahnya | `for j := i + 1; j < len(nums); j++ {` |
| Pas? Sebutkan raknya | `if nums[i]+nums[j] == target { return []int{i, j} }` |
| Semua sudah dicoba | `return nil` |

Cara ini namanya **brute force**: coba semua, pasti benar.
→ **Lanjut karena:** 5 barang gampang. Toko sungguhan punya ribuan. Masih sanggup?

---

## Catatan review

- 

[Daftar isi](README.md) · [02-measure →](02-measure.md)
