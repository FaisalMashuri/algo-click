# Tahap 5 · Learn how to discover: rakit solusinya

> Status: **draf, menunggu review.** Belum dipasang di aplikasi.

**Satu contoh dipakai dari awal sampai akhir:** voucher **Rp100 ribu** yang harus habis pas untuk dua barang.

| Rak | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Harga (ribu) | 35 | 20 | 90 | 65 | 50 |

## 5.1 Cek dulu, baru catat
Bayangkan barang 50 ada di rak paling depan. Kalau **catat dulu**: catat 50→0, lalu cari 100−50 = 50. Ketemu dirinya sendiri, jawabannya [0, 0]. Melanggar aturan 1.2.
Kalau **cek dulu**: catatan masih kosong, tidak ketemu, baru dicatat. Urutan ini yang menjaga aturan tanpa `if` tambahan.

## 5.2 Jalankan, lalu tulis
| Rak | Harga | Dicari | Ada di catatan? | Lakukan |
|---|---|---|---|---|
| 0 | 35 | 65 | belum | catat 35→0 |
| 1 | 20 | 80 | belum | catat 20→1 |
| 2 | 90 | 10 | belum | catat 90→2 |
| 3 | 65 | 35 | **ada, rak 0** | jawab [0, 3] |

```go
seen := map[int]int{}                        // buku catatan
for i, num := range nums {                   // susuri rak sekali
    if j, ok := seen[target-num]; ok {       // yang kucari sudah ada?
        return []int{j, i}
    }
    seen[num] = i                            // belum: catat yang ini
}
return nil
```
`ok` diperlukan karena rak 0 itu jawaban sah; tanpa `ok`, "rak 0" dan "tidak ada" terlihat sama.

## 5.3 Kenapa pasti tidak terlewat?
Sebelum memeriksa rak ke-i, sudah pasti tidak ada pasangan di antara rak-rak sebelumnya, dan semuanya tercatat. Ambil pasangan mana pun: saat sampai di barang yang **kedua**, barang pertamanya pasti sudah di catatan. Jadi ketahuan. (Namanya *invariant*: hal yang selalu benar di tiap putaran.)

Perbandingan untuk 1.000 barang, kasus terburuk: brute force 499.500 percobaan; cara ini 1.000 kali cek. O(n²) menjadi O(n) rata-rata, dengan memori O(n).

→ **Lanjut karena:** kamu paham soal ini. Tapi yang dipelajari **cara berpikirnya**. Masih jalan kalau soalnya diubah?

---

## Catatan review

- 

[← 04-choose](04-choose.md) · [Daftar isi](README.md) · [06-solve-independently →](06-solve-independently.md)
