# Tahap 1 · Learn how to think

Voucher **Rp100 ribu** harus habis pas untuk dua barang.

| Rak | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Harga (ribu) | 35 | 20 | 90 | 65 | 50 |

## 1.1 Apa yang sebenarnya diminta?

**Layar pembuka, "Soalnya"** (ditambahkan sesudah review): Two Sum meminta posisi dua angka dalam daftar yang jumlahnya sama dengan target. Contoh: daftar `[2, 7, 11, 15]`, target 9, jawaban `[0, 1]`. Baru sesudah itu cerita voucher diperkenalkan: daftar = harga di rak, target = voucher, posisi = nomor rak.

**Tujuan:** membedakan *harga* (nilai) dan *nomor rak* (indeks).

1. **Coba.** Taruh dua barang di timbangan sampai pas 100.
2. **Prediksi.** "Kasir mau mencatat barang yang kamu ambil. Apa yang dia tulis?" Pilihan: harganya / nomor raknya / namanya.
3. **Uji.** Rak lain: `[40, 60, 60]`. Kamu bilang "ambil yang 40 dan 60". Kasir: "60 yang mana?"

<details><summary>Sesudah menjawab</summary>

Jawabannya nomor rak: di rak utama, `[0, 3]`. Harga memberi tahu *apa*, nomor rak memberi tahu *yang mana*.
</details>

**Bukti paham:** diberi rak baru, menuliskan jawaban berupa nomor rak, bukan harga.
**Lanjut karena:** 50 + 50 juga 100. Boleh?

## 1.2 Aturan mainnya

**Tujuan:** menyebutkan aturan sebelum mencari cara.

1. **Pilih dan jelaskan.** Boleh mengambil barang 50 dua kali? Pilih alasannya.
2. **Prediksi.** Rak `[50, 10, 50]`: ada jawaban? Rak mana?
3. **Bandingkan dua versi soal:**

| | Soal asli (LeetCode Two Sum) | Eksperimen tambahan kita |
|---|---|---|
| Banyak jawaban | dijamin **tepat satu** | boleh tidak ada, atau lebih dari satu |
| Kalau tidak ketemu | tidak akan terjadi | jawab "tidak ada" |

<details><summary>Sesudah menjawab</summary>

Dua **nomor rak** harus berbeda. Harga boleh sama kalau barangnya memang dua, jadi `[50, 10, 50]` dijawab `[0, 2]`.
</details>

**Bukti paham:** dari empat kandidat jawaban, memilih yang sah dan menyebut aturan yang dilanggar tiga lainnya.
**Lanjut karena:** matamu langsung melihat 35 dan 65. Komputer tidak punya mata. Dia mulai dari mana?

## 1.3 Dari tangan ke kode

**Tujuan:** menurunkan dua perulangan dari cara mencari yang teratur.

1. **Coba.** Cari manual dengan syarat: hanya boleh memeriksa satu pasangan sekali klik. Urutanmu direkam.
2. **Temukan.** Semua pasangan tampil sebagai kotak 5 × 5. Coret kotak yang tidak perlu diperiksa, lalu pilih alasannya untuk tiap kelompok:
   - diagonal: barang yang sama dipakai dua kali;
   - separuh bawah: 20 + 35 sudah diperiksa sebagai 35 + 20.
3. **Susun.** Urutkan kalimat instruksi yang teracak:
   > Pegang satu barang. → Pasangkan dengan setiap barang **sesudahnya**. → Kalau pas, sebutkan dua nomor rak. → Kalau habis, pindah ke barang berikutnya.
4. **Lihat asal perulangannya.** "Barang yang dipegang" berganti di sisi kiri kotak: itu perulangan luar (`i`). "Pasangannya" berjalan sepanjang satu baris: itu perulangan dalam (`j`).
5. **Lengkapi pseudocode.** `j` mulai dari `___`.

```text
untuk setiap rak i:
    untuk setiap rak j dari i+1 sampai akhir:
        jika harga[i] + harga[j] = target:
            jawab [i, j]
jawab "tidak ada"
```

6. **Cocokkan ke Go**, baris demi baris.

```go
for i := 0; i < len(nums); i++ {
    for j := i + 1; j < len(nums); j++ {
        if nums[i]+nums[j] == target {
            return []int{i, j}
        }
    }
}
return nil
```

7. **Buktikan.** "Ambil dua rak berbeda mana pun. Kapan pasangan itu diperiksa?" Pilih rak 4 dan rak 1.

<details><summary>Sesudah menjawab</summary>

Sebut nomor yang kecil `a` dan yang besar `b`. Saat `i = a`, `j` berjalan dari `a+1` sampai akhir, jadi pasti melewati `b`. Setiap pasangan berbeda diperiksa tepat sekali (kalau belum berhenti duluan). Cara "coba semua" ini namanya **brute force**.
</details>

**Bukti paham:** memprediksi pasangan berikutnya, dan menjelaskan kenapa `j = i + 1` tidak melewatkan apa pun.
**Lanjut karena:** 5 barang gampang. Bagaimana kalau 1.000?

---

## Catatan review

- 

[Daftar isi](README.md) · [02-measure →](02-measure.md)
